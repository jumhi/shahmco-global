import { motion } from "framer-motion";
import {
  Monitor, Building2, Network, Plane, FileText, Plane as PlaneIcon, Check,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import { PageHeader } from "../components/PageHeader";
import { staggerParent, fadeLeft, fadeRight, viewportOnce } from "../lib/motion";
import "./services.css";

type Sec = {
  eye: string;
  Icon: typeof Monitor;
  title: string;
  desc: string;
  items: string[];
  note?: string;
  extended?: boolean;
};

const SECTIONS: Sec[] = [
  {
    eye: "Section 01", Icon: Monitor, title: "Digital Solutions",
    desc: "We design and implement digital systems to help businesses operate efficiently and scale with confidence.",
    items: [
      "Website development",
      "E-commerce setup",
      "CRM and workflow systems",
      "Business email and infrastructure setup",
    ],
  },
  {
    eye: "Section 02", Icon: Building2, title: "Business Support & Advisory",
    desc: "We guide entrepreneurs and companies through business setup and expansion processes across the GCC and international markets.",
    items: [
      "UAE business setup guidance",
      "Market entry strategy",
      "Coordination with licensed service providers",
      "Business structuring assistance",
    ],
    note: "All regulated services are delivered through licensed third-party partners.",
  },
  {
    eye: "Section 03", Icon: Network, title: "International Business Coordination",
    desc: "We assist businesses in connecting with international partners and coordinating cross-border commercial relationships.",
    items: [
      "International market entry support",
      "Business partner introduction services",
      "Cross-border liaison and communication support",
      "Inter-party coordination support",
      "Coordination with regional logistics and supply networks",
    ],
    note: "Shahmco Global acts strictly as a coordination support provider. All commercial transactions are concluded directly between the contracting parties through regulated financial channels. Shahmco Global does not act as a financial intermediary or hold client funds.",
  },
  {
    eye: "Section 04", Icon: Plane, title: "Travel & Partner Services",
    desc: "We connect clients with trusted international travel partners to provide tailored travel solutions.",
    items: [
      "Travel planning and packages",
      "Tourism coordination",
      "Partner-based booking services",
    ],
    note: "All bookings and payments are processed directly through licensed travel partners.",
  },
  {
    eye: "Section 05", Icon: FileText, title: "Commercial Advisory & Documentation Support",
    desc: "Shahmco Global FZC LLC provides commercial advisory and documentation support services to businesses engaged in local and international operations.",
    items: [
      "Commercial agreement drafting support and formatting assistance",
      "NDA and inter-party commercial contract preparation",
      "Business partner profile review using publicly available information",
      "Feasibility assessments and general business advisory",
      "Coordination support to facilitate communication between contracting parties",
    ],
    extended: true,
  },
  {
    eye: "Section 06", Icon: PlaneIcon, title: "Visa Consultation & Application Support",
    desc: "Shahmco Global FZC LLC provides consultation and guidance services to individuals and families seeking to apply for visas to international destinations worldwide.",
    items: [
      "General guidance on visa requirements and application processes",
      "Document preparation support and application review",
      "Advisory to improve accuracy and completeness of submissions",
      "Country-specific visa category guidance",
      "Coordination support where applicable",
    ],
  },
];

export function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Services"
        title="What We "
        em="Deliver"
        subtitle="Structured services — delivered directly or through our verified partner network, with clarity on roles and responsibilities at every step."
      />

      {SECTIONS.map((s, i) => (
        <section key={s.title} className={`svc-row ${i % 2 === 1 ? "svc-row--alt" : ""}`}>
          <div className="container">
            <motion.div
              className="svc-grid"
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.div variants={fadeLeft}>
                <div className="eyebrow">{s.eye}</div>
                <h2 className="h-section svc-title">
                  <span className="svc-title-icon"><s.Icon size={26} /></span>
                  {s.title}
                </h2>
                <div className="divider" />
                <p className="svc-desc">{s.desc}</p>
              </motion.div>

              <motion.div variants={fadeRight}>
                <GlassCard padding="lg">
                  <ul className="list-check">
                    {s.items.map(it => (
                      <li key={it}><Check size={16} strokeWidth={2.4} />{it}</li>
                    ))}
                  </ul>
                  {s.note ? (
                    <div className="svc-note">
                      <strong>Note:</strong> {s.note}
                    </div>
                  ) : null}
                  {s.extended ? (
                    <div className="svc-extended">
                      <div className="svc-note">
                        <strong>Advisory basis only:</strong> All services are provided strictly on an advisory and documentation support basis. Shahmco Global FZC LLC does not provide legal representation, legal advice, or act as a regulated financial intermediary in any transaction. Clients are advised to seek independent legal advice before executing any agreements.
                      </div>
                      <div className="svc-note svc-note--gold">
                        All agreements are entered into <strong>directly between the respective contracting parties.</strong> Shahmco Global FZC LLC invoices clients solely for advisory and support services rendered under defined service agreements, and does not handle third-party funds, act as an escrow agent, or process payments on behalf of other entities.
                      </div>
                    </div>
                  ) : null}
                </GlassCard>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      <section className="sec">
        <div className="container" style={{ textAlign: "center" }}>
          <Reveal>
            <GlassCard padding="lg" style={{ maxWidth: 720, margin: "0 auto" }}>
              <h3 className="h-section" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>
                Ready to <em>start a conversation?</em>
              </h3>
              <p className="sub" style={{ marginTop: 10, marginInline: "auto" }}>
                Share your requirements and we'll identify the best path forward — direct delivery or verified partner coordination.
              </p>
              <div className="hero-actions" style={{ justifyContent: "center", marginTop: 22 }}>
                <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
                <Link to="/visa" className="btn btn-ghost">Visa Services</Link>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
