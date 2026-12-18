import React from 'react';
import { Download, Layers, Palette, Type } from 'lucide-react';
import { Logo } from './Logo';

const palette = [
  { name: 'Electric Cyan', hex: '#22D3EE', role: 'Primary Accent & Telemetry' },
  { name: 'Deep Indigo', hex: '#4F46E5', role: 'Secondary Brand Gradient' },
  { name: 'Obsidian Navy', hex: '#060913', role: 'Canvas & Dark Surface' },
  { name: 'Slate Titanium', hex: '#F8FAFC', role: 'High-Contrast Typography' },
];

export const BrandShowcase: React.FC = () => {
  return (
    <section id="brand" className="border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              Custom Brand Identity & Logo
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              The Varnesh Solutions Design System.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Our bespoke geometric V-prism mark symbolizes the convergence of cloud infrastructure
              and intelligent AI—engineered as a scalable vector system for web, mobile, and print.
            </p>
          </div>

          <a
            href="/logo.svg"
            download="varnesh-solutions-logo.svg"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
          >
            <Download className="h-4 w-4" />
            Download Vector Logo (SVG)
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Dark & Light Logo Lockups */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#060913] p-8">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Primary Dark Lockup
              </span>
              <div className="my-8 flex items-center justify-center">
                <Logo size={54} />
              </div>
              <span className="text-xs text-slate-400">
                Used across dark SaaS surfaces, headers, and developer portals.
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/20 bg-slate-100 p-8 text-slate-900">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Light Surface Lockup
              </span>
              <div className="my-8 flex items-center justify-center">
                <div className="inline-flex items-center gap-3">
                  <Logo size={54} showWordmark={false} />
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-xl font-extrabold tracking-tight text-slate-950">
                      VARNESH
                    </span>
                    <span className="mt-1 font-mono text-[11px] font-semibold tracking-[0.28em] text-blue-600">
                      SOLUTIONS
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-xs text-slate-600">
                High-contrast lockup for investor decks, whitepapers, and invoices.
              </span>
            </div>

            {/* App Icon & Grid Anatomy */}
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:col-span-2">
              <div className="flex items-center gap-5">
                <Logo size={64} showWordmark={false} />
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Layers className="h-4 w-4 text-cyan-400" />
                    App Icon & Favicon Mark
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    16px squircle radius • Dual-gradient vector wings • Precision apex diamond
                  </p>
                </div>
              </div>
              <span className="hidden rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-300 sm:inline-block">
                64×64 Grid
              </span>
            </div>
          </div>

          {/* Color & Typography System */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Palette className="h-4 w-4 text-cyan-400" />
                Brand Color Tokens
              </div>
              <div className="mt-4 space-y-3">
                {palette.map((c) => (
                  <div key={c.hex} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-8 w-8 rounded-lg border border-white/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div>
                        <div className="font-semibold text-slate-200">{c.name}</div>
                        <div className="text-[11px] text-slate-500">{c.role}</div>
                      </div>
                    </div>
                    <span className="font-mono text-slate-300">{c.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Type className="h-4 w-4 text-cyan-400" />
                Typography Hierarchy
              </div>
              <div className="mt-4 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-display text-sm font-bold text-white">
                    Plus Jakarta Sans
                  </span>
                  <span className="font-mono text-slate-500">Display & Headings</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-sm font-medium text-slate-200">Inter</span>
                  <span className="font-mono text-slate-500">Body & UI Copy</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-cyan-300">JetBrains Mono</span>
                  <span className="font-mono text-slate-500">Telemetry & Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
