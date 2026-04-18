import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";
import "./legal.css";

const SECTIONS: Array<{ h: string; blocks: Array<{ p?: string; ul?: string[] }> }> = [
  {
    h: "1. About These Terms",
    blocks: [
      { p: `These Terms of Service ("Terms") govern your access to and use of the website www.shahmco.com and any services offered by Shahmco Global FZC LLC ("Shahmco Global", "we", "us", or "our"), a Free Zone Company registered in the Sharjah Publishing City Free Zone (SPCFZ), Sharjah, United Arab Emirates, under License No. 4423928.01.` },
      { p: "By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree, please do not use our website or services." },
    ],
  },
  {
    h: "2. Nature of Our Services",
    blocks: [
      { p: "Shahmco Global operates as a commercial brokerage and advisory firm. Our licensed activities include:" },
      { ul: [
        "Commission agency and commercial brokerage services (4610.01 / 4610.11)",
        "E-commerce facilitation via social media platforms (4791.07)",
        "Software and web development (6201.01)",
        "Travel and tourism coordination (7911.02)",
        "Commercial advisory and documentation support services",
      ]},
      { p: "We do not hold, transfer, or process client funds for third-party transactions. All regulated services — including company formation, banking, and PRO services — are delivered through licensed third-party partners. We act as a coordination and liaison support provider, not as a principal or financial intermediary. For commercial advisory and documentation services, Shahmco Global FZC LLC does not provide legal representation, legal advice, or act as a regulated financial broker or intermediary. We do not act as an escrow agent or process payments on behalf of other entities." },
    ],
  },
  {
    h: "3. Eligibility & Use",
    blocks: [
      { p: "Our services are intended for businesses, entrepreneurs, and professional individuals. By using our website, you confirm that:" },
      { ul: [
        "You are at least 18 years of age",
        "You have the authority to enter into a business relationship if acting on behalf of a company",
        "The information you provide to us is accurate, complete, and current",
        "You will not use our services for any unlawful purpose",
      ]},
    ],
  },
  {
    h: "4. Payment Terms",
    blocks: [
      { p: "Payments for services provided directly by Shahmco Global — including website development, digital marketing, advisory, and documentation support fees — may be processed through approved payment gateways or via bank transfer, as agreed in writing prior to engagement." },
      { ul: [
        "Company formation, PRO, and partner-facilitated services are invoiced and settled directly with the relevant licensed provider — not through Shahmco Global",
        "International business coordination engagements are settled through bank transfer between the contracting parties — as outlined in the applicable service agreement",
        "All fees are quoted and agreed in writing before any payment is requested",
        "Shahmco Global FZC LLC does not hold client funds in escrow or on account for third-party transactions",
      ]},
    ],
  },
  {
    h: "5. Intellectual Property",
    blocks: [{ p: "All content on www.shahmco.com — including the SHAHMCO logo, phoenix mark, text, graphics, and design — is the property of Shahmco Global FZC LLC and protected under applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without prior written consent." }],
  },
  {
    h: "6. Disclaimer of Warranties",
    blocks: [{ p: `Our website and services are provided "as is" without warranties of any kind, express or implied. We do not warrant that the website will be uninterrupted, error-free, or that information presented is complete or current. We are not liable for decisions made by clients based on information obtained from our website.` }],
  },
  {
    h: "7. Limitation of Liability",
    blocks: [{ p: "To the fullest extent permitted by UAE law, Shahmco Global FZC LLC shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of our services or website. Our total liability in any matter shall not exceed the fees paid by you for the specific service giving rise to the claim." }],
  },
  {
    h: "8. Third-Party Services & Partners",
    blocks: [{ p: "Where we coordinate services through licensed third-party providers, those providers operate under their own terms and conditions, licenses, and regulatory obligations. Shahmco Global acts solely as a coordination and liaison support provider and is not responsible for the acts or omissions of third-party providers." }],
  },
  {
    h: "9. Governing Law",
    blocks: [{ p: "These Terms are governed by the laws of the United Arab Emirates and, where applicable, the regulations of the Sharjah Publishing City Free Zone Authority (SPCFZ). Any disputes arising from these Terms shall be subject to the jurisdiction of the competent courts of Sharjah, UAE." }],
  },
  {
    h: "10. Changes to These Terms",
    blocks: [{ p: "We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated effective date. Continued use of our website or services after changes constitutes acceptance of the updated Terms." }],
  },
];

export function Terms() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Terms of " em="Service" />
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
              <strong>Contact regarding these Terms:</strong> For any questions or concerns about these Terms of Service,
              please visit our <Link to="/contact">Contact page</Link>. Registered office: Business Centre, Sharjah Publishing City Free Zone, Sharjah, UAE.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
