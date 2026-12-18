import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const cases = [
  {
    client: 'NexaFin Global',
    industry: 'Fintech • Core Payments',
    title: 'Sub-20ms Multi-Region Ledger Migration',
    summary:
      'Re-architected a monolithic payment processor into event-driven Go microservices on multi-region EKS with zero-downtime data replication.',
    metrics: [
      { label: 'P99 Latency', value: '16.8 ms' },
      { label: 'Infra Cost Cut', value: '-42%' },
      { label: 'Availability', value: '99.998%' },
    ],
  },
  {
    client: 'AetherHealth Systems',
    industry: 'Healthcare • Clinical AI',
    title: 'HIPAA-Compliant Clinical Triage Copilot',
    summary:
      'Engineered an air-gapped RAG and structured-extraction pipeline across 2.4M medical records with deterministic PHI redaction.',
    metrics: [
      { label: 'Intake Speed', value: '68% Faster' },
      { label: 'Citation Accuracy', value: '99.2%' },
      { label: 'Clinician NPS', value: '+74' },
    ],
  },
  {
    client: 'Kinetix Supply Chain',
    industry: 'Logistics • IoT Telemetry',
    title: 'Real-Time Fleet & Predictive Routing Lakehouse',
    summary:
      'Built a Kafka + Apache Iceberg streaming platform ingesting 18,000 connected vehicles with live ETA anomaly detection.',
    metrics: [
      { label: 'Events / Day', value: '1.8 Billion' },
      { label: 'Fuel Savings', value: '14.5%' },
      { label: 'Query Speedup', value: '11x' },
    ],
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              Verified Outcomes
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Production Impact Across Regulated Industries.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Request Full Architecture Deck
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.client}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-cyan-300">{c.client}</span>
                  <span className="font-mono text-slate-500">{c.industry}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.summary}</p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-5">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-lg font-bold text-white">{m.value}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
