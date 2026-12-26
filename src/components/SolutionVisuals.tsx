import React from 'react';
import { BellRing, FileText, MapPin, Phone, Search, UserPlus } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';

/** A small shop website, cropped by the edge of the panel. */
export const WebsiteVisual: React.FC = () => (
  <div className="absolute top-6 left-7 w-[640px] overflow-hidden rounded-3xl bg-white text-black shadow-[0_40px_80px_-20px_rgba(0,0,30,0.7)] sm:left-12 lg:top-16 lg:left-6 lg:w-[760px]">
    <div className="flex items-center gap-2 bg-zinc-200 px-5 py-3">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-3 w-3 rounded-full bg-zinc-400" />
      ))}
      <span className="ml-3 flex w-72 items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-zinc-600">
        <Search className="h-3.5 w-3.5" />
        cake shop near me
      </span>
    </div>
    <div className="bg-[#ffd9e2] px-7 pt-7 pb-8">
      <div className="font-display text-lg font-bold">FreshBake</div>
      <div className="mt-6 flex gap-6">
        <div className="w-[270px] shrink-0">
          <div className="font-display text-[40px] leading-none font-bold tracking-tight">
            Cakes baked this morning.
          </div>
          <div className="mt-6 flex gap-2 text-sm font-semibold">
            <span className="flex items-center gap-2 rounded-full bg-black px-4 py-2.5 text-white">
              <Phone className="h-4 w-4" /> Call
            </span>
            <span className="flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2.5">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </span>
          </div>
        </div>
        <svg viewBox="0 0 260 200" className="w-[260px] shrink-0">
          <ellipse cx="130" cy="182" rx="118" ry="14" fill="#f2a9bb" />
          <path d="M30 172h200l-14 12H44z" fill="#fff" />
          <path d="M48 104h164v62a10 10 0 0 1-10 10H58a10 10 0 0 1-10-10z" fill="#6b3324" />
          <path d="M160 104h52v62a10 10 0 0 1-10 10h-42z" fill="#4e2219" />
          <path d="M48 98a14 14 0 0 1 14-14h136a14 14 0 0 1 14 14v22c0 14-20 14-20 0 0 22-24 22-24 4 0 12-22 12-22 0 0 26-26 26-26 2 0 12-22 12-22-2 0 18-26 18-26-2 0 12-24 12-24-4z" fill="#fff4ee" />
          <path d="M82 50h96a8 8 0 0 1 8 8v28H74V58a8 8 0 0 1 8-8z" fill="#e8567a" />
          <path d="M150 50h28a8 8 0 0 1 8 8v28h-36z" fill="#c93d62" />
          {[96, 130, 164].map((x) => (
            <g key={x}>
              <circle cx={x} cy="42" r="10" fill="#c8102e" />
              <circle cx={x - 3} cy="39" r="3" fill="#ff8b9b" />
            </g>
          ))}
        </svg>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-4 p-7">
      {[
        ['Chocolate', '₹650', '#6b3324'],
        ['Red velvet', '₹720', '#b3203c'],
        ['Mango', '₹690', '#f5a800'],
      ].map(([name, price, color]) => (
        <div key={name}>
          <div className="flex h-24 items-end justify-center rounded-2xl bg-zinc-100 pb-3">
            <svg viewBox="0 0 90 60" className="h-16">
              <path d="M4 26 78 12a8 8 0 0 1 8 8v8z" fill="#fff4ee" />
              <path d="M4 26h82v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={color} />
              <path d="M4 38h82v5H4z" fill="#fff4ee" />
            </svg>
          </div>
          <div className="mt-2 flex justify-between text-sm font-semibold">
            <span>{name}</span>
            <span>{price}</span>
          </div>
        </div>
      ))}
      <span className="col-span-3 flex items-center gap-2 text-sm text-zinc-600">
        <MapPin className="h-4 w-4" /> Open today, 9 AM to 8 PM
      </span>
    </div>
  </div>
);

