import React from 'react';
import { Check } from 'lucide-react';
import { FadeSection } from './FadeSection';
import { AppVisual, RepliesVisual, WebsiteVisual } from './SolutionVisuals';

const pillars = [
  {
    field: 'bg-blue-700',
    Visual: WebsiteVisual,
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
    field: 'bg-[#075e45]',
    Visual: RepliesVisual,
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
    field: 'bg-indigo-700',
    Visual: AppVisual,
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
    <section id="solutions" className="bg-black py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeSection className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end">
          <h2 className="section-title">3 simple things we build for your business.</h2>
          <p className="text-lg text-zinc-400">
            Pick just one, or combine all three. We explain everything in simple words and take care
            of all the setup for you.
          </p>
        </FadeSection>

        <div className="mt-14 space-y-6">
          {pillars.map(({ field, Visual, badge, title, description, points }, i) => (
            <article
              key={title}
              style={{ '--i': i } as React.CSSProperties}
              className={`stack-panel grid overflow-hidden rounded-[2rem] shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.7)] sm:rounded-[2.75rem] lg:h-[620px] lg:grid-cols-2 ${field}`}
            >
              <div className="flex flex-col justify-center p-7 sm:p-12 lg:pr-6">
                <h3 className="text-3xl leading-[1.05] font-semibold tracking-tight text-white sm:text-[2.75rem]">
                  {title}
                </h3>
                <p className="mt-5 text-[17px] leading-relaxed text-white/85">{description}</p>
                <ul className="mt-7 space-y-3">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-white">
                      <Check className="mt-1 h-4 w-4 shrink-0" strokeWidth={3} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-8 self-start rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-black">
                  {badge}
                </span>
              </div>
              <div aria-hidden="true" className="relative h-[380px] overflow-hidden sm:h-[460px] lg:h-full">
                <Visual />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
