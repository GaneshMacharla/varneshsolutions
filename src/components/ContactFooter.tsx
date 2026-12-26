import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { WHATSAPP_URL, WhatsAppIcon, whatsAppLink } from './WhatsAppButton';

export const ContactFooter: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [need, setNeed] = useState('A Website for My Business');
  const [message, setMessage] = useState('');

  const requestLink = whatsAppLink(
    [
      'Hi Varnesh Solutions, I would like a free quote.',
      '',
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `I need: ${need}`,
      ...(message.trim() ? [`About my business: ${message.trim()}`] : []),
    ].join('\n')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    // Opened straight from the tap, otherwise browsers block the new tab
    window.open(requestLink, '_blank', 'noopener,noreferrer');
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
      <section id="contact" className="bg-blue-700 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Direct Contact */}
            <div className="lg:col-span-5">
              <h2 className="section-title lg:!text-[3.4rem]">
                Let&apos;s discuss your business idea.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-blue-100">
                Have questions? Message us on WhatsApp, call us directly, or send a quick message
                here. We&apos;ll explain everything simply and give you an honest price—no pressure
                at all.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full bg-[#25d366] px-6 py-4 font-semibold text-[#03210f] transition hover:bg-[#3be37a]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Chat on WhatsApp: 9347973942</span>
                </a>
                <a
                  href="tel:9347973942"
                  className="flex items-center gap-3 rounded-full bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>Call Us: 9347973942</span>
                </a>
                <a
                  href="mailto:ganeshmacharla2020@gmail.com"
                  className="flex items-center gap-3 rounded-full bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/20"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">Email: ganeshmacharla2020@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Simple Form */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-[2rem] bg-black p-6 transition-all duration-200 ease-out sm:p-10 ${
                  isFading ? 'scale-[0.99] opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                {submitted ? (
                  <div className="py-8 text-center">
                    <WhatsAppIcon className="mx-auto h-12 w-12 text-[#25d366]" />
                    <h3 className="mt-4 text-xl font-bold text-white">
                      One last step, {name}: press send in WhatsApp.
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                      Your message is typed out and ready. We get it once you press send. If WhatsApp did
                      not open, use the button below or call us at{' '}
                      <a href="tel:9347973942" className="font-semibold text-white underline">
                        9347973942
                      </a>
                      .
                    </p>
                    <a
                      href={requestLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-wa mt-6"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Open WhatsApp
                    </a>
                    <br />
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-3 min-h-11 px-4 text-sm font-semibold text-zinc-300 hover:text-white"
                    >
                      Start a new message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-zinc-300">
                          Your Name *
                        </label>
                        <input id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Verma"
                          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-base text-white placeholder-zinc-400 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-reach" className="mb-1.5 block text-sm font-semibold text-zinc-300">
                          Phone Number or Email *
                        </label>
                        <input id="contact-reach"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="e.g. 9876543210"
                          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-base text-white placeholder-zinc-400 focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-need" className="mb-1.5 block text-sm font-semibold text-zinc-300">
                        What Do You Need?
                      </label>
                      <select id="contact-need"
                        value={need}
                        onChange={(e) => setNeed(e.target.value)}
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-base text-white focus:border-cyan-400 focus:outline-none"
                      >
                        <option>A Website for My Business</option>
                        <option>Automatic WhatsApp Replies &amp; Bills</option>
                        <option>A Phone App for My Customers</option>
                        <option>All Three (Website + Automation + App)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-zinc-300">
                        Tell Us About Your Business (Optional)
                      </label>
                      <textarea id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. I run a clinic / shop and want more customers to book online..."
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-base text-white placeholder-zinc-400 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-wa w-full"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Send on WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-black pt-14 text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <Logo size={34} theme="dark" />
            <p className="mt-3 text-sm text-zinc-400">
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
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300">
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
        <div
          aria-hidden="true"
          className="mt-12 -mb-[5vw] bg-gradient-to-b from-blue-600 to-black bg-clip-text text-center font-display text-[26vw] leading-none font-bold tracking-[-0.06em] text-transparent select-none"
        >
          Varnesh
        </div>
      </footer>
    </>
  );
};