/** What goes out by itself: a reply, a saved contact, a reminder and a bill. */
export const RepliesVisual: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative h-[530px] w-[440px] shrink-0 origin-center scale-[0.68] sm:scale-[0.82] lg:scale-100">
      <div className="absolute top-20 right-2 w-[270px] rotate-3 rounded-2xl bg-white p-6 text-black shadow-[0_40px_80px_-20px_rgba(0,30,20,0.8)]">
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-bold">Bill</span>
          <FileText className="h-5 w-5 text-zinc-500" />
        </div>
        <div className="mt-5 space-y-3 text-[15px]">
          {[
            ['Consultation', '₹300'],
            ['Cleaning', '₹900'],
          ].map(([item, price]) => (
            <div key={item} className="flex justify-between border-b border-zinc-200 pb-3">
              <span>{item}</span>
              <span>{price}</span>
            </div>
          ))}
          <div className="flex justify-between pt-1 font-display text-2xl font-bold">
            <span>Total</span>
            <span>₹1,200</span>
          </div>
        </div>
        <div className="mt-24 rounded-full bg-[#25d366] py-3 text-center font-semibold">
          Pay with UPI
        </div>
      </div>

      <div className="absolute top-0 left-0 max-w-[230px] rounded-3xl rounded-bl-md bg-[#d9fdd3] px-5 py-4 text-[17px] leading-snug text-black shadow-2xl">
        Hello! Yes, we are open tomorrow from 9 AM.
      </div>
      <div className="absolute top-[302px] left-0 flex items-center gap-3 rounded-2xl bg-black px-4 py-3.5 text-white shadow-2xl">
        <UserPlus className="h-5 w-5 text-[#25d366]" />
        <span className="font-semibold">Anjali saved to your list</span>
      </div>
      <div className="absolute bottom-0 left-4 flex -rotate-3 items-center gap-3 rounded-2xl bg-[#ffe45c] px-5 py-4 text-black shadow-2xl">
        <BellRing className="h-6 w-6" />
        <span className="leading-tight">
          <strong className="block text-lg">Reminder sent</strong>
          Your visit is today, 11 AM
        </span>
      </div>
    </div>
  </div>
);

const bookings = [
  ['10:00', 'Rahul', 'Haircut'],
  ['11:30', 'Meena', 'Facial'],
  ['1:00', 'Arjun', 'Beard trim'],
];
const week = [38, 52, 45, 66, 74, 100, 82];

/** The owner's screen: today's sales and bookings. */
export const AppVisual: React.FC = () => (
  <div className="absolute inset-x-0 top-6 flex justify-center lg:top-16">
    <div className="w-[320px] shrink-0 rotate-[-5deg] rounded-[3.2rem] bg-black p-3 shadow-[0_50px_90px_-20px_rgba(10,0,60,0.9)] ring-2 ring-white/25 lg:w-[360px]">
      <div className="h-[700px] rounded-[2.6rem] bg-white p-6 text-black">
        <div className="mx-auto h-6 w-24 rounded-full bg-black" />
        <div className="mt-6 text-[15px] text-zinc-600">Today&apos;s sales</div>
        <div className="font-display text-5xl font-bold tracking-tight">₹8,450</div>
        <div className="mt-6 flex h-32 items-end gap-2">
          {week.map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col justify-end gap-1.5 text-center">
              <div
                style={{ height: `${h}%` }}
                className={`rounded-lg ${i === 5 ? 'bg-indigo-600' : 'bg-indigo-200'}`}
              />
              <span className="text-[13px] text-zinc-600">{'MTWTFSS'[i]}</span>
            </div>
          ))}
        </div>
        <div className="mt-7 font-display text-xl font-bold">Bookings</div>
        <div className="mt-3 space-y-2">
          {bookings.map(([time, name, what]) => (
            <div key={time} className="flex items-center gap-4 rounded-2xl bg-zinc-100 px-4 py-3">
              <span className="w-12 font-semibold text-indigo-700">{time}</span>
              <span className="leading-tight">
                <strong className="block">{name}</strong>
                <span className="text-sm text-zinc-600">{what}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
