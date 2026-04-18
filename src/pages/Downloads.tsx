import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText, ClipboardList, CheckCircle2, ShoppingBag, Globe, BarChart3,
  Plane, Earth, Package, ArrowRight,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";
import { staggerParent, fadeUp, viewportOnce } from "../lib/motion";
import type { LucideIcon } from "lucide-react";
import "./downloads.css";

type Download = {
  Icon: LucideIcon;
  tag: "pdf" | "tmpl" | "kit" | "bundle";
  tagLabel: string;
  title: string;
  desc: string;
  price: string;
  id: string;
};

const DOWNLOADS: Download[] = [
  { Icon: FileText,       tag: "pdf",    tagLabel: "PDF Guide",     title: "UAE Business Setup Guide 2025",     desc: "40-page step-by-step guide covering mainland LLC, free zone, and offshore options. Includes cost tables and timeline estimates.", price: "AED 149", id: "dl-001" },
  { Icon: ClipboardList,  tag: "tmpl",   tagLabel: "Templates",     title: "Commercial Contract Bundle",        desc: "8 professionally drafted templates: NDA, Service Agreement, MOU, Consultancy Agreement, and more — UAE-law compliant.",      price: "AED 199", id: "dl-002" },
  { Icon: CheckCircle2,   tag: "kit",    tagLabel: "Compliance Kit",title: "UAE VAT & FTA Compliance Kit",      desc: "FTA registration checklist, VAT invoice requirements, e-invoicing readiness guide, and filing calendar — updated 2025.",    price: "AED 249", id: "dl-003" },
  { Icon: ShoppingBag,    tag: "kit",    tagLabel: "Launch Kit",    title: "E-Commerce UAE Launch Checklist",   desc: "Complete step-by-step checklist to launch a compliant e-commerce operation in the UAE, including payment gateway and licensing.", price: "AED 99", id: "dl-004" },
  { Icon: Globe,          tag: "bundle", tagLabel: "Bundle",        title: "GCC Market Entry Pack",             desc: "Market entry briefing documents for UAE, Saudi Arabia, and Kuwait — regulatory overview, commercial registration, and key contacts.", price: "AED 349", id: "dl-005" },
  { Icon: BarChart3,      tag: "tmpl",   tagLabel: "Templates",     title: "Business Plan & Pitch Template",    desc: "Investor-ready bilingual business plan template (English/Arabic) with financial projection tables and executive summary framework.", price: "AED 179", id: "dl-006" },
  { Icon: Plane,          tag: "kit",    tagLabel: "Consultation", title: "Visa Consultation — Individual",    desc: "30-minute one-on-one advisory session covering visa requirements, document checklist, and application guidance for your chosen destination.", price: "USD 20", id: "dl-007" },
  { Icon: Earth,          tag: "bundle", tagLabel: "Consultation", title: "Full Visa Advisory Session",        desc: "60-minute comprehensive session including document review, country-specific requirements, application strategy, and submission checklist.", price: "USD 50", id: "dl-008" },
];

type Bundle = {
  label: string;
  title: string;
  desc: string;
  includes: string[];
  price: string;
  sub: string;
  id: string;
};

const BUNDLES: Bundle[] = [
  {
    label: "Digital Bundle",
    title: "Business Digital Launchpad",
    desc: "Everything a new business needs to establish a professional digital presence — delivered within 5 working days.",
    includes: ["5-page professional website", "Business email setup (up to 5 accounts)", "Google Workspace configuration", "Basic SEO setup", "1 month post-launch support"],
    price: "AED 1,499", sub: "One-time payment · Delivered in 5 days", id: "bun-001",
  },
  {
    label: "E-Commerce Bundle",
    title: "E-Commerce Store Setup",
    desc: "A complete, payment-ready online store — built, tested, and handed over, ready to sell from day one.",
    includes: ["Full e-commerce store build", "Payment gateway integration", "Product catalogue setup (up to 50 products)", "Mobile-responsive design", "2 weeks post-launch support"],
    price: "AED 2,999", sub: "One-time payment · Delivered in 10 days", id: "bun-002",
  },
  {
    label: "Advisory Bundle",
    title: "Business Advisory Starter Pack",
    desc: "Three months of structured advisory support to establish your UAE business operations with clarity and compliance.",
    includes: ["Initial business structure consultation", "UAE FTA registration guidance", "3x monthly advisory sessions (1hr each)", "Document review and drafting support", "Email support throughout"],
    price: "AED 2,499", sub: "3-month package · Invoiced monthly", id: "bun-003",
  },
];

