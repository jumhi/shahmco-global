import { motion } from "framer-motion";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { PageHeader } from "../components/PageHeader";
import { staggerParent, fadeLeft, fadeRight, viewportOnce } from "../lib/motion";
import "./about.css";

const STATS = [
  { num: "SPCFZ",     label: "Sharjah Publishing City Free Zone" },
  { num: "4423928",   label: "License No. — Valid to Sep 2026" },
  { num: "5",         label: "Licensed Business Activities" },
  { num: "GCC+",      label: "GCC & Sub-Saharan Markets" },
];

const TAGS = ["Commercial Brokerage", "Software Dev", "E-Commerce", "Travel & Tourism", "Digital Marketing"];

const PARAGRAPHS = [
  "Shahmco Global FZC LLC is a commercial brokerage and advisory firm registered in the Sharjah Publishing City Free Zone (SPCFZ), UAE — License No. 4423928.01, issued 03 September 2025, valid through 02 September 2026.",
  "We support entrepreneurs, SMEs, and corporations across digital transformation, international business coordination, and commercial advisory — serving clients across the GCC and sub-Saharan markets with local insight and global reach.",
  "Where services require licensed professionals — such as company formation or banking — we coordinate with verified, regulated third-party providers rather than acting beyond our licensed scope.",
];

export function About() {
  return (
    <div>
      <PageHeader eyebrow="About Us" title="Who We " em="Are" />

      <section className="sec">
        <div className="container">
          <motion.div
            className="about-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.div variants={fadeLeft}>
              <GlassCard intensity="strong" padding="lg">
                <div className="stat-list">
                  {STATS.map(s => (
                    <div className="stat-item" key={s.label}>
                      <div className="stat-num mono">{s.num}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="tag-row">
                  {TAGS.map(t => <span className="chip" key={t}>{t}</span>)}
                </div>
              </GlassCard>
            </motion.div>

            <motion.div variants={fadeRight}>
              <div className="eyebrow">Our Story</div>
              <h2 className="h-section">Built on <em>Trust & Transparency</em></h2>
              <div className="divider" />
              {PARAGRAPHS.map((p, i) => (
                <p className="about-p" key={i}>{p}</p>
              ))}
              <div className="svc-note" style={{ marginTop: 24 }}>
                <strong>Registered Entity:</strong> Shahmco Global FZC LLC — Sharjah Publishing City Free Zone (SPCFZ), Sharjah, UAE.<br />
                Activities: <span className="mono">4610.01 · 4610.11 · 4791.07 · 6201.01 · 7911.02</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="container">
          <Reveal><div className="eyebrow">Compliance Framework</div></Reveal>
          <Reveal delay={60}>
            <h2 className="h-section" style={{ maxWidth: 780 }}>Licensed, Transparent, <em>Accountable.</em></h2>
          </Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              We operate under the regulatory oversight of Sharjah Publishing City Free Zone Authority (SPCFZ), in accordance
              with applicable UAE laws and UAE Federal Decree-Law No. 20 of 2018 on Anti-Money Laundering and Combating
              the Financing of Terrorism. Advisory services are provided on a strictly advisory basis; regulated services are
              delivered exclusively through licensed third-party partners.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
