import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Logo } from './Logo';

export const ContactFooter: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Cloud & Kubernetes');
  const [brief, setBrief] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
                Start an Engagement
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to Architect Your Next Flagship System?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Book a 45-minute technical discovery session with a Varnesh Solutions Principal
                Architect. Receive a custom architecture &amp; cost estimate within 72 hours.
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
                  <span>Bengaluru • San Francisco • London</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800 bg-[#0b1120] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                    <h3 className="mt-4 text-xl font-bold text-white">
                      Architecture Request Received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                      Thank you, <span className="text-white">{name}</span>. A Principal Architect
                      for <span className="text-cyan-300">{track}</span> will reach out to{' '}
                      <span className="text-white">{email}</span> within 1 business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setBrief('');
                      }}
                      className="mt-6 rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Sharma"
                          className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-300">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="aarav@company.com"
                          className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Primary Solution Track
                      </label>
                      <select
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                      >
                        <option>Cloud &amp; Kubernetes</option>
                        <option>Enterprise AI &amp; RAG Agents</option>
                        <option>Full-Stack Product Engineering</option>
                        <option>Zero-Trust Cybersecurity &amp; SOC2</option>
                        <option>Data Lakehouse &amp; FinOps</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Project Brief &amp; Timeline
                      </label>
                      <textarea
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Tell us about your current architecture, scale targets, and timeline..."
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:brightness-110"
                    >
                      Request Architecture Consultation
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
              © {new Date().getFullYear()} Varnesh Solutions Pvt. Ltd. All rights reserved. •{' '}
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
              Solutions
            </a>
            <a href="#mockups" className="hover:text-cyan-300">
              Mockups
            </a>
            <a href="#case-studies" className="hover:text-cyan-300">
              Case Studies
            </a>
            <a href="#brand" className="hover:text-cyan-300">
              Brand &amp; Logo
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
