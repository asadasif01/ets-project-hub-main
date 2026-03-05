import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Send, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSettings } from "@/hooks/useSettings";
import { services } from "@/data/mock-data";

const Contact = () => {
  const { toast } = useToast();
  const { settings } = useSettings();
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) {
      toast({ title: "Please agree to the privacy policy", variant: "destructive" });
      return;
    }
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("full_name")).trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const serviceType = String(formData.get("service_type") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message")).trim();

    const whatsappNumber = settings.whatsapp_number.replace(/[^0-9]/g, "");
    const text = [
      `*New Inquiry from Website*`,
      `*Name:* ${name}`,
      phone ? `*Phone:* ${phone}` : "",
      serviceType ? `*Service:* ${serviceType}` : "",
      subject ? `*Subject:* ${subject}` : "",
      `*Message:* ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    setSent(true);
    toast({ title: "Redirected to WhatsApp!", description: "Complete sending the message in WhatsApp." });
    (e.target as HTMLFormElement).reset();
    setAgreed(false);
  };

  if (sent) {
    return (
      <>
        <section className="relative py-24 md:py-32 bg-primary">
          <div className="container-wide px-4">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Contact Us</span>
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">Get In Touch</h1>
            </motion.div>
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container-wide text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
              <CheckCircle2 className="w-20 h-20 text-accent mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">Thank You!</h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
              Your message has been opened in WhatsApp. Please send it there to complete your inquiry.
            </p>
            <Button variant="accent" size="lg" onClick={() => setSent(false)}>
              Send Another Message
            </Button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="relative py-24 md:py-32 bg-primary">
        <div className="container-wide px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Contact Us</span>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">Get In Touch</h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl">Ready to start your renovation project? Reach out and let's make it happen.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <Input name="full_name" placeholder="John Doe" required maxLength={100} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <Input name="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Service Type</label>
                    <select name="service_type" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <Input name="subject" placeholder="Project inquiry" maxLength={200} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                  <Textarea name="message" placeholder="Tell us about your project..." rows={5} required maxLength={2000} />
                </div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 rounded border-input accent-[hsl(var(--accent))]" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    I agree to the <a href="/privacy" className="text-accent underline">Privacy Policy</a> and consent to being contacted about my inquiry.
                  </span>
                </label>
                <Button variant="accent" size="lg" type="submit">
                  Send via WhatsApp <MessageCircle className="w-4 h-4" />
                </Button>
              </motion.form>
            </div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">Contact Info</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{settings.company_address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-accent shrink-0" />
                    <a href={`tel:${settings.company_phone}`} className="text-sm text-muted-foreground hover:text-accent transition-colors">{settings.company_phone}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm text-muted-foreground">Mon - Fri: 8AM - 6PM</span>
                  </li>
                </ul>
              </div>
              <div className="bg-accent/10 rounded-xl p-6 border border-accent/20">
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">Quick Response</h3>
                <p className="text-sm text-muted-foreground">We respond to all inquiries within 24 hours. For urgent matters, call us directly or reach us on WhatsApp.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
