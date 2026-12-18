import React from 'react';
import { Quote } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Discovery & Architecture',
    detail:
      '2-week technical blueprint covering threat modeling, cloud topology, AI feasibility, and fixed-milestone roadmap.',
  },
  {
    num: '02',
    title: 'Rapid Prototyping',
    detail:
      'Interactive UI mockups and working vertical-slice APIs in production-like sandboxes within 14 days.',
  },
  {
    num: '03',
    title: 'Production Engineering',
    detail:
      'CI/CD-automated sprints with 90%+ test coverage, OpenTelemetry tracing, and bi-weekly executive demos.',
  },
  {
    num: '04',
    title: '24/7 SRE & Scale',
    detail:
      'Dedicated reliability engineers, FinOps cost tuning, and continuous model evaluation post-launch.',
  },
];

const testimonials = [
  {
    quote:
      'Varnesh Solutions cut our global payment latency in half while reducing AWS spend by 42%. Their principal engineers operated like an extension of our founding team.',
    author: 'Elena Rostova',
    role: 'VP of Engineering, NexaFin Global',
  },
  {
    quote:
      'Their HIPAA-compliant RAG architecture passed our security audit on the first review and saved our clinicians over 1,200 hours a month.',
    author: 'Dr. Vikram Mehta',
    role: 'Chief Digital Officer, AetherHealth',
  },
  {
    quote:
      'From custom brand UI mockups to Kubernetes GitOps, Varnesh delivered a cohesive platform six weeks ahead of our board deadline.',
    author: 'Marcus Vance',
    role: 'CTO, Kinetix Supply Chain',
  },
];

export const ProcessAndTestimonials: React.FC = () => {
  return (
    <section id="process" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            Delivery Methodology
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            From Architecture Blueprint to 99.99% Production.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6"
            >
              <span className="font-mono text-xs font-bold text-cyan-400">{s.num}</span>
              <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b1120] p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-cyan-400/60" />
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <div className="text-sm font-bold text-white">{t.author}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
