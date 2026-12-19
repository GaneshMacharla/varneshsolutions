import React from 'react';
import {
  Bot,
  Globe,
  Layers,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';

const solutions = [
  {
    icon: Globe,
    title: 'Custom Websites & Landing Pages',
    description:
      'Ultra-fast, responsive business websites, SaaS marketing sites, and brand experiences crafted for SEO, trust, and high lead conversion.',
    stack: ['React / Next.js', 'Tailwind CSS', 'SEO', 'Vercel Edge'],
    metric: '99/100 Speed Score',
  },
  {
    icon: Workflow,
    title: 'Business Workflow Automations',
    description:
      'End-to-end process automation connecting your forms, CRM, WhatsApp, email, invoicing, and spreadsheets—running 24/7 with zero manual work.',
    stack: ['n8n / Make', 'Zapier', 'Webhooks', 'Custom APIs'],
    metric: '300+ Hours Saved/Mo',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps (iOS & Android)',
    description:
      'Smooth, native-grade mobile applications for customer bookings, e-commerce, loyalty, and field operations—published to both stores.',
    stack: ['React Native', 'Flutter', 'Push Alerts', 'App Store / Play'],
    metric: '4.9★ Store Quality',
  },
  {
    icon: Layers,
    title: 'Web Apps & Client Portals',
    description:
      'Custom SaaS platforms, internal admin dashboards, and customer portals with secure login, role permissions, and real-time analytics.',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Auth & Billing'],
    metric: 'Built for Scale',
  },
  {
    icon: Bot,
    title: 'AI Chatbots & Lead Assistants',
    description:
      'Smart WhatsApp and website AI assistants that answer customer questions, qualify leads, book appointments, and sync directly to your CRM.',
    stack: ['AI Agents', 'WhatsApp API', 'RAG Knowledge', '24/7 Triage'],
    metric: '3.2x Faster Response',
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce & Payment Systems',
    description:
      'Conversion-focused online stores with Razorpay/Stripe checkout, automated order notifications, inventory sync, and GST/invoice generation.',
    stack: ['Shopify / Custom', 'Stripe / Razorpay', 'Order Sync', 'Analytics'],
    metric: 'Zero-Friction Checkout',
  },
];

export const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            What We Provide
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Websites, Automations &amp; Apps — Engineered Under One Roof.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Whether you need a flagship website, automated daily operations, or a custom mobile and
            web app, we deliver complete digital systems tailored to your business.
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
