import React, { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { HeroPhone } from './HeroPhone';
import { LightV } from './LightV';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppButton';

const promises = [
  'See a preview before you pay',
  'We teach you in 10 minutes',
  'Friendly phone support',
];

export const Hero: React.FC = () => {
  const phone = useRef<HTMLDivElement>(null);

  return (
    <section className="relative -mt-[76px] overflow-hidden bg-black">
      <LightV anchor={phone} />
      {/* Keeps the headline readable where the light passes behind it */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent lg:bg-gradient-to-r lg:via-black/60 lg:via-40% lg:to-65%" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-32 pb-20 sm:px-8 lg:min-h-[min(100svh,960px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:pt-28 lg:pb-16">
        <div>
          <h1 className="animate-rise text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white">
            We build your website, automatic replies &amp; phone app.
          </h1>

          <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-zinc-300 [animation-delay:120ms]">
            You don&apos;t need to know anything about computers or coding. Tell us about your
            business in plain words, and we will build everything you need to get more customers and
            save hours of daily work.
          </p>

          <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:220ms]">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href="#contact" className="btn btn-light">
              Get a free quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <ul className="animate-rise mt-10 flex flex-wrap gap-x-7 gap-y-2.5 text-[15px] text-zinc-300 [animation-delay:320ms]">
            {promises.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-cyan-300" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div ref={phone} className="animate-rise justify-self-center [animation-delay:200ms]">
          <HeroPhone />
        </div>
      </div>
    </section>
  );
};
