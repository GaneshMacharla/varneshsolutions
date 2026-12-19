import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageSquareHeart,
  PhoneCall,
  Smartphone,
} from 'lucide-react';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppButton';

const quickBenefits = [
  {
    icon: Globe,
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    title: '1. A Website That Brings You Calls',
    desc: 'People search for your service on Google, see a clean, trustworthy page, and call or WhatsApp you in one tap.',
  },
  {
    icon: MessageSquareHeart,
    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    title: '2. Automatic Replies & Reminders',
    desc: 'Stop typing the same replies and bills every day. WhatsApp messages, bookings, and receipts go out automatically.',
  },
  {
    icon: Smartphone,
    color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    title: '3. Your Own Phone App',
    desc: 'Let your regular customers book appointments, order products, and pay from their iPhone or Android phone.',
  },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-black">
      {/* Subtle animated ambient glow */}
      <div className="animate-glow-pulse pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-glow-pulse pointer-events-none absolute top-24 right-1/5 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px] [animation-delay:2s]" />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Plain-English Intro */}
          <div className="lg:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Zero Tech Jargon • Made for Business Owners</span>
            </div>

            <h1 className="animate-fade-up mt-5 text-4xl font-extrabold tracking-tight text-white [animation-delay:80ms] sm:text-5xl lg:leading-[1.12]">
              We Build Your{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Website, Automatic Replies &amp; Phone App
              </span>
              .
            </h1>

            <p className="animate-fade-up mt-5 text-base leading-relaxed text-zinc-400 [animation-delay:160ms] sm:text-lg">
              You don&apos;t need to know anything about computers or coding. Tell us about your
              business in plain words, and we will build everything you need to get more customers
              and save hours of daily work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon className="h-5 w-5 text-white" />
                Chat on WhatsApp
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:9347973942"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600 hover:text-white"
              >
                <PhoneCall className="h-4 w-4 text-cyan-400" />
                Call 9347973942
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                See a preview before you pay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                We teach you in 10 minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Friendly phone support
              </span>
            </div>
          </div>

          {/* Right Friendly 3-Card Summary */}
          <div className="space-y-4 lg:col-span-6">
            {quickBenefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{ animationDelay: `${160 + idx * 110}ms` }}
                  className="animate-fade-up group flex items-start gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-[0_12px_36px_rgba(34,211,238,0.08)]"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${item.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">{item.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
