import React from 'react';
import {
  Bot,
  Globe,
  Layers,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';

const solutions = [
  {
    icon: Globe,
    title: 'Websites That Win Customers',
    description:
      'Clean, modern websites for your business that load fast on phones, show up on Google, and make it easy for people to call or message you.',
    highlights: ['Mobile Friendly', 'Google Ready', 'Fast Loading', 'Easy to Update'],
    metric: 'Looks Great Everywhere',
  },
  {
    icon: Workflow,
    title: 'Time-Saving Automations',
    description:
      'We connect your website, WhatsApp, email, and spreadsheets so leads are replied to, saved, and followed up with automatically—no manual copy-pasting.',
    highlights: ['WhatsApp Sync', 'Auto Emails', 'Sheet Updates', 'Zero Manual Work'],
    metric: 'Saves 10+ Hrs / Week',
  },
  {
    icon: Smartphone,
    title: 'Phone Apps (iPhone & Android)',
    description:
      'Want your customers to book appointments, order products, or check updates from their phone? We build simple, smooth apps for both iOS and Android.',
    highlights: ['iPhone & Android', 'Push Alerts', 'Easy Booking', 'Store Publishing'],
    metric: 'In Your Customers’ Pocket',
  },
  {
    icon: Layers,
    title: 'Custom Dashboards & Portals',
    description:
      'One private place for you and your team to see orders, customer details, staff tasks, and daily earnings—without messy spreadsheets.',
    highlights: ['Team Logins', 'Live Reports', 'Customer Portal', 'Simple Controls'],
    metric: 'Everything in One Place',
  },
  {
    icon: Bot,
    title: '24/7 Smart Chat Assistants',
    description:
      'A friendly chat helper on your website or WhatsApp that answers common customer questions, shares prices, and books appointments even at midnight.',
    highlights: ['Instant Replies', 'Answers FAQs', 'Books Calls', 'Never Sleeps'],
    metric: 'Never Miss a Lead',
  },
  {
    icon: ShoppingBag,
    title: 'Online Stores & Payments',
    description:
      'Start selling online with a clean product catalog, shopping cart, and instant payments via UPI, debit/credit cards, or net banking.',
    highlights: ['UPI & Cards', 'Order Tracking', 'Auto Invoices', 'Stock Alerts'],
    metric: 'Sell Online 24/7',
  },
];

export const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything You Need to Grow Online — In Plain English.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            No confusing tech talk. Tell us what problem you want to solve, and we will build the
            right website, automation, or app to fix it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/80"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-cyan-200">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
