import React, { useState } from 'react';
import {
  Check,
  Globe,
  MessageCircle,
  PhoneCall,
  RotateCcw,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';

type ExampleTab = 'website' | 'autoreply' | 'app';

export const MockupShowcase: React.FC = () => {
  const [tab, setTab] = useState<ExampleTab>('website');
  const [isFading, setIsFading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleTabChange = (next: ExampleTab) => {
    if (next === tab) return;
    setIsFading(true);
    setTimeout(() => {
      setTab(next);
      setIsFading(false);
    }, 180);
  };

  return (
    <section id="mockups" className="border-b border-zinc-800/80 bg-black py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              See Real Examples
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What Your Customers Will See.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Tap the buttons below to see simple examples of a website, an automatic WhatsApp
              reply, and a phone app.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-1.5">
            <button
              type="button"
              onClick={() => handleTabChange('website')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === 'website'
                  ? 'bg-white text-black'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <Globe className="h-4 w-4" />
              Website Example
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('autoreply')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === 'autoreply'
                  ? 'bg-white text-black'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              Auto-Reply Example
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('app')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === 'app'
                  ? 'bg-white text-black'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              Phone App Example
            </button>
          </div>
        </div>

        <div
          className={`mt-10 transition-all duration-200 ease-out ${
            isFading ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {/* TAB 1: WEBSITE EXAMPLE */}
          {tab === 'website' && (
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/70 px-5 py-3 text-xs text-zinc-400">
                <span className="font-semibold text-white">Example: Sunrise Dental &amp; Care</span>
                <span>www.sunrisedental.com</span>
              </div>

              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-semibold text-cyan-300">
                    Open Today: 9 AM – 8 PM
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    Gentle, Trusted Dental Care for Your Family.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    When a local customer searches Google, they land on a clean page like this.
                    No confusion—just your services, happy patient reviews, and two big buttons to
                    book or message you.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-black">
                      <PhoneCall className="h-4 w-4" />
                      Book Appointment
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white">
                      <WhatsAppIcon className="h-4 w-4 text-white" />
                      Chat on WhatsApp
                    </span>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-zinc-800 bg-black p-5 lg:col-span-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Why Customers Love This
                  </div>
                  {[
                    'Opens in less than 1 second on any phone',
                    'Shows your Google Map location & hours',
                    'Easy buttons to call, message, or pay online',
                    'Works for clinics, shops, salons & services',
                  ].map((line) => (
                    <div key={line} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AUTO-REPLY EXAMPLE */}
          {tab === 'autoreply' && (
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
              <div className="border-b border-zinc-800 bg-zinc-900/70 px-5 py-3 text-xs font-semibold text-white">
                Example: What Happens When a Customer Messages You at 10:30 PM
              </div>

              <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
                {/* Simple WhatsApp-style conversation */}
                <div className="space-y-3 rounded-2xl border border-zinc-800 bg-black p-5">
                  <div className="ml-auto max-w-xs rounded-2xl rounded-tr-sm bg-emerald-600 px-4 py-2.5 text-xs text-white">
                    Hi, are you open tomorrow? How much is a consultation?
                    <div className="mt-1 text-[10px] text-emerald-100">Customer • 10:30 PM</div>
                  </div>
                  <div className="max-w-sm rounded-2xl rounded-tl-sm border border-zinc-800 bg-zinc-900 px-4 py-3 text-xs leading-relaxed text-zinc-200">
                    Hello! Yes, we are open tomorrow from 9 AM to 8 PM. A consultation is ₹300.
                    Would you like me to book a slot for you?
                    <div className="mt-1 text-[10px] font-semibold text-emerald-400">
                      Automatic Reply • Sent in 2 seconds
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
                    ✓ Customer name &amp; phone saved to your list automatically!
                  </div>
                </div>

                {/* Plain explanation */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">
                    Never Miss a Customer While You&apos;re Busy or Asleep.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    We set up simple automatic helpers that reply to common questions, save customer
                    details into your list, and send appointment reminders or bills—all without you
                    lifting a finger.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-black p-3.5 text-xs">
                      <div className="font-bold text-white">Saves 2+ Hours a Day</div>
                      <div className="mt-1 text-zinc-400">No more copy-pasting messages or bills.</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-black p-3.5 text-xs">
                      <div className="font-bold text-white">Zero Missed Leads</div>
                      <div className="mt-1 text-zinc-400">Every customer gets an instant answer.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PHONE APP EXAMPLE */}
          {tab === 'app' && (
            <div className="flex flex-col items-center justify-center gap-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-8 lg:flex-row lg:p-12">
              {/* Phone Mockup */}
              <div className="animate-float-slow w-full max-w-[310px] rounded-[2.4rem] border-[6px] border-zinc-800 bg-black p-4 shadow-2xl">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-zinc-800" />
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">FreshBake Shop App</span>
                  <ShoppingBag className="h-4 w-4 text-cyan-400" />
                </div>

                <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="text-xs font-bold text-cyan-400">New Order From Customer</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    Anjali ordered <strong className="text-white">1 Chocolate Cake</strong> for
                    pickup today at 5:00 PM.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmed(true)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#20bd5a]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {confirmed ? 'Accepted!' : 'Accept Order'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmed(false)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-300 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
                    <span className="text-zinc-400">Payment Status</span>
                    <span className="font-semibold text-emerald-400">Paid via UPI ✓</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
                    <span className="text-zinc-400">Customer Notified</span>
                    <span className="font-semibold text-cyan-400">Automatic</span>
                  </div>
                </div>
              </div>

              {/* Plain explanation */}
              <div className="max-w-md space-y-4">
                <span className="inline-block rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-semibold text-cyan-300">
                  Works on iPhone &amp; Android
                </span>
                <h3 className="text-2xl font-bold text-white">
                  As Easy to Use as WhatsApp.
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Your customers tap to order or book, and you tap <strong className="text-white">Accept Order</strong> on
                  your phone. They automatically get an alert when it&apos;s ready. Try tapping{' '}
                  <strong className="text-white">Accept Order</strong> on the phone screen!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
