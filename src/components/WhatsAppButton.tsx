import React from 'react';

export const WHATSAPP_URL =
  'https://wa.me/919347973942?text=Hi%20Varnesh%20Solutions%2C%20I%20would%20like%20to%20know%20more%20about%20building%20a%20website%2C%20automation%2C%20or%20app.';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.56 29.6l7.104-1.864A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.333-5.973 13.333-13.333S23.367 2.667 16.004 2.667Zm0 24.426a11.04 11.04 0 0 1-5.632-1.541l-.404-.24-4.216 1.106 1.125-4.109-.264-.42A11.04 11.04 0 0 1 4.907 16c0-6.118 4.98-11.093 11.097-11.093 6.115 0 11.093 4.975 11.093 11.093 0 6.118-4.978 11.093-11.093 11.093Zm6.085-8.308c-.333-.167-1.973-.973-2.279-1.084-.305-.111-.528-.167-.75.167-.223.333-.861 1.084-1.056 1.306-.194.222-.389.25-.722.083-.333-.167-1.408-.519-2.681-1.655-.991-.884-1.66-1.975-1.855-2.309-.194-.333-.021-.513.146-.68.15-.15.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.547-.562-.75-.572l-.639-.011c-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.778 0 1.639 1.195 3.223 1.361 3.445.167.222 2.352 3.591 5.698 5.036.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.973-.806 2.251-1.584.278-.778.278-1.445.194-1.584-.083-.139-.305-.222-.639-.389Z" />
  </svg>
);

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/35 transition-transform duration-300 hover:scale-105 hover:bg-[#20bd5a]"
    >
      <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.6s]" />
      <WhatsAppIcon className="h-6 w-6 text-white" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
};
