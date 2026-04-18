import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Landmark, CreditCard, ShieldCheck, Globe, Package,
  Monitor, Building2, FileText, Plane, Network, ArrowRight, Sparkles,
} from "lucide-react";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { staggerParent, fadeUp, viewportOnce } from "../lib/motion";
import "./home.css";

const TRUST = [
  { icon: Landmark,    label: "SPCFZ Licensed · No. 4423928" },
  { icon: CreditCard,  label: "B2C & B2B Ready" },
  { icon: ShieldCheck, label: "AML / KYC Compliant" },
  { icon: Globe,       label: "GCC & International Markets" },
  { icon: Package,     label: "Instant Digital Delivery" },
];

const SERVICES = [
  {
    n: "01", Icon: Monitor,
    title: "Digital Solutions & E-Commerce",
    items: [
      "Website design & development",
      "E-commerce store setup",
      "Business systems: CRM, email, workflows",
      "Payment integration guidance",
    ],
  },
  {
    n: "02", Icon: Building2,
    title: "Business Support & Advisory",
    items: [
      "UAE business setup guidance",
      "Market entry strategy",
      "Coordination with licensed service providers",
      "Business structuring assistance",
    ],
  },
  {
    n: "03", Icon: FileText,
    title: "Commercial Advisory & Documentation",
    items: [
      "Commercial agreement drafting support",
      "NDA & inter-party contract preparation",
      "Business partner profile review",
      "Feasibility assessments & business advisory",
    ],
    note: "All services are provided strictly on an advisory basis. We do not provide legal representation.",
  },
  {
    n: "04", Icon: Plane,
    title: "Travel & Lifestyle Services",
    items: [
      "Travel planning and packages",
      "Tourism support services",
      "Partner-based booking assistance",
      "Visa consultation & application guidance",
    ],
  },
  {
    n: "05", Icon: Network,
    title: "International Business Coordination",
    items: [
      "International market entry support",
      "Business partner introduction services",
      "Cross-border liaison and communication support",
      "Inter-party coordination support",
    ],
    note: "Coordination and liaison support only. All commercial transactions are concluded directly between the contracting parties.",
  },
];

const STEPS = [
  { n: "1", title: "Share Requirements", desc: "Tell us your goals and challenges — we listen first, then advise." },
  { n: "2", title: "Analyze & Propose",  desc: "We identify the best approach or connect you with the right licensed partners." },
  { n: "3", title: "Execution",          desc: "Services delivered directly by our team or through licensed third-party providers." },
  { n: "4", title: "Ongoing Support",    desc: "We stay involved for smooth coordination and measurable results." },
];

export function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-content">
          <motion.span
            className="chip hero-chip"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Sparkles size={12} /> UAE-Based Global Excellence · SPCFZ Licensed
          </motion.span>

          <motion.h1
            className="h-display hero-h1"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            Business Support,
            <em>Digital Solutions</em>
            & Global Connections.
          </motion.h1>

          <motion.p
            className="sub hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
          >
            Advisory, digital transformation, and ready-to-purchase software products — serving businesses and
            individuals across the GCC and international markets.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
          >
            <Link to="/pricing" className="btn btn-primary">Browse Products <ArrowRight size={14} /></Link>
            <Link to="/services" className="btn btn-ghost">Our Services</Link>
          </motion.div>
        </div>
      </section>

      <section className="trust-bar">
        <div className="container trust-inner">
          {TRUST.map(({ icon: Icon, label }) => (
            <div className="trust-item" key={label}>
              <Icon size={15} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">What We Offer</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Our <em>Core Services</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Structured advisory, digital, and business support services — delivered with precision, transparency,
              and a commitment to long-term client success.
            </p>
          </Reveal>

          <motion.div
            className="services-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {SERVICES.map(({ n, Icon, title, items, note }) => (
              <motion.div key={n} variants={fadeUp}>
                <GlassCard interactive padding="lg" className="service-card">
                  <div className="service-top">
                    <span className="service-n mono">{n}</span>
                    <span className="service-icon"><Icon size={22} /></span>
                  </div>
                  <h3 className="service-title">{title}</h3>
                  <ul className="service-items">
                    {items.map(it => <li key={it}><span className="bullet" aria-hidden="true" />{it}</li>)}
                  </ul>
                  {note ? <p className="service-note">{note}</p> : null}
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="container" style={{ textAlign: "center" }}>
          <Reveal><div className="eyebrow" style={{ justifyContent: "center" }}>Our Process</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">How It <em>Works</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" style={{ marginInline: "auto" }} /></Reveal>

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
                  <div className="step-n">{s.n}</div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec">
        <div className="container" style={{ textAlign: "center" }}>
          <Reveal><div className="eyebrow" style={{ justifyContent: "center" }}>Our Foundation</div></Reveal>
          <Reveal delay={60}>
            <h2 className="h-section" style={{ maxWidth: 820, margin: "0 auto" }}>
              We combine digital expertise, global networks, and strategic partnerships to
              <em style={{ display: "inline", color: "var(--gold)" }}> support businesses at every stage of growth.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 28 }}>
              <Link to="/pricing" className="btn btn-primary">Browse Products <ArrowRight size={14} /></Link>
              <Link to="/services" className="btn btn-ghost">View All Services</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
