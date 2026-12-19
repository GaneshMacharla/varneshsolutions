import React from 'react';
import { Quote } from 'lucide-react';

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
    <section id="process" className="border-b border-zinc-800/80 bg-black py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Simple 4-Step Process
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            How We Work Together — Zero Stress.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="group rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-600"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-black transition-transform duration-300 group-hover:scale-110">
                {s.num}
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600"
            >
              <div>
                <Quote className="h-6 w-6 text-zinc-700" />
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-zinc-800 pt-4">
                <div className="text-sm font-bold text-white">{t.author}</div>
                <div className="text-xs text-zinc-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
