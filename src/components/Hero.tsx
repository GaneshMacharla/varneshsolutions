import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Play,
  Server,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';

type HeroTab = 'websites' | 'automations' | 'apps';

const tabContent: Record<
  HeroTab,
  {
    badge: string;
    metric1: { label: string; value: string; delta: string };
    metric2: { label: string; value: string; delta: string };
    metric3: { label: string; value: string; delta: string };
    nodes: { name: string; region: string; load: string; status: string }[];
    logs: string[];
  }
> = {
  websites: {
    badge: 'High-Converting Websites • Live Edge',
    metric1: { label: 'Lighthouse Speed', value: '99 / 100', delta: 'Core Web Vitals' },
    metric2: { label: 'Avg. Load Time', value: '0.42 s', delta: 'Global CDN' },
    metric3: { label: 'Lead Conversion', value: '+3.2x', delta: 'SEO + UI/UX' },
    nodes: [
      { name: 'brand-flagship-site', region: 'Custom React / Next.js', load: '99 Perf', status: 'Live' },
      { name: 'ecommerce-storefront', region: 'Stripe / Razorpay Ready', load: '0.4s LCP', status: 'Active' },
      { name: 'seo-landing-engine', region: 'Schema & Analytics', load: '100 SEO', status: 'Indexed' },
    ],
    logs: [
      '[14:42:09] edge-deploy: published responsive storefront update (0 downtime)',
      '[14:42:14] conversion-tracker: 38 qualified leads captured via hero CTA',
      '[14:42:19] seo-crawler: sitemap & structured metadata synced across 24 pages',
    ],
  },
  automations: {
    badge: 'Smart Business Automations • 24/7',
    metric1: { label: 'Tasks Automated', value: '48,500', delta: 'This Month' },
    metric2: { label: 'Hours Saved', value: '320 hrs', delta: 'Per Team / Mo' },
    metric3: { label: 'Sync Reliability', value: '99.9%', delta: 'Zero Manual Entry' },
    nodes: [
      { name: 'lead-to-crm-pipeline', region: 'Web Form -> WhatsApp + CRM', load: '1.2s', status: 'Running' },
      { name: 'ai-support-responder', region: 'Email + Chat Triage', load: '94% Auto', status: 'Active' },
      { name: 'invoice-billing-bot', region: 'Auto PDF + Payment Link', load: '24/7', status: 'Synced' },
    ],
    logs: [
      '[14:42:05] whatsapp-bot: qualified 19 new inquiries & booked 7 demo calls',
      '[14:42:11] crm-sync: updated HubSpot, Google Sheets & Slack in 410ms',
      '[14:42:18] billing-flow: generated & emailed 14 GST/tax invoices automatically',
    ],
  },
  apps: {
    badge: 'Custom Web & Mobile Apps • iOS & Android',
    metric1: { label: 'App Store Rating', value: '4.9 ★', delta: 'iOS & Android' },
    metric2: { label: 'Active Users', value: '125K+', delta: 'Real-Time Sync' },
    metric3: { label: 'Crash-Free Rate', value: '99.96%', delta: 'Production' },
    nodes: [
      { name: 'customer-mobile-app', region: 'iOS + Android (React Native)', load: '60 FPS', status: 'Published' },
      { name: 'saas-admin-portal', region: 'Role-Based Dashboard', load: '18ms API', status: 'Live' },
      { name: 'push-booking-engine', region: 'Live Order & Slot Tracking', load: 'Realtime', status: 'Healthy' },
    ],
    logs: [
      '[14:42:02] app-release: v2.4.0 pushed to App Store & Google Play',
      '[14:42:09] realtime-api: 1,840 concurrent mobile sessions connected',
      '[14:42:16] push-service: delivered 9,420 order status alerts with 0 failures',
    ],
  },
};

const partners = [
  'NexaRetail',
  'AetherCare',
  'Kinetix Logistics',
  'OrbitalDine',
  'VelocePay',
  'UrbanHomes',
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HeroTab>('websites');
  const current = tabContent[activeTab];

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
              <span>Websites • Business Automations • Web &amp; Mobile Apps</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              We Build{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Websites, Automations &amp; Apps
              </span>{' '}
              That Grow Your Business.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Varnesh Solutions designs and engineers high-converting websites, 24/7 workflow
              automations, and custom web &amp; mobile apps—helping ambitious brands launch faster,
              eliminate manual work, and scale effortlessly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.3)] transition hover:brightness-110"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#mockups"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Play className="h-4 w-4 text-cyan-400" />
                Explore Live Mockups
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">120+</div>
                <div className="mt-1 text-xs text-slate-400">Websites &amp; Apps Shipped</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">300+</div>
                <div className="mt-1 text-xs text-slate-400">Hours Saved / Mo via Automation</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">99.9%</div>
                <div className="mt-1 text-xs text-slate-400">Uptime &amp; Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Command Center Mockup */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl p-4 shadow-[0_24px_80px_rgba(2,6,23,0.85)] sm:p-5">
              {/* Mockup Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    varnesh-studio://live-preview
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  ACTIVE SUITE
                </span>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/70 p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('websites')}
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
                  onClick={() => setActiveTab('automations')}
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
                  onClick={() => setActiveTab('apps')}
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

              {/* Active Badge */}
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-mono text-cyan-300">{current.badge}</span>
                <span className="text-slate-500">Varnesh Delivery Stack</span>
              </div>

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
                    <div className="mt-0.5 font-mono text-[10px] text-emerald-400">{m.delta}</div>
                  </div>
                ))}
              </div>

              {/* Modules Table */}
              <div className="mt-4 space-y-2">
                {current.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="flex items-center justify-between rounded-xl border border-slate-800/70 bg-slate-950/60 px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Server className="h-3.5 w-3.5 text-cyan-400" />
                      <div>
                        <div className="font-mono font-medium text-slate-200">{node.name}</div>
                        <div className="text-[11px] text-slate-500">{node.region}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-slate-400">{node.load}</span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Stream Logs */}
              <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#04070f] p-3 font-mono text-[11px] leading-relaxed text-slate-300">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-500">
                  <Activity className="h-3 w-3 text-cyan-400" />
                  Live Activity &amp; Automation Feed
                </div>
                {current.logs.map((line) => (
                  <div key={line} className="truncate text-slate-300">
                    <span className="text-cyan-400">&gt;</span> {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Partner Strip */}
        <div className="mt-16 border-t border-slate-800/70 pt-8">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
            Trusted by Growing Startups &amp; Modern Businesses
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p}
                className="font-display text-sm font-bold tracking-wide text-slate-400/90 transition hover:text-slate-200"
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
