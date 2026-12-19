import React from 'react';
import { Quote } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Free 15-Min Chat',
    detail:
      'Tell us about your business and what you want to achieve—no technical words needed.',
  },
  {
    num: '02',
    title: 'See a Visual Preview',
    detail:
      'We show you a clear design and a fixed price before we start building, so there are zero surprises.',
  },
  {
    num: '03',
    title: 'We Build Everything',
    detail:
      'We create your website, set up your automations, or build your app and test every button.',
  },
  {
    num: '04',
    title: 'Launch & Ongoing Help',
    detail:
      'We put everything live, show you how easy it is to use, and stay available whenever you need updates.',
  },
];

const testimonials = [
  {
    quote:
      'They explained everything in plain language and built us a clean website that started bringing in customer calls the very first week.',
    author: 'Ramesh Nair',
    role: 'Founder, UrbanHomes Interiors',
  },
  {
    quote:
      'Our WhatsApp and appointment reminders now run automatically. My staff saves at least two hours every single day.',
    author: 'Dr. Priya Sharma',
    role: 'Director, AetherCare Clinic',
  },
  {
    quote:
      'Our customers love how easy our new mobile booking app is to use. Varnesh Solutions handled everything from design to launch.',
    author: 'Karthik Reddy',
    role: 'Owner, Kinetix Home Services',
  },
];

export const ProcessAndTestimonials: React.FC = () => {
  return (
    <section id="process" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Four Simple Steps From Idea to Launch.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6"
            >
              <span className="font-mono text-xs font-bold text-cyan-400">STEP {s.num}</span>
              <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-cyan-400/60" />
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <div className="text-sm font-bold text-white">{t.author}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
