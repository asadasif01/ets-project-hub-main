import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface SiteSettings {
  whatsapp_number: string;
  company_phone: string;
  company_address: string;
}

const defaults: SiteSettings = {
  whatsapp_number: "+15551234567",
  company_phone: "+15551234567",
  company_address: "123 Renovation Street, Suite 100, New York, NY 10001",
};

export const useSettings = () => {
  const [settings, setSettings] = useState<SiteSettings>(defaults);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("settings")
      .select("key, value")
      .then(({ data }) => {
        if (data) {
          const s = { ...defaults };
          data.forEach((row) => {
            const key = row.key as keyof SiteSettings;
            if (key in s && row.value) {
              s[key] = typeof row.value === "string" ? row.value : JSON.stringify(row.value);
            }
          });
          setSettings(s);
        }
        setLoading(false);
      });
  }, []);

  return { settings, loading };
};
