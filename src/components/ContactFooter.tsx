import React, { useState } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { Logo } from './Logo';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppButton';

export const ContactFooter: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [need, setNeed] = useState('A Website for My Business');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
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
      setContact('');
      setMessage('');
      setIsFading(false);
    }, 200);
  };

  return (
    <>
      <section id="contact" className="bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Direct Contact */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Talk to a Real Person
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Let&apos;s Discuss Your Business Idea.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Have questions? Message us on WhatsApp, call us directly, or send a quick message
                here. We&apos;ll explain everything simply and give you an honest price—no pressure
                at all.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  <span>Chat on WhatsApp: 9347973942</span>
                </a>
                <a
                  href="tel:9347973942"
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                >
                  <Phone className="h-5 w-5 text-cyan-400" />
                  <span>Call Us: 9347973942</span>
                </a>
                <a
                  href="mailto:ganeshmacharla2020@gmail.com"
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                >
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <span>Email: ganeshmacharla2020@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Simple Form */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-all duration-200 ease-out sm:p-8 ${
                  isFading ? 'scale-[0.99] opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                {submitted ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                    <h3 className="mt-4 text-xl font-bold text-white">
                      Thank You, {name}!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                      We received your request for <strong className="text-white">{need}</strong> and will reach out to{' '}
                      <strong className="text-white">{contact}</strong> shortly. You can also call
                      us anytime at <strong className="text-white">9347973942</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Verma"
                          className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                          Phone Number or Email *
                        </label>
                        <input
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="e.g. 9876543210"
                          className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        What Do You Need?
                      </label>
                      <select
                        value={need}
                        onChange={(e) => setNeed(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                      >
                        <option>A Website for My Business</option>
                        <option>Automatic WhatsApp Replies &amp; Bills</option>
                        <option>A Phone App for My Customers</option>
                        <option>All Three (Website + Automation + App)</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        Tell Us About Your Business (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. I run a clinic / shop and want more customers to book online..."
                        className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                    >
                      Send Message
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800/80 bg-black py-10 text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <Logo size={34} theme="dark" />
            <p className="mt-3 text-xs text-zinc-500">
              © {new Date().getFullYear()} Varnesh Solutions •{' '}
              <a href="mailto:ganeshmacharla2020@gmail.com" className="hover:text-white">
                ganeshmacharla2020@gmail.com
              </a>{' '}
              •{' '}
              <a href="tel:9347973942" className="hover:text-white">
                9347973942
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
            <a href="#solutions" className="hover:text-white">
              How We Help
            </a>
            <a href="#mockups" className="hover:text-white">
              Examples
            </a>
            <a href="#case-studies" className="hover:text-white">
              Client Stories
            </a>
            <a href="#process" className="hover:text-white">
              Simple Process
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
