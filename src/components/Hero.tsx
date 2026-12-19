import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageSquareHeart,
  PhoneCall,
  Smartphone,
} from 'lucide-react';

const quickBenefits = [
  {
    icon: Globe,
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    title: '1. A Website That Brings You Calls',
    desc: 'People search for your service on Google, see a clean, trustworthy page, and call or WhatsApp you in one tap.',
  },
  {
    icon: MessageSquareHeart,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    title: '2. Automatic Replies & Reminders',
    desc: 'Stop typing the same replies and bills every day. WhatsApp messages, bookings, and receipts go out automatically.',
  },
  {
    icon: Smartphone,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    title: '3. Your Own Phone App',
    desc: 'Let your regular customers book appointments, order products, and pay from their iPhone or Android phone.',
  },
];

export const Hero: React.FC = () => {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Plain-English Intro */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Zero Tech Jargon • Made for Business Owners</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
              We Build Your{' '}
              <span className="text-blue-600">Website, Automatic Replies &amp; Phone App</span>.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              You don&apos;t need to know anything about computers or coding. Tell us about your
              business in plain words, and we will build everything you need to get more customers
              and save hours of daily work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://wa.me/919347973942?text=Hi%20Varnesh%20Solutions%2C%20I%20would%20like%20to%20know%20more%20about%20building%20a%20website%2C%20automation%2C%20or%20app."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-[#20bd5a]"
              >
                <MessageSquareHeart className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:9347973942"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700"
              >
                <PhoneCall className="h-4 w-4 text-blue-600" />
                Call 9347973942
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                See a preview before you pay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                We teach you in 10 minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Friendly phone support
              </span>
            </div>
          </div>

          {/* Right Friendly 3-Card Summary */}
          <div className="space-y-4 lg:col-span-6">
            {quickBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${item.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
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
