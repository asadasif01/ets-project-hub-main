import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get target email from settings
    const { data: emailSetting } = await supabase
      .from("settings")
      .select("value")
      .eq("key", "contact_email")
      .single();

    const targetEmail = emailSetting?.value
      ? (typeof emailSetting.value === "string" ? emailSetting.value : String(emailSetting.value))
      : "info@etsrenovation.com";

    const { full_name, email, phone, service_type, subject, message } = await req.json();

    if (!full_name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send email via Resend
    const emailBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #1a2332; padding: 30px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #f57c00; margin: 0; font-size: 24px;">New Contact Form Submission</h1>
        </div>
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 10px 0; color: #666; font-weight: bold; width: 120px;">Name:</td><td style="padding: 10px 0; color: #333;">${full_name}</td></tr>
            <tr><td style="padding: 10px 0; color: #666; font-weight: bold;">Email:</td><td style="padding: 10px 0; color: #333;"><a href="mailto:${email}" style="color: #f57c00;">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding: 10px 0; color: #666; font-weight: bold;">Phone:</td><td style="padding: 10px 0; color: #333;">${phone}</td></tr>` : ""}
            ${service_type ? `<tr><td style="padding: 10px 0; color: #666; font-weight: bold;">Service:</td><td style="padding: 10px 0; color: #333;">${service_type}</td></tr>` : ""}
          </table>
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
          <h3 style="color: #1a2332; margin: 0 0 10px;">Subject: ${subject || "General Inquiry"}</h3>
          <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">Sent from ETS Renovation website contact form</p>
      </div>
    `;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ETS Renovation <onboarding@resend.dev>",
        to: [targetEmail],
        reply_to: email,
        subject: `[ETS Website] ${subject || "New Contact Form Submission"} - from ${full_name}`,
        html: emailBody,
      }),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      throw new Error(`Resend API error [${resendResponse.status}]: ${JSON.stringify(resendData)}`);
    }

    return new Response(
      JSON.stringify({ success: true, id: resendData.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    console.error("Error sending contact email:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
