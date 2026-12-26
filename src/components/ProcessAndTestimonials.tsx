import React from 'react';
import { FadeSection } from './FadeSection';

const steps = [
  {
    num: '1',
    title: 'We Have a Quick Chat',
    detail:
      'Call or message us. Tell us what your business does and what headache you want to fix.',
  },
  {
    num: '2',
    title: 'You See a Preview First',
    detail:
      'We show you a clear picture of how your website or app will look and give you one clear price.',
  },
  {
    num: '3',
    title: 'We Build Everything',
    detail:
      'You don’t have to lift a finger. We build, test, and set up every button and automatic reply.',
  },
  {
    num: '4',
    title: 'Go Live + Ongoing Help',
    detail:
      'We launch it, show you how to use it in 10 minutes, and are always a phone call away if you need changes.',
  },
];

const testimonials = [
  {
    quote:
      'I know nothing about websites, and they made everything super easy. We started getting customer calls the very first week.',
    author: 'Ramesh Nair',
    role: 'Owner, UrbanHomes Interiors',
  },
  {
    quote:
      'Our WhatsApp replies and patient reminders run automatically now. It saves my staff at least two hours every single day.',
    author: 'Dr. Priya Sharma',
    role: 'Sunrise Dental & Care Clinic',
  },
  {
    quote:
      'Our customers love booking from their phone, and I can see all orders on one simple screen. Best decision for our business.',
    author: 'Karthik Reddy',
    role: 'Founder, Kinetix Home Services',
  },
];

export const ProcessAndTestimonials: React.FC = () => {
  return (
    <section id="process" className="bg-black py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeSection>
          <h2 className="section-title max-w-3xl">How we work together, with zero stress.</h2>
        </FadeSection>

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {/* The line runs down the steps on phones and across them on desktop */}
          <li
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[23px] w-0.5 bg-gradient-to-b from-cyan-400 via-blue-600 to-indigo-500 lg:top-[23px] lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-full lg:bg-gradient-to-r"
          />
          {steps.map((s) => (
            <li key={s.num} className="relative">
              <FadeSection className="flex gap-6 lg:block">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white font-display text-xl font-bold text-black ring-8 ring-black">
                  {s.num}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white lg:mt-7">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-zinc-400">{s.detail}</p>
                </div>
              </FadeSection>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((t) => (
            <FadeSection key={t.author}>
              <figure className="flex h-full flex-col justify-between gap-7">
                <blockquote className="font-display text-2xl leading-snug font-medium tracking-tight text-white">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <div className="font-semibold text-white">{t.author}</div>
                  <div className="text-zinc-400">{t.role}</div>
                </figcaption>
              </figure>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
};
