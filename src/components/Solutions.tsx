import React from 'react';
import {
  BrainCircuit,
  CloudCog,
  Code2,
  Database,
  Gauge,
  ShieldCheck,
} from 'lucide-react';

const solutions = [
  {
    icon: CloudCog,
    title: 'Cloud & Kubernetes Platforms',
    description:
      'Multi-region AWS, GCP, and Azure foundations engineered with Terraform, ArgoCD GitOps, and automated disaster recovery.',
    stack: ['Terraform', 'EKS / GKE', 'Istio', 'ArgoCD'],
    metric: '99.99% Uptime SLA',
  },
  {
    icon: BrainCircuit,
    title: 'Enterprise AI & Agentic Systems',
    description:
      'Production-grade RAG pipelines, custom model fine-tuning, tool-calling agents, and deterministic PII guardrails.',
    stack: ['LangGraph', 'vLLM', 'pgvector', 'OpenAI / Gemini'],
    metric: '3.4x Workflow Velocity',
  },
  {
    icon: Code2,
    title: 'Full-Stack Product Engineering',
    description:
      'High-craft web and mobile applications built with strict type safety, edge rendering, and sub-100ms user interactions.',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Go / Node'],
    metric: '98+ Lighthouse Score',
  },
  {
    icon: Database,
    title: 'Real-Time Data & Lakehouses',
    description:
      'Streaming event architectures and governed analytics lakehouses that turn terabytes of raw telemetry into instant decisions.',
    stack: ['Kafka', 'Snowflake', 'dbt', 'Apache Iceberg'],
    metric: '1.2M Events / sec',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Trust Cybersecurity',
    description:
      'End-to-end IAM hardening, automated SAST/DAST gates, hardware-backed secrets management, and SOC2 / ISO 27001 readiness.',
    stack: ['Vault', 'OPA', 'Cloudflare WAF', 'Snyk'],
    metric: 'Zero Critical CVEs',
  },
  {
    icon: Gauge,
    title: 'DevOps & FinOps Optimization',
    description:
      'CI/CD pipeline acceleration, spot/GPU autoscaling, and unit-economics observability that eliminate wasted cloud spend.',
    stack: ['GitHub Actions', 'OpenTelemetry', 'Kubecost', 'Grafana'],
    metric: '42% Avg. Cost Saved',
  },
];

export const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            Core Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Full-Spectrum Technology Solutions, Built for Production.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            From foundational cloud infrastructure to autonomous AI workflows, every engagement is
            staffed by principal architects and shipped with measurable SLAs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/80"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-medium text-emerald-400">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-cyan-200">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
