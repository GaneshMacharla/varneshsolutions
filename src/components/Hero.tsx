import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Play,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';

type HeroTab = 'websites' | 'automations' | 'apps';

const tabContent: Record<
  HeroTab,
  {
    headline: string;
    metric1: { label: string; value: string; note: string };
    metric2: { label: string; value: string; note: string };
    metric3: { label: string; value: string; note: string };
    items: { title: string; subtitle: string; badge: string }[];
    summary: string;
  }
> = {
  websites: {
    headline: 'A Website That Brings You Customers',
    metric1: { label: 'Opens In', value: '< 1 sec', note: 'Super fast on phones' },
    metric2: { label: 'More Inquiries', value: '3x', note: 'Clear call buttons' },
    metric3: { label: 'Google Ready', value: '100%', note: 'Easy to find online' },
    items: [
      {
        title: 'Business Website',
        subtitle: 'Shows what you do, your prices, and a button to contact you.',
        badge: 'Popular',
      },
      {
        title: 'Online Store',
        subtitle: 'Let customers browse products and pay by UPI, card, or cash.',
        badge: 'Easy Checkout',
      },
      {
        title: 'Booking Page',
        subtitle: 'Customers pick a date and time without calling back and forth.',
        badge: 'Saves Time',
      },
    ],
    summary: 'Looks great on every phone, tablet, and computer—no technical skills needed to run it.',
  },
  automations: {
    headline: 'Stop Doing Repetitive Work By Hand',
    metric1: { label: 'Time Saved', value: '10+ hrs', note: 'Every single week' },
    metric2: { label: 'Reply Speed', value: 'Instant', note: 'Day or night, 24/7' },
    metric3: { label: 'Human Errors', value: 'Zero', note: 'Everything stays synced' },
    items: [
      {
        title: 'Instant WhatsApp Replies',
        subtitle: 'Automatically greets new customers and answers common questions.',
        badge: '24/7 Active',
      },
      {
        title: 'Automatic Bills & Receipts',
        subtitle: 'Sends a clean PDF invoice and payment link as soon as someone orders.',
        badge: 'Auto-Sent',
      },
      {
        title: 'Customer List Updates',
        subtitle: 'Saves every new inquiry straight into your Google Sheet or CRM.',
        badge: 'No Copy-Paste',
      },
    ],
    summary: 'Your business keeps replying, organizing, and sending reminders even while you sleep.',
  },
  apps: {
    headline: 'Your Own App on Every Customer’s Phone',
    metric1: { label: 'Works On', value: 'iOS & Android', note: 'iPhone + Android phones' },
    metric2: { label: 'Happy Users', value: '4.9 ★', note: 'Smooth & simple to use' },
    metric3: { label: 'Live Updates', value: 'Real-Time', note: 'Instant order alerts' },
    items: [
      {
        title: 'Customer Mobile App',
        subtitle: 'Customers can book services, place orders, and track delivery live.',
        badge: 'Phone App',
      },
      {
        title: 'Owner Dashboard',
        subtitle: 'See today’s sales, bookings, and staff tasks in one simple screen.',
        badge: 'Full Control',
      },
      {
        title: 'Instant Phone Alerts',
        subtitle: 'Send offers, appointment reminders, and order updates to users.',
        badge: 'Push Alerts',
      },
    ],
    summary: 'Built from scratch for your exact business—easy for your team and your customers.',
  },
};

const partners = [
  'Local Shops & Brands',
  'Clinics & Doctors',
  'Restaurants & Cafes',
  'Service Businesses',
  'Online Stores',
  'Growing Startups',
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HeroTab>('websites');
  const [isFading, setIsFading] = useState(false);
  const current = tabContent[activeTab];

  const handleTabChange = (nextTab: HeroTab) => {
    if (nextTab === activeTab) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveTab(nextTab);
      setIsFading(false);
    }, 180);
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-20 right-1/6 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Simple, Fast &amp; Built for Your Business</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              We Build{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Websites, Automations &amp; Apps
              </span>{' '}
              Anyone Can Use.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              You focus on running your business—we handle the technology. Varnesh Solutions creates
              modern websites that win customers, automations that save hours of daily work, and
              custom apps for phones and computers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.3)] transition hover:brightness-110"
              >
                Talk to Us Free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#mockups"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Play className="h-4 w-4 text-cyan-400" />
                See Live Examples
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">120+</div>
                <div className="mt-1 text-xs text-slate-400">Projects Delivered</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">10+ hrs</div>
                <div className="mt-1 text-xs text-slate-400">Saved Every Week</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">24/7</div>
                <div className="mt-1 text-xs text-slate-400">Friendly Support</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Preview Card */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl p-4 shadow-[0_24px_80px_rgba(2,6,23,0.85)] sm:p-5">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-medium text-slate-400">
                    Click a tab below to explore
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Easy to Use
                </span>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/70 p-1">
                <button
                  type="button"
                  onClick={() => handleTabChange('websites')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'websites'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  Websites
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('automations')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'automations'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Workflow className="h-3.5 w-3.5" />
                  Automations
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('apps')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'apps'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Apps
                </button>
              </div>

              <div
                className={`transition-all duration-200 ease-out ${
                  isFading ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'
                }`}
              >
              {/* Active Headline */}
              <div className="mt-4 text-sm font-bold text-cyan-300">{current.headline}</div>

              {/* Metrics Row */}
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[current.metric1, current.metric2, current.metric3].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3"
                  >
                    <div className="text-[11px] text-slate-400">{m.label}</div>
                    <div className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-emerald-400">{m.note}</div>
                  </div>
                ))}
              </div>

              {/* Plain-English Feature List */}
              <div className="mt-4 space-y-2.5">
                {current.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/70 bg-slate-950/60 px-3.5 py-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{item.title}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                        {item.subtitle}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>

              {/* Simple Bottom Note */}
              <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#04070f] px-3.5 py-2.5 text-xs text-slate-300">
                <span className="font-semibold text-cyan-300">Why you&apos;ll love it:</span>{' '}
                {current.summary}
              </div>
              </div>
            </div>
          </div>
        </div>

        {/* Who We Help Strip */}
        <div className="mt-16 border-t border-slate-800/70 pt-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Built For Every Type of Business
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p}
                className="font-display text-sm font-semibold text-slate-400/90 transition hover:text-slate-200"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
