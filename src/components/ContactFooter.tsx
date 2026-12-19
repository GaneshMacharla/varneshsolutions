import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Logo } from './Logo';

export const ContactFooter: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('A Website for My Business');
  const [brief, setBrief] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setIsFading(true);
    setTimeout(() => {
      setSubmitted(true);
      setIsFading(false);
    }, 200);
  };

  const handleReset = () => {
    setIsFading(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setBrief('');
      setIsFading(false);
    }, 200);
  };

  return (
    <>
      <section id="contact" className="border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
                Let&apos;s Talk
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to Build Your Website, Automation, or App?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Send us a quick message or call us directly. We&apos;ll listen to what you need,
                explain everything simply, and give you a clear plan and price.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <a
                  href="mailto:ganeshmacharla2020@gmail.com"
                  className="flex items-center gap-3 transition hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>ganeshmacharla2020@gmail.com</span>
                </a>
                <a
                  href="tel:9347973942"
                  className="flex items-center gap-3 transition hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 text-cyan-400" />
                  <span>9347973942</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  <span>Available Worldwide • Remote &amp; On-Call Support</span>
                </div>
              </div>
            </div>

            {/* Right Simple Contact Form */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-2xl border border-slate-800 bg-[#0b1120] p-6 transition-all duration-200 ease-out sm:p-8 ${
                  isFading ? 'opacity-0 scale-[0.99]' : 'opacity-100 scale-100'
                }`}
              >
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                    <h3 className="mt-4 text-xl font-bold text-white">
                      Thanks, {name}! We Got Your Message.
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                      We will reply to <span className="text-white">{email}</span> within 24 hours
                      to discuss <span className="text-cyan-300">{track}</span>. Need it sooner?
                      Call us at <span className="text-white">9347973942</span>.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Verma"
                          className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          Your Email or Phone *
                        </label>
                        <input
                          type="text"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com or 9876543210"
                          className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        What Do You Want to Build?
                      </label>
                      <select
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                      >
                        <option>A Website for My Business</option>
                        <option>Automations to Save Daily Time</option>
                        <option>A Mobile or Web App</option>
                        <option>A WhatsApp / Website Chat Assistant</option>
                        <option>Website + Automations + App Together</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Tell Us About Your Idea (In Your Own Words)
                      </label>
                      <textarea
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="e.g. I run a clinic and want a website where patients can book appointments and get WhatsApp reminders..."
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:brightness-110"
                    >
                      Get My Free Plan &amp; Quote
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#050811] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <Logo size={34} />
            <p className="mt-3 text-xs text-slate-500">
              © {new Date().getFullYear()} Varnesh Solutions. All rights reserved. •{' '}
              <a href="mailto:ganeshmacharla2020@gmail.com" className="hover:text-cyan-300">
                ganeshmacharla2020@gmail.com
              </a>{' '}
              •{' '}
              <a href="tel:9347973942" className="hover:text-cyan-300">
                9347973942
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-slate-400">
            <a href="#solutions" className="hover:text-cyan-300">
              What We Do
            </a>
            <a href="#mockups" className="hover:text-cyan-300">
              Examples
            </a>
            <a href="#case-studies" className="hover:text-cyan-300">
              Results
            </a>
            <a href="#process" className="hover:text-cyan-300">
              How It Works
            </a>
            <a href="#contact" className="hover:text-cyan-300">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
