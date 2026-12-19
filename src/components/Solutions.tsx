import React from 'react';
import { Check, Globe, MessageCircle, Smartphone } from 'lucide-react';

const pillars = [
  {
    icon: Globe,
    badge: 'Get Found Online',
    title: 'Business Websites & Online Shops',
    description:
      'Whether you run a clinic, shop, restaurant, or service company, we build a clean website that looks great on phones and helps customers reach you fast.',
    points: [
      'Shows your services, photos, and prices clearly',
      'One-tap Call & WhatsApp buttons for customers',
      'Online shopping & UPI / card payments if you sell products',
      'Set up so people find you when searching on Google',
    ],
  },
  {
    icon: MessageCircle,
    badge: 'Save 2+ Hours Daily',
    title: 'Automatic Replies, Bills & Reminders',
    description:
      'Stop doing the same boring typing every day. We connect your website, WhatsApp, email, and customer list so routine work happens by itself.',
    points: [
      'Instant polite WhatsApp reply when a customer messages',
      'Automatically saves new customer names & numbers for you',
      'Sends appointment reminders so fewer people forget',
      'Creates & sends clean PDF bills and payment links',
    ],
  },
  {
    icon: Smartphone,
    badge: 'Your Own App',
    title: 'Simple Phone Apps (iPhone & Android)',
    description:
      'Give your customers an easy app with your business name and logo where they can book slots, place repeat orders, and get updates.',
    points: [
      'Works smoothly on both iPhone and Android phones',
      'Send special offers or order updates straight to their phone',
      'Simple owner screen to see today’s bookings and sales',
      'We handle putting your app on the App Store & Play Store',
    ],
  },
];

export const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="border-b border-zinc-800/80 bg-[#050505] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            How We Help
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            3 Simple Things We Build for Your Business.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Pick just one, or combine all three. We explain everything in simple words and take care
            of all the setup for you.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-600 hover:shadow-[0_14px_40px_rgba(34,211,238,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-cyan-400 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-zinc-800 pt-5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
