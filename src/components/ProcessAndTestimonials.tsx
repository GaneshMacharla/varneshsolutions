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
    <section id="process" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Simple 4-Step Process
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How We Work Together — Zero Stress.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {s.num}
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <Quote className="h-6 w-6 text-blue-500/40" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="text-sm font-bold text-slate-900">{t.author}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
