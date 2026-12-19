import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  Globe,
  Laptop,
  MessageSquare,
  RotateCcw,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';

type MockupView = 'website' | 'automation' | 'app';

export const MockupShowcase: React.FC = () => {
  const [view, setView] = useState<MockupView>('website');
  const [siteMode, setSiteMode] = useState<'saas' | 'store'>('saas');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  return (
    <section id="mockups" className="relative border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              Interactive Product Mockups
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Preview Our Websites, Automations &amp; Apps.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Explore live-styled mockups of what we build for clients—from conversion-focused
              websites to 24/7 automation workflows and mobile customer apps.
            </p>
          </div>

          {/* Mockup Switcher */}
          <div className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-1.5">
            <button
              type="button"
              onClick={() => setView('website')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'website'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              Website Studio
            </button>
            <button
              type="button"
              onClick={() => setView('automation')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'automation'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Workflow className="h-3.5 w-3.5" />
              Automation Engine
            </button>
            <button
              type="button"
              onClick={() => setView('app')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'app'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile &amp; Web App
            </button>
          </div>
        </div>

        {/* MOCKUP 1: Website Studio */}
        {view === 'website' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <div className="ml-3 rounded-md border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400">
                  {siteMode === 'saas' ? 'https://yourbrand.com' : 'https://shop.yourbrand.com'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSiteMode('saas')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                    siteMode === 'saas'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Business Site
                </button>
                <button
                  type="button"
                  onClick={() => setSiteMode('store')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                    siteMode === 'store'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  E-Commerce
                </button>
              </div>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d152a] to-slate-950 p-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-300">
                    <Globe className="h-3 w-3" />
                    {siteMode === 'saas' ? 'Flagship Brand Website' : 'High-Speed Online Store'}
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">
                    {siteMode === 'saas'
                      ? 'Turn Visitors into Booked Calls Automatically.'
                      : 'Seamless Storefront with Instant UPI & Card Checkout.'}
                  </h3>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-400">
                    {siteMode === 'saas'
                      ? 'Mobile-first UI, 99/100 Google Lighthouse speed, integrated lead forms, and SEO structure built to rank and convert.'
                      : 'Product catalog, smart cart, Razorpay/Stripe checkout, and automated WhatsApp order confirmations.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950">
                      {siteMode === 'saas' ? 'Book Free Demo' : 'Shop Collection'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200">
                      {siteMode === 'saas' ? 'View Portfolio' : 'Track Order'}
                    </span>
                  </div>
                </div>

                {/* Performance & Conversion Bar */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">Page Load Speed</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-cyan-300">0.42s</div>
                    <div className="mt-1 font-mono text-[11px] text-emerald-400">99/100 Lighthouse</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">
                      {siteMode === 'saas' ? 'Monthly Leads' : 'Checkout Conversion'}
                    </div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-white">
                      {siteMode === 'saas' ? '+310%' : '4.8%'}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-emerald-400">
                      {siteMode === 'saas' ? 'vs old site' : '2x industry avg'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">Mobile Responsive</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-emerald-300">100%</div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">All Screen Sizes</div>
                  </div>
                </div>
              </div>

              {/* Right Deliverables List */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Included in Every Website</h4>
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-4 space-y-3 text-xs">
                  {[
                    {
                      title: 'Custom UI/UX & Brand Logo Alignment',
                      tag: 'Figma + Code',
                      status: 'Included',
                    },
                    {
                      title: 'Technical SEO, Sitemap & Analytics',
                      tag: 'Google Ready',
                      status: 'Included',
                    },
                    {
                      title: 'WhatsApp, CRM & Email Lead Sync',
                      tag: 'Automated',
                      status: 'Connected',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-3"
                    >
                      <div className="font-medium text-slate-200">{item.title}</div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-cyan-400">{item.tag}</span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-emerald-300">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOCKUP 2: Automation Engine */}
        {view === 'automation' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Workflow className="h-4 w-4 text-cyan-400" />
                Varnesh Automation Pipeline • Lead-to-Invoice Workflow
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] text-emerald-300">
                Running 24/7 • 0 Errors
              </span>
            </div>

            <div className="p-6">
              {/* Visual Workflow Nodes */}
              <div className="grid gap-4 md:grid-cols-4">
                {[
                  {
                    step: '01 • Trigger',
                    title: 'New Website / Ad Lead',
                    desc: 'Customer submits form or sends a WhatsApp message.',
                    icon: Zap,
                    badge: 'Instant < 1s',
                  },
                  {
                    step: '02 • AI Qualification',
                    title: 'Smart AI Triage Bot',
                    desc: 'Replies on WhatsApp, answers FAQs, and qualifies budget.',
                    icon: MessageSquare,
                    badge: 'Auto-Reply',
                  },
                  {
                    step: '03 • CRM & Calendar',
                    title: 'Sync CRM & Book Slot',
                    desc: 'Saves lead to HubSpot/Sheets & sends calendar invite.',
                    icon: Bell,
                    badge: 'Slack Alerted',
                  },
                  {
                    step: '04 • Billing',
                    title: 'Auto Invoice & Payment',
                    desc: 'Generates PDF invoice + Razorpay/Stripe payment link.',
                    icon: ShoppingCart,
                    badge: 'Paid & Synced',
                  },
                ].map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.step}
                      className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[11px] text-cyan-400">
                          <span>{node.step}</span>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="mt-3 text-sm font-bold text-white">{node.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{node.desc}</p>
                      </div>
                      <div className="mt-4 border-t border-slate-800 pt-2.5 font-mono text-[11px] text-emerald-400">
                        ✓ {node.badge}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/70 px-5 py-4 text-xs">
                <div className="text-slate-300">
                  <span className="font-semibold text-white">Result:</span> Zero missed leads,
                  instant customer follow-up, and <span className="text-cyan-300">320+ hours saved</span> every month.
                </div>
                <span className="font-mono text-emerald-400">n8n • Make • Zapier • Custom APIs</span>
              </div>
            </div>
          </div>
        )}

        {/* MOCKUP 3: Mobile & Web App */}
        {view === 'app' && (
          <div className="mt-10 flex flex-col items-center justify-center gap-8 rounded-2xl border border-slate-800 bg-[#0b1120] p-8 lg:flex-row lg:p-12">
            {/* Phone Frame */}
            <div className="w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-slate-800 bg-[#050811] p-4 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
              <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-slate-800" />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono font-semibold text-white">Varnesh Client App</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  iOS &amp; Android
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                  Live Booking &amp; Order Action
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  New service request <span className="font-mono text-white">#VS-2048</span> is
                  scheduled for Today, 4:00 PM. Confirm slot and notify customer?
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingConfirmed(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {bookingConfirmed ? 'Confirmed!' : 'Confirm'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingConfirmed(false)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                  <span className="text-slate-300">Push Notification Delivery</span>
                  <span className="font-mono font-semibold text-cyan-300">99.8%</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                  <span className="text-slate-300">Payment Gateway</span>
                  <span className="font-mono font-semibold text-emerald-400">UPI / Stripe Live</span>
                </div>
              </div>
            </div>

            {/* Mobile App Specs */}
            <div className="max-w-md space-y-4">
              <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                iOS, Android &amp; Web Dashboards
              </span>
              <h3 className="text-2xl font-bold text-white">
                Custom Mobile &amp; Web Applications
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We build sleek customer apps, booking platforms, and internal admin dashboards that
                work seamlessly across phones and browsers. Click{' '}
                <strong className="text-slate-200">Confirm</strong> on the phone mockup to test the
                interactive state.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Single codebase for iOS, Android &amp; Web
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Real-time order tracking, chat &amp; push alerts
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Integrated UPI, Razorpay &amp; Stripe payments
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
