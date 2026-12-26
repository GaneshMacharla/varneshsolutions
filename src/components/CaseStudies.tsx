import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FadeSection } from './FadeSection';

const stories = [
  {
    business: 'Local Bakery & Cake Shop',
    whatWeBuilt: 'Online Ordering Website',
    title: '3x More Orders Without Taking Phone Calls',
    summary:
      'Before, customers had to call to ask for prices and flavors. Now they see photos online, pick a cake, pay via UPI, and pick it up on time.',
    figure: '3x',
    figureLabel: 'more monthly orders',
  },
  {
    business: 'Dental & Health Clinic',
    whatWeBuilt: 'Automatic WhatsApp Replies',
    title: 'Saves 2 Hours of Front-Desk Work Every Day',
    summary:
      'Patients now get instant answers on WhatsApp, book their own appointment slot, and receive a reminder the morning of their visit.',
    figure: '2 hours',
    figureLabel: 'saved every day',
  },
  {
    business: 'Home Repair & Cleaning Service',
    whatWeBuilt: 'Customer & Staff Phone App',
    title: 'Customers Book Visits in Under 30 Seconds',
    summary:
      'Customers pick a service on their phone, see when the technician is arriving, and pay online—while the owner tracks all jobs from one screen.',
    figure: '4.9 ★',
    figureLabel: 'customer rating',
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="bg-white py-20 text-black sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeSection className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="section-title max-w-3xl !text-black">
            How everyday businesses grow with us.
          </h2>
          <a href="#contact" className="btn self-start bg-black text-white lg:self-auto">
            Ask what we can build for you
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </FadeSection>

        <div className="mt-14">
          {stories.map((s) => (
            <FadeSection key={s.business}>
              <article className="group grid gap-6 border-t border-zinc-300 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12 lg:py-14">
                <div>
                  <div className="font-display text-7xl leading-none font-semibold tracking-[-0.05em] text-blue-700 transition-transform duration-500 ease-out group-hover:translate-x-3 sm:text-8xl">
                    {s.figure}
                  </div>
                  <div className="mt-3 text-lg font-semibold">{s.figureLabel}</div>
                </div>
                <div>
                  <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-700">{s.summary}</p>
                  <p className="mt-5 text-zinc-600">
                    <strong className="text-black">{s.business}</strong>, {s.whatWeBuilt}
                  </p>
                </div>
              </article>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
};
