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
  const [isFading, setIsFading] = useState(false);
  const [siteMode, setSiteMode] = useState<'business' | 'store'>('business');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleViewChange = (nextView: MockupView) => {
    if (nextView === view) return;
    setIsFading(true);
    setTimeout(() => {
      setView(nextView);
      setIsFading(false);
    }, 180);
  };

  return (
    <section id="mockups" className="relative border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              See What You Get
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Simple Examples of What We Build.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Click through the three tabs to see what your website, automatic follow-up system, or
              customer phone app can look like.
            </p>
          </div>

          {/* Switcher */}
          <div className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-1.5">
            <button
              type="button"
              onClick={() => handleViewChange('website')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'website'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              Your Website
            </button>
            <button
              type="button"
              onClick={() => handleViewChange('automation')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'automation'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Workflow className="h-3.5 w-3.5" />
              Auto Follow-Ups
            </button>
            <button
              type="button"
              onClick={() => handleViewChange('app')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'app'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Phone App
            </button>
          </div>
        </div>

        <div
          className={`transition-all duration-200 ease-out ${
            isFading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >

        {/* EXAMPLE 1: Website */}
        {view === 'website' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <div className="ml-3 rounded-md border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-400">
                  {siteMode === 'business' ? 'www.yourbusiness.com' : 'shop.yourbusiness.com'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSiteMode('business')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    siteMode === 'business'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Service Website
                </button>
                <button
                  type="button"
                  onClick={() => setSiteMode('store')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    siteMode === 'store'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Online Shop
                </button>
              </div>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d152a] to-slate-950 p-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                    <Globe className="h-3 w-3" />
                    {siteMode === 'business' ? 'Modern Business Website' : '24/7 Online Shop'}
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">
                    {siteMode === 'business'
                      ? 'Clear, Trustworthy, and Easy to Contact You.'
                      : 'Let Customers Browse and Pay in 30 Seconds.'}
                  </h3>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-400">
                    {siteMode === 'business'
                      ? 'Visitors immediately see what you offer, read real customer reviews, and can call, WhatsApp, or book an appointment with one tap.'
                      : 'Show your products with crisp photos, simple filters, and instant checkout using UPI, debit/credit cards, or cash on delivery.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950">
                      {siteMode === 'business' ? 'Book a Call' : 'Buy Now'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200">
                      {siteMode === 'business' ? 'Message on WhatsApp' : 'View Cart'}
                    </span>
                  </div>
                </div>

                {/* Simple Results */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">Opens Fast</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-cyan-300">&lt; 1 sec</div>
                    <div className="mt-1 text-[11px] text-emerald-400">No waiting to load</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">More Customers</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-white">3x</div>
                    <div className="mt-1 text-[11px] text-emerald-400">More calls &amp; orders</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">Works on Phones</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-emerald-300">100%</div>
                    <div className="mt-1 text-[11px] text-slate-400">Fits every screen</div>
                  </div>
                </div>
              </div>

              {/* Right Checklist */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Included With Every Site</h4>
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-4 space-y-3 text-xs">
                  {[
                    {
                      title: 'Custom Design & Brand Logo',
                      tag: 'Made for your business',
                      status: 'Included',
                    },
                    {
                      title: 'Google Search Setup',
                      tag: 'So people find you',
                      status: 'Included',
                    },
                    {
                      title: 'WhatsApp & Call Buttons',
                      tag: 'One-tap contact',
                      status: 'Included',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-3"
                    >
                      <div className="font-medium text-slate-200">{item.title}</div>
                      <div className="mt-2 flex items-center justify-between text-[11px]">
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

        {/* EXAMPLE 2: Automations */}
        {view === 'automation' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Workflow className="h-4 w-4 text-cyan-400" />
                How Automation Works For You (Behind the Scenes)
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-[11px] font-medium text-emerald-300">
                Works 24/7 Automatically
              </span>
            </div>

            <div className="p-6">
              <div className="grid gap-4 md:grid-cols-4">
                {[
                  {
                    step: 'Step 1',
                    title: 'Customer Messages You',
                    desc: 'Someone fills out your website form or messages you on WhatsApp.',
                    icon: Zap,
                    badge: 'Happens instantly',
                  },
                  {
                    step: 'Step 2',
                    title: 'Auto Welcome Reply',
                    desc: 'They immediately get a polite reply with your prices or booking link.',
                    icon: MessageSquare,
                    badge: 'No waiting',
                  },
                  {
                    step: 'Step 3',
                    title: 'Saved to Your List',
                    desc: 'Their name, number, and request are saved neatly in your sheet or app.',
                    icon: Bell,
                    badge: 'You get an alert',
                  },
                  {
                    step: 'Step 4',
                    title: 'Bill & Reminder Sent',
                    desc: 'Once booked, a receipt and appointment reminder go out automatically.',
                    icon: ShoppingCart,
                    badge: 'Zero manual work',
                  },
                ].map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.step}
                      className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-semibold text-cyan-400">
                          <span>{node.step}</span>
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="mt-3 text-sm font-bold text-white">{node.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{node.desc}</p>
                      </div>
                      <div className="mt-4 border-t border-slate-800 pt-2.5 text-[11px] font-medium text-emerald-400">
                        ✓ {node.badge}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/70 px-5 py-4 text-xs">
                <div className="text-slate-300">
                  <span className="font-semibold text-white">The Result:</span> You never lose a
                  customer because of a slow reply, and you save{' '}
                  <span className="text-cyan-300">10+ hours every week</span>.
                </div>
                <span className="font-medium text-emerald-400">Works with WhatsApp, Gmail &amp; Sheets</span>
              </div>
            </div>
          </div>
        )}

        {/* EXAMPLE 3: Mobile App */}
        {view === 'app' && (
          <div className="mt-10 flex flex-col items-center justify-center gap-8 rounded-2xl border border-slate-800 bg-[#0b1120] p-8 lg:flex-row lg:p-12">
            {/* Phone Frame */}
            <div className="w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-slate-800 bg-[#050811] p-4 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
              <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-slate-800" />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-white">Your Business App</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  iPhone &amp; Android
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                  New Customer Booking
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Rahul booked a visit for <span className="font-semibold text-white">Today at 4:00 PM</span>.
                  Tap below to confirm and send him a message.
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
                  <span className="text-slate-300">Today&apos;s Bookings</span>
                  <span className="font-semibold text-cyan-300">14 Completed</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                  <span className="text-slate-300">Online Payments</span>
                  <span className="font-semibold text-emerald-400">UPI &amp; Cards Ready</span>
                </div>
              </div>
            </div>

            {/* App Explanation */}
            <div className="max-w-md space-y-4">
              <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                Simple Phone &amp; Computer Apps
              </span>
              <h3 className="text-2xl font-bold text-white">
                Easy for Your Customers. Easy for You.
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We build clean, simple apps where your customers can book, order, and pay—and you
                can manage everything from your phone. Try tapping{' '}
                <strong className="text-slate-200">Confirm</strong> on the phone screen!
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Works on both iPhone and Android phones
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Instant phone notifications for new orders
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Accepts UPI, cards, and online payments safely
                </li>
              </ul>
            </div>
          </div>
        )}
        </div>
      </div>
    </section>
  );
};
