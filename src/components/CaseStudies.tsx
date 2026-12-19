import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const stories = [
  {
    business: 'Local Bakery & Cake Shop',
    whatWeBuilt: 'Online Ordering Website',
    title: '3x More Orders Without Taking Phone Calls',
    summary:
      'Before, customers had to call to ask for prices and flavors. Now they see photos online, pick a cake, pay via UPI, and pick it up on time.',
    result: '3x more monthly orders',
  },
  {
    business: 'Dental & Health Clinic',
    whatWeBuilt: 'Automatic WhatsApp Replies',
    title: 'Saves 2 Hours of Front-Desk Work Every Day',
    summary:
      'Patients now get instant answers on WhatsApp, book their own appointment slot, and receive a reminder the morning of their visit.',
    result: '2 hours saved every day',
  },
  {
    business: 'Home Repair & Cleaning Service',
    whatWeBuilt: 'Customer & Staff Phone App',
    title: 'Customers Book Visits in Under 30 Seconds',
    summary:
      'Customers pick a service on their phone, see when the technician is arriving, and pay online—while the owner tracks all jobs from one screen.',
    result: '4.9 ★ customer rating',
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="border-b border-zinc-800/80 bg-[#050505] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Real Business Stories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How Everyday Businesses Grow With Us.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Ask what we can build for you
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {stories.map((s) => (
            <article
              key={s.business}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-600 hover:shadow-[0_14px_40px_rgba(34,211,238,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-400">{s.business}</span>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-medium text-zinc-300">
                    {s.whatWeBuilt}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{s.summary}</p>
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-4 text-sm font-bold text-emerald-400">
                Result: {s.result}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
