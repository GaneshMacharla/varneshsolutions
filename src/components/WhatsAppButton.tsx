import React from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919347973942?text=Hi%20Varnesh%20Solutions%2C%20I%20would%20like%20to%20know%20more%20about%20building%20a%20website%2C%20automation%2C%20or%20app.';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:bg-[#20bd5a]"
    >
      <MessageCircle className="h-5 w-5 fill-white text-white" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
};
