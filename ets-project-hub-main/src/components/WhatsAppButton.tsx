import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useSettings } from "@/hooks/useSettings";

const WhatsAppButton = () => {
  const { settings } = useSettings();
  const number = settings.whatsapp_number.replace(/[^0-9]/g, "");

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${encodeURIComponent("Hello, I'm interested in your renovation services")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] text-[hsl(0,0%,100%)] flex items-center justify-center shadow-lg hover:shadow-xl"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  );
};

export default WhatsAppButton;