const STEPS = [
  { n: "1", t: "Choose Your Product",  d: "Select a subscription plan, digital download, or service bundle that fits your needs." },
  { n: "2", t: "Secure Checkout",      d: "Pay online by card, mobile wallet, or installment plan. Bank transfer available for service bundles and larger engagements." },
  { n: "3", t: "Instant Delivery",     d: "Digital downloads sent immediately to your email. Platform access activated within minutes." },
  { n: "4", t: "Ongoing Support",      d: "All purchases include dedicated support. Service bundles include direct coordination with our team." },
];

export function Downloads() {
  return (
    <div>
      <PageHeader
        eyebrow="Digital Resources"
        title="Downloads & "
        em="Service Bundles"
        subtitle="Ready-to-use guides, templates, and compliance kits — purchased online and delivered instantly. Plus fixed-scope service bundles for businesses that want results without open-ended engagements."
      />

      <section className="sec" id="downloads-grid">
        <div className="container">
          <Reveal><div className="eyebrow">Instant Downloads</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Digital <em>Resources</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Ready-to-use guides, templates, and compliance kits — purchased online and delivered instantly to your inbox.
            </p>
          </Reveal>

          <motion.div
            className="dl-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {DOWNLOADS.map(({ Icon, ...d }) => (
              <motion.div key={d.id} variants={fadeUp}>
                <GlassCard padding="md" className="dl-card" interactive>
                  <div className="dl-ico"><Icon size={22} /></div>
                  <div className={`dl-tag dl-tag--${d.tag}`}>{d.tagLabel}</div>
                  <div className="dl-title">{d.title}</div>
                  <p className="dl-desc">{d.desc}</p>
                  <div className="dl-footer">
                    <div className="dl-price">{d.price}<span>+ VAT</span></div>
                    <Link to="/contact" className="btn btn-ghost dl-buy">Enquire</Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">Packaged Services</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Ready-to-Deploy <em>Service Bundles</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Fixed-scope, fixed-price packages for businesses that want results without the uncertainty of open-ended engagements.
            </p>
          </Reveal>

          <motion.div
            className="bundle-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {BUNDLES.map(b => (
              <motion.div key={b.id} variants={fadeUp}>
                <GlassCard padding="lg" className="bun-card">
                  <div className="bun-label"><Package size={12} />{b.label}</div>
                  <h3 className="bun-title">{b.title}</h3>
                  <p className="bun-desc">{b.desc}</p>
                  <ul className="bun-inc">
                    {b.includes.map(it => <li key={it}>{it}</li>)}
                  </ul>
                  <div className="bun-foot">
                    <div>
                      <div className="bun-price">{b.price}</div>
                      <div className="bun-psub">{b.sub}</div>
                    </div>
                    <Link to="/contact" className="btn btn-primary">Get Started</Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">Purchase Process</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">How to <em>Buy</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Simple, secure, and instant. No account required for digital downloads.
            </p>
          </Reveal>

          <motion.div
            className="steps-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {STEPS.map(s => (
              <motion.div key={s.n} variants={fadeUp}>
                <GlassCard padding="lg" className="step-card">
                  <div className="step-num mono">{s.n.padStart(2, "0")}</div>
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={160}>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 40 }}>
              <Link to="/contact" className="btn btn-primary">Request a Quote <ArrowRight size={14} /></Link>
              <Link to="/pricing" className="btn btn-ghost">See E-Invoicing Platform</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
