import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';

const navLinks = [
  { label: 'How We Help', href: '#solutions' },
  { label: 'Examples', href: '#mockups' },
  { label: 'Client Stories', href: '#case-studies' },
  { label: 'Simple Process', href: '#process' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'bg-black/95 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" aria-label="Varnesh Solutions, back to top">
          <Logo size={38} theme="dark" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:9347973942"
            className="inline-flex items-center gap-1.5 min-h-11 rounded-full bg-white px-5 text-[15px] font-semibold text-black transition hover:bg-zinc-200"
          >
            <Phone className="h-4 w-4" />
            Call 9347973942
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-white/10 text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="px-5 pb-6 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 font-display text-2xl font-semibold text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:9347973942"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 min-h-12 rounded-full bg-white px-5 font-semibold text-black"
            >
              <Phone className="h-4 w-4" />
              Call 9347973942
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
