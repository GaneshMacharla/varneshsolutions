import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe2,
  Lock,
  Play,
  Server,
  Sparkles,
} from 'lucide-react';

type HeroTab = 'cloud' | 'ai' | 'security';

const tabContent: Record<
  HeroTab,
  {
    badge: string;
    metric1: { label: string; value: string; delta: string };
    metric2: { label: string; value: string; delta: string };
    metric3: { label: string; value: string; delta: string };
    nodes: { name: string; region: string; load: string; status: string }[];
    logs: string[];
  }
> = {
  cloud: {
    badge: 'Multi-Region Kubernetes Mesh • Live',
    metric1: { label: 'Global Uptime', value: '99.998%', delta: '+0.04% SLA' },
    metric2: { label: 'P95 Edge Latency', value: '18.4 ms', delta: '-34% vs Q3' },
    metric3: { label: 'Active Pods', value: '1,420', delta: 'Auto-scaled' },
    nodes: [
      { name: 'eks-us-east-prod-01', region: 'Virginia, US', load: '41%', status: 'Healthy' },
      { name: 'gke-eu-central-02', region: 'Frankfurt, DE', load: '36%', status: 'Healthy' },
      { name: 'eks-ap-south-03', region: 'Mumbai, IN', load: '52%', status: 'Healthy' },
    ],
    logs: [
      '[14:42:09] gitops-sync: deployed v4.18.2 to prod-us-east (0 downtime)',
      '[14:42:14] finops-agent: reclaimed 28 idle GPU nodes (-$4,120/mo)',
      '[14:42:19] mesh-gateway: mTLS cert rotation completed across 42 services',
    ],
  },
  ai: {
    badge: 'Enterprise RAG & Agentic Inference',
    metric1: { label: 'Daily Inferences', value: '4.28M', delta: '+28% MoM' },
    metric2: { label: 'Grounded Accuracy', value: '98.6%', delta: 'Verified' },
    metric3: { label: 'Median TTFT', value: '210 ms', delta: 'vLLM Cluster' },
    nodes: [
      { name: 'rag-vector-cluster', region: 'pgvector + HNSW', load: '64%', status: 'Indexed' },
      { name: 'agent-orchestrator', region: 'Tool-Use Sandbox', load: '48%', status: 'Active' },
      { name: 'pii-guardrail-proxy', region: 'Zero-Leakage Filter', load: '22%', status: 'Enforced' },
    ],
    logs: [
      '[14:42:05] eval-runner: hallucination score 0.004 (threshold < 0.02)',
      '[14:42:11] agent-worker: resolved 142 Tier-2 support tickets autonomously',
      '[14:42:18] vector-sync: ingested 12,400 Confluence & Jira docs in 4.1s',
    ],
  },
  security: {
    badge: 'Zero-Trust & SOC2 Continuous Posture',
    metric1: { label: 'Threats Blocked', value: '14,920', delta: 'Last 24h' },
    metric2: { label: 'Compliance Score', value: '100%', delta: 'SOC2 + ISO' },
    metric3: { label: 'Mean Patch Time', value: '11 min', delta: 'Automated' },
    nodes: [
      { name: 'waf-edge-shield', region: 'Anycast L7', load: '19%', status: 'Protected' },
      { name: 'vault-kms-enclave', region: 'HSM Hardware', load: '14%', status: 'Sealed' },
      { name: 'iam-policy-auditor', region: 'Least-Privilege', load: '27%', status: 'Passing' },
    ],
    logs: [
      '[14:42:02] soc2-monitor: 148/148 automated controls verified',
      '[14:42:09] container-scan: 0 critical CVEs in release-2026.12.18',
      '[14:42:16] zero-trust: ephemeral SSH session expired for deploy-bot',
    ],
  },
};

const partners = [
  'NexaFin Global',
  'AetherHealth',
  'Kinetix Logistics',
  'OrbitalGrid',
  'VelocePay',
  'SynapseBio',
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HeroTab>('cloud');
  const current = tabContent[activeTab];

  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-20 right-1/6 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>ISO 27001 Certified • Cloud, AI & Product Engineering</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Engineering{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Intelligent Systems
              </span>{' '}
              for Global Scale.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Varnesh Solutions partners with high-growth enterprises to architect resilient cloud
              platforms, production AI agents, and category-defining digital products—delivered with
              sub-20ms performance and zero-trust security.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.3)] transition hover:brightness-110"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#mockups"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <Play className="h-4 w-4 text-cyan-400" />
                Explore Live Mockups
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">140+</div>
                <div className="mt-1 text-xs text-slate-400">Enterprise Launches</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">99.99%</div>
                <div className="mt-1 text-xs text-slate-400">Production SLA</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">42%</div>
                <div className="mt-1 text-xs text-slate-400">Avg. Cloud Cost Cut</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Command Center Mockup */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl p-4 shadow-[0_24px_80px_rgba(2,6,23,0.85)] sm:p-5">
              {/* Mockup Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    varnesh-ops://control-plane
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  LIVE TELEMETRY
                </span>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-950/70 p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('cloud')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'cloud'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  Cloud Mesh
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ai')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'ai'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  AI Agents
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('security')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === 'security'
                      ? 'bg-slate-800 text-cyan-300 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Zero-Trust
                </button>
              </div>

              {/* Active Badge */}
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="font-mono text-cyan-300">{current.badge}</span>
                <span className="text-slate-500">Region: Global Anycast</span>
              </div>

              {/* Metrics Row */}
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[current.metric1, current.metric2, current.metric3].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3"
                  >
                    <div className="text-[11px] text-slate-400">{m.label}</div>
                    <div className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                      {m.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-emerald-400">{m.delta}</div>
                  </div>
                ))}
              </div>

              {/* Cluster Nodes Table */}
              <div className="mt-4 space-y-2">
                {current.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="flex items-center justify-between rounded-xl border border-slate-800/70 bg-slate-950/60 px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Server className="h-3.5 w-3.5 text-cyan-400" />
                      <div>
                        <div className="font-mono font-medium text-slate-200">{node.name}</div>
                        <div className="text-[11px] text-slate-500">{node.region}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-slate-400">Load {node.load}</span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Stream Logs */}
              <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#04070f] p-3 font-mono text-[11px] leading-relaxed text-slate-300">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-500">
                  <Activity className="h-3 w-3 text-cyan-400" />
                  Deployment & Audit Stream
                </div>
                {current.logs.map((line) => (
                  <div key={line} className="truncate text-slate-300">
                    <span className="text-cyan-400">&gt;</span> {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Partner Strip */}
        <div className="mt-16 border-t border-slate-800/70 pt-8">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
            Trusted by Engineering Leaders at High-Velocity Enterprises
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p}
                className="font-display text-sm font-bold tracking-wide text-slate-400/90 transition hover:text-slate-200"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
