import React, { useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Check,
  DollarSign,
  FileCode2,
  Laptop,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';

type MockupView = 'finops' | 'copilot' | 'mobile';

export const MockupShowcase: React.FC = () => {
  const [view, setView] = useState<MockupView>('finops');
  const [env, setEnv] = useState<'prod' | 'staging'>('prod');
  const [deployApproved, setDeployApproved] = useState(false);

  return (
    <section id="mockups" className="relative border-b border-slate-800/70 bg-[#070b16] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
              Interactive Product Mockups
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Explore the Interfaces We Engineer.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Inspect live-styled mockups of our flagship enterprise deliverables—from FinOps
              cloud telemetry portals to AI RAG copilots and mobile incident-response apps.
            </p>
          </div>

          {/* Mockup Switcher */}
          <div className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-1.5">
            <button
              type="button"
              onClick={() => setView('finops')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'finops'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              FinOps Portal
            </button>
            <button
              type="button"
              onClick={() => setView('copilot')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'copilot'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              AI RAG Console
            </button>
            <button
              type="button"
              onClick={() => setView('mobile')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                view === 'mobile'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile Ops App
            </button>
          </div>
        </div>

        {/* MOCKUP 1: FinOps Desktop Portal */}
        {view === 'finops' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <div className="ml-3 rounded-md border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400">
                  https://finops.varneshsolutions.io/clusters
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEnv('prod')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                    env === 'prod'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  env: production
                </button>
                <button
                  type="button"
                  onClick={() => setEnv('staging')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                    env === 'staging'
                      ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  env: staging
                </button>
              </div>
            </div>

            {/* Dashboard Body */}
            <div className="grid gap-6 p-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Monthly Cloud Spend</span>
                      <DollarSign className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold text-white">
                      {env === 'prod' ? '$48,210' : '$6,480'}
                    </div>
                    <div className="mt-1 font-mono text-xs text-emerald-400">
                      {env === 'prod' ? '-38.4% vs baseline' : '-51.2% spot optimized'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">GPU Utilization</div>
                    <div className="mt-2 font-display text-2xl font-bold text-cyan-300">
                      {env === 'prod' ? '89.4%' : '74.1%'}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-400">
                      Karpenter Auto-Binpack
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="text-xs text-slate-400">Carbon Footprint</div>
                    <div className="mt-2 font-display text-2xl font-bold text-emerald-300">
                      {env === 'prod' ? '1.8 tCO2e' : '0.2 tCO2e'}
                    </div>
                    <div className="mt-1 font-mono text-xs text-emerald-400">
                      100% Hydro-Matched
                    </div>
                  </div>
                </div>

                {/* Throughput Bar Chart Mockup */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        24h Inference & API Request Volume ({env.toUpperCase()})
                      </h4>
                      <p className="text-xs text-slate-400">
                        Peak: 142,000 req/s • Zero dropped packets
                      </p>
                    </div>
                    <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                      Autoscaler Nominal
                    </span>
                  </div>
                  <div className="mt-5 flex h-36 items-end gap-2">
                    {(env === 'prod'
                      ? [42, 55, 48, 62, 78, 85, 92, 88, 96, 84, 79, 91, 95, 89, 76, 83]
                      : [22, 28, 35, 31, 44, 52, 48, 39, 45, 58, 41, 36, 49, 42, 33, 38]
                    ).map((val, idx) => (
                      <div key={idx} className="group relative flex-1">
                        <div
                          style={{ height: `${val}%` }}
                          className="w-full rounded-t-md bg-gradient-to-t from-blue-600/80 to-cyan-400/90 transition-all group-hover:brightness-125"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Savings Recommendations */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Automated FinOps Actions</h4>
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-4 space-y-3 text-xs">
                  {[
                    {
                      title: 'Right-size RDS Postgres Read Replicas',
                      saving: '+$2,840/mo saved',
                      status: 'Applied',
                    },
                    {
                      title: 'Migrate Batch ETL to Graviton4 Spot',
                      saving: '+$4,120/mo saved',
                      status: 'Applied',
                    },
                    {
                      title: 'Enable S3 Intelligent-Tiering Archive',
                      saving: '+$1,390/mo saved',
                      status: 'Queued',
                    },
                  ].map((act) => (
                    <div
                      key={act.title}
                      className="rounded-lg border border-slate-800/80 bg-slate-900/70 p-3"
                    >
                      <div className="font-medium text-slate-200">{act.title}</div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-emerald-400">{act.saving}</span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                          {act.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOCKUP 2: Enterprise AI RAG Console */}
        {view === 'copilot' && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] shadow-[0_30px_90px_rgba(2,6,23,0.9)]">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Terminal className="h-4 w-4 text-cyan-400" />
                Varnesh Enterprise Knowledge Copilot • v3.2
              </div>
              <span className="rounded-full bg-indigo-500/15 px-3 py-0.5 font-mono text-[11px] text-indigo-300">
                SOC2 Redaction Active
              </span>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Sidebar Sources */}
              <div className="border-b border-slate-800 bg-slate-950/50 p-5 lg:col-span-4 lg:border-r lg:border-b-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Connected Knowledge Graphs
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  {[
                    { name: 'GitHub Monorepo (412 repos)', count: '1.4M chunks' },
                    { name: 'Confluence Architecture RFCs', count: '28,400 docs' },
                    { name: 'PagerDuty Incident Postmortems', count: '4,920 logs' },
                    { name: 'AWS & Terraform State Schemas', count: 'Live Sync' },
                  ].map((src) => (
                    <div
                      key={src.name}
                      className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/60 px-3 py-2.5"
                    >
                      <span className="font-medium text-slate-200">{src.name}</span>
                      <span className="font-mono text-[11px] text-cyan-400">{src.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat & Citation Panel */}
              <div className="p-6 lg:col-span-8">
                <div className="space-y-4">
                  <div className="ml-auto max-w-xl rounded-2xl rounded-tr-sm bg-blue-600/20 px-4 py-3 text-sm text-slate-100 ring-1 ring-blue-500/30">
                    Why did checkout-service latency spike in eu-central-1 during yesterday&apos;s
                    flash sale, and which Terraform module controls its connection pool?
                  </div>

                  <div className="rounded-2xl rounded-tl-sm border border-slate-800 bg-slate-900/80 p-5 text-sm leading-relaxed text-slate-300">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs text-cyan-300">
                      <Bot className="h-4 w-4" />
                      Varnesh Copilot • Verified Answer (214ms)
                    </div>
                    <p>
                      At <span className="font-mono text-white">18:14 UTC</span>,{' '}
                      <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                        checkout-service
                      </code>{' '}
                      saturated its PgBouncer pool (max 120 connections) during a 4.6x traffic burst.
                      The pool ceiling is defined in{' '}
                      <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                        infra/modules/rds-proxy/variables.tf
                      </code>
                      . Increasing <code className="font-mono text-xs text-white">max_client_conn</code>{' '}
                      to 350 resolves the queuing bottleneck.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-3 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1 rounded bg-slate-950 px-2.5 py-1 text-slate-300">
                        <FileCode2 className="h-3 w-3 text-cyan-400" />
                        rds-proxy/variables.tf#L42
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-slate-950 px-2.5 py-1 text-slate-300">
                        <Shield className="h-3 w-3 text-emerald-400" />
                        Confidence: 99.1%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOCKUP 3: Mobile Ops App */}
        {view === 'mobile' && (
          <div className="mt-10 flex flex-col items-center justify-center gap-8 rounded-2xl border border-slate-800 bg-[#0b1120] p-8 lg:flex-row lg:p-12">
            {/* Phone Frame */}
            <div className="w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-slate-800 bg-[#050811] p-4 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
              <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-slate-800" />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono font-semibold text-white">Varnesh Ops</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  On-Call: Primary
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                  Production Canary Approval
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Release <span className="font-mono text-white">v4.19.0</span> passed 100% of
                  synthetic checks. Ready to promote to 100% global traffic?
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeployApproved(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {deployApproved ? 'Promoted!' : 'Approve'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeployApproved(false)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Rollback
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                  <span className="text-slate-300">Error Budget Remaining</span>
                  <span className="font-mono font-semibold text-cyan-300">99.4%</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-3">
                  <span className="text-slate-300">Active Incidents</span>
                  <span className="font-mono font-semibold text-emerald-400">0 P1 / 0 P2</span>
                </div>
              </div>
            </div>

            {/* Mobile App Specs */}
            <div className="max-w-md space-y-4">
              <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                iOS & Android • React Native
              </span>
              <h3 className="text-2xl font-bold text-white">
                Executive & SRE Mobile Command
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We build native-grade mobile companions for engineering and operations teams—featuring
                biometric deployment approvals, real-time SLA rings, and one-tap incident
                mitigation. Click <strong className="text-slate-200">Approve</strong> on the device
                mockup to test the interactive state.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Hardware-key & FaceID deployment signing
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Sub-second WebSocket telemetry push
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" />
                  Offline-resilient incident runbooks
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
