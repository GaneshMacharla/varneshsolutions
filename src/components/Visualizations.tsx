import React, { useState } from 'react';
import { Clock, PieChart, TrendingUp } from 'lucide-react';

const monthlyGrowth = [
  { month: 'Month 1', calls: 18, label: '18 inquiries' },
  { month: 'Month 2', calls: 32, label: '32 inquiries' },
  { month: 'Month 3', calls: 48, label: '48 inquiries' },
  { month: 'Month 4', calls: 63, label: '63 inquiries' },
  { month: 'Month 5', calls: 79, label: '79 inquiries' },
  { month: 'Month 6', calls: 96, label: '96 inquiries' },
];

const channelBreakdown = [
  {
    name: 'Your Website (Google & Maps)',
    percent: 48,
    color: '#22d3ee',
    note: 'New people finding you online',
  },
  {
    name: 'WhatsApp Auto-Replies',
    percent: 34,
    color: '#25D366',
    note: 'Instant answers & bookings 24/7',
  },
  {
    name: 'Your Phone App',
    percent: 18,
    color: '#6366f1',
    note: 'Repeat customers ordering again',
  },
];

export const Visualizations: React.FC = () => {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(5);
  const [activeSlice, setActiveSlice] = useState<number>(0);

  return (
    <section id="visualizations" className="border-b border-zinc-800/80 bg-[#050505] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Visual Results
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            See the Difference in Simple Numbers.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Clear charts showing how much time you save and how your customer inquiries grow after
            launching your website, automations, and app.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* VISUAL 1: Customer Growth Bar Chart */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:border-zinc-700">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <TrendingUp className="h-4 w-4 text-cyan-400" />
                  Monthly Customer Calls &amp; Orders
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                  +5x in 6 mos
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                Hover or tap any bar to see monthly inquiries.
              </p>
            </div>

            <div className="mt-8">
              <div className="flex h-44 items-end gap-2.5">
                {monthlyGrowth.map((item, idx) => {
                  const isActive = hoveredMonth === idx;
                  return (
                    <button
                      key={item.month}
                      type="button"
                      onMouseEnter={() => setHoveredMonth(idx)}
                      onClick={() => setHoveredMonth(idx)}
                      className="group relative flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                    >
                      {isActive && (
                        <span className="mb-1.5 whitespace-nowrap rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-black shadow">
                          {item.calls}
                        </span>
                      )}
                      <div
                        style={{ height: `${item.calls}%` }}
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-t from-blue-500 to-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                            : 'bg-zinc-800 hover:bg-zinc-700'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 grid grid-cols-6 text-center text-[10px] font-medium text-zinc-500">
                {monthlyGrowth.map((item, idx) => (
                  <span
                    key={item.month}
                    className={hoveredMonth === idx ? 'font-bold text-cyan-300' : ''}
                  >
                    M{idx + 1}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-zinc-800 bg-black px-3.5 py-2.5 text-xs text-zinc-300">
              {hoveredMonth !== null ? (
                <>
                  <span className="font-bold text-white">
                    {monthlyGrowth[hoveredMonth].month}:
                  </span>{' '}
                  ~{monthlyGrowth[hoveredMonth].label} from Google &amp; WhatsApp
                </>
              ) : (
                'Steady growth every month'
              )}
            </div>
          </div>

          {/* VISUAL 2: Before vs After Time Saved */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:border-zinc-700">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Clock className="h-4 w-4 text-cyan-400" />
                  Weekly Manual Work Saved
                </div>
                <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                  90% Less Work
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                Time spent replying to FAQs, writing bills &amp; updating lists.
              </p>
            </div>

            <div className="my-8 space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-400">Before (Doing It By Hand)</span>
                  <span className="font-bold text-rose-400">14 hrs / week</span>
                </div>
                <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-zinc-900">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-700" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">After (With Auto-Replies)</span>
                  <span className="font-bold text-emerald-400">1 hr / week</span>
                </div>
                <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-zinc-900">
                  <div className="h-full w-[10%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_16px_rgba(52,211,153,0.4)] transition-all duration-700" />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
              ✓ You get back <strong className="text-white">13+ hours every week</strong> for your
              family &amp; customers.
            </div>
          </div>

          {/* VISUAL 3: Where Customers Come From (Donut Chart) */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-300 hover:border-zinc-700">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <PieChart className="h-4 w-4 text-cyan-400" />
                  Where Your Orders Come From
                </div>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                How your website, WhatsApp, and app work together.
              </p>
            </div>

            {/* SVG Donut Ring */}
            <div className="my-5 flex items-center justify-center">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#18181b"
                    strokeWidth="4.2"
                  />
                  {/* 48% Cyan */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={activeSlice === 0 ? '5.2' : '4.2'}
                    strokeDasharray="42.2 88"
                    strokeDashoffset="0"
                    className="transition-all duration-300"
                  />
                  {/* 34% WhatsApp Green */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#25D366"
                    strokeWidth={activeSlice === 1 ? '5.2' : '4.2'}
                    strokeDasharray="29.9 88"
                    strokeDashoffset="-42.2"
                    className="transition-all duration-300"
                  />
                  {/* 18% Indigo */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth={activeSlice === 2 ? '5.2' : '4.2'}
                    strokeDasharray="15.9 88"
                    strokeDashoffset="-72.1"
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="font-display text-xl font-extrabold text-white">
                    {channelBreakdown[activeSlice].percent}%
                  </div>
                  <div className="text-[10px] text-zinc-400">Share</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {channelBreakdown.map((ch, idx) => (
                <button
                  key={ch.name}
                  type="button"
                  onMouseEnter={() => setActiveSlice(idx)}
                  onClick={() => setActiveSlice(idx)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                    activeSlice === idx
                      ? 'border-zinc-700 bg-black'
                      : 'border-transparent bg-transparent hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: ch.color }}
                    />
                    <span className="font-medium text-zinc-200">{ch.name}</span>
                  </div>
                  <span className="font-bold text-white">{ch.percent}%</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
