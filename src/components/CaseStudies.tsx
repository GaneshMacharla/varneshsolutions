import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const cases = [
  {
    client: 'Retail & Online Store',
    industry: 'Website + Online Shop',
    title: 'From Zero Website to 3x More Monthly Orders',
    summary:
      'Built a fast, mobile-friendly shopping website where customers can browse products, pay via UPI or card, and get instant WhatsApp order updates.',
    metrics: [
      { label: 'Opens In', value: '< 1 sec' },
      { label: 'More Orders', value: '3x' },
      { label: 'Phone Friendly', value: '100%' },
    ],
  },
  {
    client: 'Health & Dental Clinic',
    industry: 'WhatsApp Automation',
    title: 'Automatic Appointment Booking & Reminders',
    summary:
      'Set up an automatic WhatsApp assistant that answers patient questions, books clinic slots, and sends visit reminders—saving hours of reception work.',
    metrics: [
      { label: 'Time Saved', value: '2 hrs/day' },
      { label: 'Reply Time', value: 'Instant' },
      { label: 'Missed Visits', value: '-58%' },
    ],
  },
  {
    client: 'Home Services Company',
    industry: 'Mobile & Owner App',
    title: 'One-Tap Customer Booking & Staff App',
    summary:
      'Created a simple phone app for customers to book home visits and track arrival, plus an owner screen to assign jobs and collect payments.',
    metrics: [
      { label: 'User Rating', value: '4.9 ★' },
      { label: 'Works On', value: 'iOS + Android' },
      { label: 'Happy Clients', value: '45,000+' },
    ],
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              Real Results
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How We Help Businesses Like Yours Every Day.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Ask About Your Business
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.client}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-cyan-300">{c.client}</span>
                  <span className="text-slate-400">{c.industry}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.summary}</p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-5">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-lg font-bold text-white">{m.value}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
