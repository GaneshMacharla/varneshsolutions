import React, { useEffect, useRef, useState } from 'react';
import { BellRing, Check, UserPlus } from 'lucide-react';

type Message = { from: 'customer' | 'shop'; text: string; time: string };

const chat: Message[] = [
  { from: 'customer', text: 'Hi, are you open tomorrow? How much is a consultation?', time: '10:30 PM' },
  {
    from: 'shop',
    text: 'Hello! Yes, we are open from 9 AM to 8 PM. A consultation is ₹300. Shall I book a slot for you?',
    time: '10:30 PM',
  },
  { from: 'customer', text: 'Yes please, 11 AM', time: '10:31 PM' },
  { from: 'shop', text: 'Done! You are booked for 11:00 AM. We will remind you in the morning.', time: '10:31 PM' },
];

// How long each step stays before the next one: 4 messages, then the finished chat.
const HOLD = [1700, 2600, 1700, 2200, 6000];

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const HeroPhone: React.FC = () => {
  const [step, setStep] = useState(() => (prefersStill() ? 4 : 0));
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersStill()) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % HOLD.length), HOLD[step]);
    return () => clearTimeout(id);
  }, [step]);

  useEffect(() => {
    if (prefersStill()) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !tilt.current) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      tilt.current.style.transform = `rotateY(${-10 + x * 16}deg) rotateX(${5 - y * 12}deg)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const shown = chat.slice(0, step + 1);
  const typing = step === 0 || step === 2;

  return (
    <div className="animate-float-slow [perspective:1400px]">
      <div
        ref={tilt}
        style={{ transform: 'rotateY(-10deg) rotateX(5deg)' }}
        className="relative w-[290px] transition-transform duration-500 ease-out [transform-style:preserve-3d] sm:w-[320px]"
      >
        <div className="rounded-[3.1rem] bg-gradient-to-br from-zinc-400 via-zinc-800 to-zinc-600 p-[3px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)]">
          <div className="rounded-[3rem] bg-black p-2.5">
            <div className="flex h-[560px] flex-col overflow-hidden rounded-[2.4rem] bg-[#0b141a] sm:h-[600px]">
              <div className="flex items-center justify-between bg-[#1f2c33] px-6 pt-3 text-[13px] font-semibold text-white">
                <span>10:31</span>
                <span className="h-6 w-20 rounded-full bg-black" />
                <span>84%</span>
              </div>
              <div className="flex items-center gap-3 bg-[#1f2c33] px-4 pt-3 pb-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 font-display font-bold text-white">
                  S
                </span>
                <div className="leading-tight">
                  <div className="text-[15px] font-semibold text-white">Sunrise Dental &amp; Care</div>
                  <div className="text-[13px] text-zinc-400">Replies automatically</div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-end gap-2 p-3">
                {shown.map((m) => (
                  <div
                    key={m.text}
                    className={`animate-pop max-w-[86%] rounded-2xl px-3 py-2 text-[15px] leading-snug text-white ${
                      m.from === 'customer'
                        ? 'self-start rounded-bl-md bg-[#1f2c33]'
                        : 'self-end rounded-br-md bg-[#005c4b]'
                    }`}
                  >
                    {m.text}
                    <span className="mt-0.5 block text-right text-xs text-white/65">{m.time}</span>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-1 self-end rounded-2xl bg-[#005c4b] px-3.5 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        style={{ animationDelay: `${i * 160}ms` }}
                        className="typing-dot h-1.5 w-1.5 rounded-full bg-white"
                      />
                    ))}
                  </div>
                )}
                {step >= 4 && (
                  <div className="animate-pop mt-1 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-[14px] font-semibold text-black">
                    <BellRing className="h-4 w-4 text-blue-600" />
                    Reminder set for 8:00 AM
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {step >= 3 && (
          <div className="absolute top-[24%] -left-10 hidden [transform:translateZ(70px)] sm:block xl:-left-24">
            <div className="animate-pop flex items-center gap-3 rounded-2xl bg-white py-3 pr-5 pl-3 text-black shadow-2xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <UserPlus className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight">
                <strong className="block">New customer saved</strong>
                <span className="inline-flex items-center gap-1 text-zinc-600">
                  Name and number <Check className="h-3.5 w-3.5 text-emerald-600" />
                </span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
