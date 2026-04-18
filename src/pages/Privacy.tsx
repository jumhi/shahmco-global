import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";
import "./legal.css";

const SECTIONS: Array<{ h: string; blocks: Array<{ p?: string; ul?: string[] }> }> = [
  {
    h: "1. Introduction",
    blocks: [
      { p: `Shahmco Global FZC LLC ("we", "us", "our") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, store, and protect information when you visit www.shahmco.com or engage with our services.` },
      { p: "We comply with applicable UAE Federal data protection principles and the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL)." },
    ],
  },
  {
    h: "2. Information We Collect",
    blocks: [
      { p: "We collect information you provide directly, including:" },
      { ul: [
        "Contact information: name, email address, phone number, company name",
        "Enquiry details: service interests, project requirements, and messages submitted via our contact form",
        "Business information: company registration details, jurisdiction, and relevant business context (when provided voluntarily)",
      ]},
      { p: "We also collect limited technical data automatically, including IP address, browser type, and pages visited — solely for website analytics and security purposes." },
      { p: "We do not collect payment card data directly. All payment processing is handled by PCI-DSS compliant third-party payment gateways." },
    ],
  },
  {
    h: "3. How We Use Your Information",
    blocks: [
      { p: "Your information is used exclusively for:" },
      { ul: [
        "Responding to your enquiries and providing requested services",
        "Coordinating with licensed third-party partners on your behalf (only with your knowledge and consent)",
        "Sending service-related communications (not marketing without consent)",
        "Fulfilling our legal and regulatory obligations under UAE law, including AML/KYC requirements where applicable",
        "Improving our website and service quality",
      ]},
    ],
  },
  {
    h: "4. AML / KYC Data Handling",
    blocks: [
      { p: "As a SPCFZ-licensed commercial brokerage, we may be required to collect and verify identity information from clients in accordance with UAE Federal Decree-Law No. 20 of 2018 on Anti-Money Laundering and Combating the Financing of Terrorism. Such information is:" },
      { ul: [
        "Collected only when legally required for a specific transaction or service",
        "Stored securely with restricted access",
        "Not shared except with competent UAE authorities when legally mandated",
        "Retained for the period required by applicable UAE regulations",
      ]},
    ],
  },
  {
    h: "5. Information Sharing",
    blocks: [
      { p: "We do not sell, rent, or trade your personal information. We may share information only in the following limited circumstances:" },
      { ul: [
        "Licensed third-party providers: When coordinating services on your behalf (e.g., company formation agents, travel partners) — shared only with your consent and as necessary to deliver the service",
        "Legal obligations: When required by UAE law, court order, or regulatory authority",
        "Business transfers: In the event of a merger, acquisition, or sale of business assets, subject to appropriate confidentiality obligations",
      ]},
    ],
  },
  {
    h: "6. Data Security",
    blocks: [
      { p: "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Our website uses HTTPS encryption for all data transmission." },
      { p: "However, no method of transmission over the internet is completely secure. We encourage you to contact us using secure channels and to avoid sharing sensitive financial information via email." },
    ],
  },
  {
    h: "7. Data Retention",
    blocks: [{ p: "We retain personal data for as long as necessary to fulfill the purposes outlined in this policy, or as required by UAE law. Enquiry data is retained for a minimum of 3 years. AML/KYC records are retained for a minimum of 5 years as required by UAE regulations." }],
  },
  {
    h: "8. Your Rights",
    blocks: [
      { p: "Subject to applicable UAE law, you have the right to:" },
      { ul: [
        "Request access to the personal data we hold about you",
        "Request correction of inaccurate data",
        "Request deletion of your data (subject to legal retention obligations)",
        "Withdraw consent for marketing communications at any time",
        "Lodge a complaint with the relevant UAE data protection authority",
      ]},
      { p: "To exercise any of these rights, please contact us through our Contact page." },
    ],
  },
  {
    h: "9. Cookies",
    blocks: [{ p: "Our website may use essential cookies for functionality and analytics cookies to understand usage patterns. Analytics data is aggregated and anonymized. You may configure your browser to reject cookies; however, some website functionality may be affected." }],
  },
  {
    h: "10. Updates to This Policy",
    blocks: [{ p: "We may update this Privacy Policy periodically. The effective date at the top of this page reflects the most recent revision. Continued use of our website after changes constitutes acceptance of the updated policy." }],
  },
];

export function Privacy() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy " em="Policy" />
      <div className="container legal-wrap">
        <Reveal>
          <div className="legal-meta mono">
            Effective Date: 03 September 2025 · Last Updated: September 2025 · License No. 4423928.01 — SPCFZ, UAE
          </div>
        </Reveal>

        {SECTIONS.map((s, i) => (
          <Reveal key={s.h} delay={i * 30}>
            <GlassCard padding="lg" className="legal-sec">
              <h2>{s.h}</h2>
              {s.blocks.map((b, j) =>
                b.p ? <p key={j}>{b.p}</p> :
                b.ul ? <ul key={j}>{b.ul.map(item => <li key={item}>{item}</li>)}</ul> : null
              )}
            </GlassCard>
          </Reveal>
        ))}

        <Reveal>
          <div className="legal-note">
            <p>
              <strong>Privacy enquiries:</strong> For any questions regarding this Privacy Policy or your personal data,
              please visit our <Link to="/contact">Contact page</Link>. Registered office: Business Centre, Sharjah Publishing City Free Zone (SPCFZ), Sharjah, UAE. License No. 4423928.01.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
