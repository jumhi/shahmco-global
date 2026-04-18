import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, X, ShieldCheck, Smartphone, Landmark, Zap, ArrowRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { PageHeader } from "../components/PageHeader";
import { staggerParent, fadeUp, viewportOnce } from "../lib/motion";
import "./pricing.css";

type Plan = {
  name: string;
  badge?: string;
  desc: string;
  monthly: number;
  annual: number;
  included: string[];
  excluded: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    desc: "For freelancers and micro-businesses getting started with e-invoicing.",
    monthly: 99, annual: 79,
    included: [
      "UAE FTA-compliant e-invoices",
      "Up to 100 invoices / month",
      "1 user account",
      "PDF & email delivery",
      "Basic dashboard",
      "Standard support (48h)",
    ],
    excluded: ["ZATCA compliance", "API access", "Multi-entity"],
  },
  {
    name: "Professional",
    badge: "Most Popular",
    desc: "For growing SMEs requiring dual UAE + Saudi Arabia compliance.",
    monthly: 249, annual: 199,
    included: [
      "UAE FTA + ZATCA dual compliance",
      "Up to 500 invoices / month",
      "5 user accounts",
      "PDF, email & XML delivery",
      "Advanced dashboard & reports",
      "Priority support (12h)",
      "VAT return summary export",
    ],
    excluded: ["API access", "Multi-entity"],
    featured: true,
  },
  {
    name: "Enterprise",
    desc: "For corporations, accountants, and multi-entity operations.",
    monthly: 599, annual: 479,
    included: [
      "UAE FTA + ZATCA dual compliance",
      "Unlimited invoices",
      "Unlimited users",
      "All delivery formats + API",
      "Custom dashboard & white-label",
      "Dedicated account manager",
      "VAT return summary export",
      "Full API access",
      "Multi-entity & branch support",
    ],
    excluded: [],
  },
];

const FAQS = [
  { q: "Is the e-invoicing platform available now?",  a: "The platform is currently completing accreditation with UAE FTA and ZATCA. Early access and free trials are available — contact us to be first on the list." },
  { q: "Can I pay in installments?",                  a: "Yes. Flexible installment payment options are available for qualifying purchases. Details are presented at checkout based on your location and order value." },
  { q: "Are digital downloads refundable?",           a: "Digital products are non-refundable once downloaded and accessed. If you experience a technical issue preventing access, contact our support team within 48 hours of purchase." },
  { q: "Are prices inclusive of tax?",                a: "All displayed prices are exclusive of applicable taxes. A tax invoice is issued automatically upon payment, referencing our Corporate Tax TRN: 105208778800001." },
  { q: "Can I upgrade my plan later?",                a: "Yes. You can upgrade at any time and pay only the pro-rated difference. Downgrades take effect at the next billing cycle with 30 days notice." },
  { q: "Are service bundles available internationally?", a: "Digital downloads and advisory bundles are available globally. On-site service delivery is primarily available in the UAE and GCC region." },
];

const CREDS = [
  { Icon: Landmark,    label: "UAE FTA Compliant" },
  { Icon: ShieldCheck, label: "ZATCA Phase 2"    },
  { Icon: ShieldCheck, label: "256-bit Encrypted"},
  { Icon: Smartphone,  label: "Mobile Ready"     },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Flagship Product"
        title="Shahmco "
        em="E-Invoicing Platform"
        subtitle="UAE FTA and ZATCA-compliant e-invoicing software for SMEs and enterprises across the GCC. Generate, send, and manage compliant invoices — in Arabic and English — from one platform."
      />

      <div className="container">
        <Reveal>
          <div className="hero-actions" style={{ marginBottom: 18 }}>
            <a href="#pricing-section" className="btn btn-primary">View Pricing <ArrowRight size={14} /></a>
            <Link to="/contact" className="btn btn-ghost">Request Demo</Link>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="pricing-creds">
            {CREDS.map(({ Icon, label }) => (
              <span className="chip" key={label}><Icon size={12} />{label}</span>
            ))}
          </div>
        </Reveal>
      </div>

      <section className="sec" id="pricing-section">
        <div className="container">
          <Reveal><div className="eyebrow">E-Invoicing Platform</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Simple, Transparent <em>Pricing</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Choose the plan that fits your business. All plans include a 14-day free trial. Cancel anytime.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="bill-toggle" role="tablist" aria-label="Billing frequency">
              <button
                role="tab" aria-selected={!annual}
                className={`bill-opt ${!annual ? "bill-opt--active" : ""}`}
                onClick={() => setAnnual(false)}
              >Monthly</button>
              <button
                role="tab" aria-selected={annual}
                className={`bill-opt ${annual ? "bill-opt--active" : ""}`}
                onClick={() => setAnnual(true)}
              >
                Annual <span className="bill-save">SAVE 20%</span>
              </button>
            </div>
          </Reveal>

          <motion.div
            className="plan-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {PLANS.map(p => (
              <motion.div key={p.name} variants={fadeUp}>
                <GlassCard
                  intensity={p.featured ? "strong" : "base"}
                  padding="lg"
                  className={`plan-card ${p.featured ? "plan-card--featured" : ""}`}
                >
                  {p.badge && <div className="plan-badge"><Zap size={12} /> {p.badge}</div>}
                  <div className="plan-name">{p.name}</div>
                  <p className="plan-desc">{p.desc}</p>
                  <div className="plan-price">
                    <span className="plan-cur">AED</span>
                    <span className="plan-amt">{annual ? p.annual : p.monthly}</span>
                    <span className="plan-per">/mo</span>
                  </div>
                  <div className="plan-orig">
                    {annual ? `Billed AED ${p.annual * 12}/year (was AED ${p.monthly * 12})` : ""}
                  </div>
                  <div className="plan-sep" />
                  <ul className="plan-feat">
                    {p.included.map(f => <li key={f}><Check size={14} strokeWidth={2.6} />{f}</li>)}
                    {p.excluded.map(f => <li key={f} className="plan-feat--na"><X size={14} />{f}</li>)}
                  </ul>
                  <Link to="/contact" className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} plan-cta`}>
                    Start Free Trial
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={100}>
            <p className="pricing-fineprint">
              All prices exclusive of UAE VAT (5%). Annual plans billed as a single payment.
              Cancel or downgrade anytime with 30 days notice.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">Common Questions</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Product <em>FAQs</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>

          <motion.div
            className="faq-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {FAQS.map(f => (
              <motion.div key={f.q} variants={fadeUp}>
                <GlassCard padding="md" className="faq-card">
                  <h4>{f.q}</h4>
                  <p>{f.a}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={120}>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 36 }}>
              <Link to="/contact" className="btn btn-ghost">Have Another Question?</Link>
              <Link to="/downloads" className="btn btn-primary">See Downloads <ArrowRight size={14} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
