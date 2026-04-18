import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Plus, Earth, Landmark, Zap, Users, ShieldCheck, CheckCircle2, ClipboardList,
  RefreshCw, Search, Globe, MessageSquare, ArrowRight, Pin,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";
import { staggerParent, fadeUp, viewportOnce } from "../lib/motion";
import "./visa.css";

const DESTINATIONS = [
  { code: "SA", name: "Saudi Arabia",        tag: "E-Visa Available" },
  { code: "AE", name: "United Arab Emirates", tag: "Visa on Arrival" },
  { code: "GB", name: "United Kingdom",      tag: "Standard Visitor" },
  { code: "US", name: "United States",       tag: "B1/B2 Tourist" },
  { code: "CA", name: "Canada",              tag: "Visitor / Express Entry" },
  { code: "EU", name: "Schengen Europe",     tag: "27 Countries" },
  { code: "JP", name: "Japan",               tag: "Short-Stay Visa" },
  { code: "IE", name: "Ireland",             tag: "Short & Long Stay" },
  { code: "TR", name: "Turkey",              tag: "e-Visa" },
  { code: "ID", name: "Indonesia",           tag: "Visa on Arrival" },
  { code: "GE", name: "Georgia",             tag: "Visa-Free 365 Days" },
  { code: "CN", name: "China",               tag: "L / M / Transit" },
];

const REGIONS = [
  { title: "Asia & Far East",       countries: "Japan · China · Indonesia · Thailand · Malaysia · Singapore" },
  { title: "Europe",                countries: "Schengen Area · United Kingdom · Ireland · Germany · France · Italy" },
  { title: "Middle East & GCC",     countries: "Saudi Arabia · UAE · Qatar · Oman · Kuwait · Bahrain" },
  { title: "Africa",                countries: "Kenya · South Africa · Tanzania · Ethiopia · Morocco · Egypt" },
  { title: "Americas",              countries: "United States · Canada · Brazil · Argentina · Mexico · Colombia" },
  { title: "Australia & Oceania",   countries: "Australia · New Zealand · Fiji" },
];

type VisaType = { cat: string; req: string; duration: string; processing: string };
type Country = { code: string; name: string; types: VisaType[]; note: string };

const COUNTRIES: Country[] = [
  {
    code: "JP", name: "Japan",
    types: [
      { cat: "Tourist (Short-Stay)", req: "Valid passport · Return ticket · Bank statements (3 months) · Hotel bookings · Itinerary · No-objection letter if employed", duration: "Up to 90 days", processing: "5–10 business days" },
      { cat: "Business", req: "Invitation letter from Japanese company · Company registration docs · Employment letter", duration: "Up to 90 days", processing: "5–10 business days" },
      { cat: "Student / Cultural", req: "Admission letter from Japanese institution · Financial evidence · CoE (Certificate of Eligibility)", duration: "Duration of course", processing: "3–4 weeks" },
    ],
    note: "Japan visa is applied through the Japanese Embassy or consulate in your country of residence. No direct online application exists for tourist visas.",
  },
  {
    code: "EU", name: "Schengen (Europe)",
    types: [
      { cat: "Tourist / Visit (Type C)", req: "Valid passport (min. 3 months beyond stay) · Travel insurance (€30,000 min. cover) · Return ticket · Hotel bookings · Bank statements · Employment proof", duration: "Up to 90 days in any 180-day period", processing: "15 calendar days (can extend to 45)" },
      { cat: "Business", req: "Invitation from EU company · Business registration · Employment letter · Insurance", duration: "Up to 90 days", processing: "15–30 days" },
      { cat: "Long-Stay (Type D)", req: "Purpose-specific — study, work, or family reunification. Issued by individual country consulate.", duration: "Over 90 days", processing: "Varies by country" },
    ],
    note: "Schengen covers 27 European countries. Apply at the embassy of your primary destination or longest stay. UAE residents apply locally.",
  },
  {
    code: "TR", name: "Turkey",
    types: [
      { cat: "e-Visa (Tourist / Business)", req: "Valid passport · Credit/debit card for payment · Email address · Return ticket recommendation", duration: "30–90 days", processing: "Instant to 24 hours online" },
      { cat: "Long-Stay / Residence", req: "Applied through Turkish consulate · Purpose documentation · Financial proof", duration: "Over 90 days", processing: "2–4 weeks" },
    ],
    note: "Most nationalities can obtain an e-Visa for Turkey online at evisa.gov.tr. UAE residents with a UAE residence visa may qualify for visa-on-arrival.",
  },
  {
    code: "US", name: "United States",
    types: [
      { cat: "B-1/B-2 Tourist / Business", req: "DS-160 form · Interview at US Embassy · Passport · Financial evidence · Ties to home country", duration: "Up to 6 months per entry (I-94 determines)", processing: "Varies — weeks to months" },
      { cat: "F-1 Student", req: "SEVIS payment · I-20 from US institution · DS-160 · Financial evidence · Academic transcripts", duration: "Duration of study + 60 days", processing: "4–8 weeks" },
      { cat: "H-1B Work", req: "Employer sponsorship · Labor Condition Application · Specialty occupation · Lottery-based", duration: "3 years (extendable to 6)", processing: "3–6 months" },
    ],
    note: "US visa interviews are mandatory for most applicants. Our consultation helps you prepare documentation and understand the interview process.",
  },
  {
    code: "GB", name: "United Kingdom",
    types: [
      { cat: "Standard Visitor", req: "Online application · Passport · Bank statements (6 months) · Employment proof · Accommodation · Return ticket", duration: "Up to 6 months", processing: "3 weeks standard · 5 days priority" },
      { cat: "Student Visa", req: "Confirmation of Acceptance for Studies (CAS) · Financial evidence (28 days in account) · English language", duration: "Course duration + 4 months", processing: "3 weeks" },
      { cat: "Skilled Worker", req: "Job offer from UK employer with sponsor licence · Salary threshold · English language · Points-based system", duration: "Up to 5 years", processing: "3 weeks" },
    ],
    note: "UK visa is separate from Schengen. Applied online at gov.uk. Biometrics required at a VAC (Visa Application Centre).",
  },
  {
    code: "CA", name: "Canada",
    types: [
      { cat: "Visitor Visa (TRV)", req: "Valid passport · Online application · Financial evidence · Return ticket · Ties to home country · Biometrics", duration: "Up to 6 months per entry", processing: "4–8 weeks" },
      { cat: "Student Permit", req: "Acceptance letter from DLI · Financial evidence · Language proof · Biometrics", duration: "Duration of study", processing: "8–12 weeks" },
      { cat: "Express Entry (PR pathway)", req: "Points-based (CRS score) · Work experience · Education · Language (IELTS/CELPIP)", duration: "Permanent Residence", processing: "6 months" },
    ],
    note: "Canadian immigration is managed by IRCC. Most applications are now online via the IRCC portal.",
  },
  {
    code: "AU", name: "Australia",
    types: [
      { cat: "Tourist (subclass 600)", req: "ImmiAccount application · Passport · Financial evidence · Health insurance · Return ticket", duration: "3–12 months (requested)", processing: "3–8 weeks" },
      { cat: "Student (subclass 500)", req: "CoE from registered provider · Financial evidence (AUD 21,041/year) · English language · Health exam", duration: "Duration of course", processing: "4–6 weeks" },
      { cat: "Skilled Independent (subclass 189)", req: "Points-tested · Skills assessment · EOI via SkillSelect · Invitation required", duration: "Permanent Residence", processing: "12–24 months" },
    ],
    note: "All Australian visa applications are submitted online through the Department of Home Affairs ImmiAccount portal.",
  },
  {
    code: "CN", name: "China",
    types: [
      { cat: "Tourist (L Visa)", req: "Application form · Passport · Photo · Hotel bookings · Return ticket · Itinerary · Bank statements", duration: "30–90 days", processing: "4–7 business days" },
      { cat: "Business (M Visa)", req: "Invitation letter from Chinese company · Business registration · Employment letter", duration: "30–90 days", processing: "4–7 business days" },
      { cat: "Student (X Visa)", req: "Admission letter · JW201/202 form · Physical examination · Financial proof", duration: "Duration of study", processing: "2–4 weeks" },
    ],
    note: "China has introduced 144-hour visa-free transit in many cities. Apply through the Chinese Embassy or an authorised visa centre.",
  },
];

type Investment = {
  region: string; country: string; program: string; invest: string;
  investLabel: string; tier: "gold" | "premium" | "silver";
  pills: string[]; features: string[]; note: string;
};

const INVESTMENTS: Investment[] = [
  { region: "United Arab Emirates", country: "UAE Golden Visa", program: "10-Year Residency by Investment", invest: "AED 2,000,000", investLabel: "Min. (real estate / public funds / talent route)", tier: "gold", pills: ["Real Estate","Business Investment","Talent / Profession","Startup Founders"], features: ["10-year renewable residency","No national sponsor required","Sponsor family members","100% business ownership","No minimum stay required","Processing: 1–8 weeks"], note: "UAE Golden Visa does not lead to citizenship. Tax-free residency in one of the world's fastest-growing economies." },
  { region: "Saudi Arabia", country: "Saudi Premium Residency", program: "Permanent & Temporary Residency", invest: "SAR 800,000", investLabel: "One-time fee (~USD 213,000) for permanent residency", tier: "gold", pills: ["Permanent Residency","Temporary (Annual)","Investor Route","Talent Route"], features: ["Live, work, invest freely in KSA","Own property in Saudi Arabia","Sponsor family members","No employer dependency","Annual renewal also available"], note: "Saudi Premium Residency (Iqama Mumayaz) launched to attract global talent and investors to the Kingdom." },
  { region: "Europe — Portugal", country: "Portugal Golden Visa", program: "Residency → EU Citizenship Pathway", invest: "€500,000", investLabel: "Investment funds / research / cultural contribution", tier: "premium", pills: ["Investment Funds","Research Donation","EU Citizenship Path","Schengen Access"], features: ["EU Residency — 27 EU states","Citizenship after 5 years","Schengen visa-free access","Only 7 days/year physical presence","Spouse and dependents included"], note: "Real estate route closed since 2023. Investment funds, research donations and cultural contributions are the qualifying routes." },
  { region: "Europe — Greece", country: "Greece Golden Visa", program: "Residency by Investment", invest: "€250,000", investLabel: "Min. real estate investment (higher in Athens / Thessaloniki)", tier: "silver", pills: ["Real Estate","Government Bonds","Most Accessible EU Program"], features: ["EU Schengen residency","Citizenship path after 7 years","No minimum stay required","Family included (spouse + children)","Visa-free 186+ countries"], note: "Greece remains one of the most accessible EU Golden Visa programs by investment amount." },
  { region: "Caribbean", country: "Grenada Citizenship", program: "Citizenship by Investment", invest: "USD 235,000", investLabel: "National Transformation Fund donation", tier: "silver", pills: ["No Residency Required","Full Family Included","US E-2 Treaty","140+ Visa-Free Countries"], features: ["Second passport in 4–6 months","Visa-free UK, Schengen, China, Russia","US E-2 investor visa eligibility","No income or wealth tax","Lifetime citizenship — heritable"], note: "Grenada is the only Caribbean CBI country with a US E-2 Treaty, enabling US business visa eligibility." },
  { region: "Caribbean", country: "St. Kitts & Nevis", program: "World's Oldest CBI Program — Est. 1984", invest: "USD 250,000", investLabel: "Sustainable Island State Contribution (SISC)", tier: "silver", pills: ["Oldest CBI Program","45-Day Accelerated Option","140+ Visa-Free Countries","Tax-Free Nation"], features: ["Passport in 45–60 days (Accelerated)","Visa-free UK, Schengen, Singapore","No personal income or wealth tax","No inheritance tax","Family members included"], note: "The world's first CBI program (1984). Accelerated Application Service (45 days) available for premium applicants." },
  { region: "Türkiye", country: "Turkey Citizenship", program: "Citizenship by Investment", invest: "USD 400,000", investLabel: "Minimum real estate purchase (held 3 years)", tier: "silver", pills: ["Real Estate Route","Bank Deposit","Dual Citizenship Allowed"], features: ["Passport in 3–6 months","Visa-free / on-arrival 110+ countries","Dual citizenship permitted","No minimum stay required","Family included"], note: "Turkey's real estate CBI requires property held minimum 3 years. Strategic geopolitical positioning." },
  { region: "Americas — Canada", country: "Canada Permanent Residency", program: "Express Entry — Points-Based PR", invest: "No minimum", investLabel: "Points-based (CRS score) — skills / income based", tier: "silver", pills: ["Express Entry","Provincial Nominee","Skilled Worker"], features: ["PR approved within 6 months (Express Entry)","Citizenship after 3 years","Top-ranked global passport","Public healthcare and education","Family dependents included"], note: "Canada PR is points-based. Consultation covers CRS score assessment, Express Entry optimization, and Provincial Nominee pathways." },
  { region: "Americas — Argentina", country: "Argentina Residency", program: "Residency by Financial Means", invest: "No minimum", investLabel: "Income / financial solvency proof required", tier: "silver", pills: ["Low Cost Entry","Remote Worker Friendly","Citizenship in 2 Years"], features: ["Temporary residency in 3–6 months","Permanent residency after 2 years","Citizenship eligible after 2 years PR","Argentine passport: 170+ countries","Strategic South America hub"], note: "Argentina offers one of the world's most accessible residency pathways — ideal for remote workers and passive income." },
  { region: "Americas — Brazil", country: "Brazil Residency", program: "Investment or Income-Based Residency", invest: "BRL 500,000", investLabel: "~USD 95,000 (investor route in Brazilian company)", tier: "silver", pills: ["Investment Route","Income-Based","Mercosur Access"], features: ["PR after 4 years","Citizenship: 4 years (1 year if married to Brazilian)","Mercosur free movement","Visa-free 160+ countries"], note: "Brazil offers multiple pathways. Investor route requires investment in a Brazilian company or real estate." },
  { region: "United Kingdom", country: "UK Innovator Founder", program: "Business / Talent Immigration", invest: "No minimum", investLabel: "Endorsed innovative business idea required", tier: "premium", pills: ["Innovator Founder Visa","Global Talent Visa","Settlement in 3 Years"], features: ["Settlement (ILR) after 3 years","UK citizenship after 5 years","One of the world's strongest passports","Commonwealth and CANZUK benefits","Family dependents included"], note: "UK Investor Visa (Tier 1) closed February 2022. Current routes: Innovator Founder and Global Talent visas." },
];

const WHY = [
  { Icon: CheckCircle2, title: "Professional & Compliant",   desc: "All consultation is structured around official government requirements and publicly available immigration guidelines." },
  { Icon: ClipboardList, title: "Accurate Documentation",    desc: "We guide document preparation to maximise accuracy and completeness before you submit to authorities." },
  { Icon: RefreshCw,     title: "Up-to-Date Requirements",   desc: "We actively monitor changes in visa policies, processing times, and documentation requirements across all destinations." },
  { Icon: Search,        title: "Transparent Process",       desc: "We clearly communicate what we can and cannot do. No misleading claims. No guarantees of outcomes." },
  { Icon: Globe,         title: "Complex Applications",      desc: "We support both straightforward applications and complex cases requiring multi-step document preparation." },
  { Icon: MessageSquare, title: "24/7 WhatsApp Support",     desc: "Direct advisory team access for urgent queries, document reviews, and application status guidance." },
];

export function VisaServices() {
  const [activeCountry, setActiveCountry] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Visa & Immigration Services"
        title="Expert Visa Consultation "
        em="& Application Support"
        subtitle="Navigate your visa process with clarity and confidence. Professional guidance for tourist, business, residence, and investment visas — ensuring your application is accurate, complete, and aligned with current requirements."
      />

      <div className="container">
        <Reveal>
          <div className="visa-stats">
            {[["14+", "Destinations"], ["30+", "Visa Categories"], ["24/7", "WhatsApp Support"], ["USD 20", "Starting From"]].map(([n, l]) => (
              <div className="visa-stat" key={l}>
                <div className="visa-stat-num">{n}</div>
                <div className="visa-stat-lbl">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <section className="sec" id="destinations">
        <div className="container">
          <Reveal><div className="eyebrow">Most Requested</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Popular <em>Destinations</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">Select your destination to view visa types, requirements, processing times, and application guidance.</p>
          </Reveal>

          <motion.div
            className="dest-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {DESTINATIONS.map(d => (
              <motion.div key={d.name} variants={fadeUp}>
                <GlassCard padding="md" className="dest-card" interactive>
                  <span className="dest-code mono">{d.code}</span>
                  <div className="dest-name">{d.name}</div>
                  <div className="dest-tag">{d.tag}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec" id="visa-detail">
        <div className="container">
          <Reveal><div className="eyebrow">Country-by-Country</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Visa <em>Requirements Guide</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">Detailed visa types, requirements, and processing times — updated for 2025/2026.</p>
          </Reveal>

          <div className="consult-fees">
            {[
              { label: "Individual Consultation", price: "USD 20", desc: "General guidance session · 30 minutes · Document checklist provided" },
              { label: "Initial Full Consultation", price: "USD 50", desc: "Comprehensive advisory session · 60 minutes · Document review included" },
            ].map(f => (
              <GlassCard key={f.label} padding="md" className="fee-card">
                <div className="fee-label">{f.label}</div>
                <div className="fee-price">{f.price}</div>
                <div className="fee-desc">{f.desc}</div>
              </GlassCard>
            ))}
          </div>

          <div className="country-accordion">
            {COUNTRIES.map(c => {
              const open = activeCountry === c.code;
              return (
                <div key={c.code} className={`accord-item ${open ? "accord-item--open" : ""}`}>
                  <button
                    className="accord-head"
                    onClick={() => setActiveCountry(open ? null : c.code)}
                    aria-expanded={open}
                  >
                    <span className="accord-code mono">{c.code}</span>
                    <span className="accord-name">{c.name}</span>
                    <span className="accord-count">{c.types.length} visa {c.types.length === 1 ? "type" : "types"}</span>
                    <Plus size={18} className="accord-ico" />
                  </button>
                  {open && (
                    <div className="accord-body">
                      {c.types.map(t => (
                        <div key={t.cat} className="visa-type">
                          <div className="visa-type-cat">{t.cat}</div>
                          <div className="visa-type-meta">
                            <div><div className="lbl">DURATION</div><div className="val">{t.duration}</div></div>
                            <div><div className="lbl">PROCESSING</div><div className="val">{t.processing}</div></div>
                          </div>
                          <div className="lbl">KEY REQUIREMENTS</div>
                          <p className="visa-type-req">{t.req}</p>
                        </div>
                      ))}
                      <div className="visa-note">
                        <Pin size={13} /> {c.note}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">Global Coverage</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Explore <em>More Destinations</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>

          <motion.div
            className="region-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {REGIONS.map(r => (
              <motion.div key={r.title} variants={fadeUp}>
                <GlassCard padding="md" className="region-card">
                  <h4 className="region-title"><Earth size={16} /> {r.title}</h4>
                  <p className="region-countries">{r.countries}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec" id="investment">
        <div className="container">
          <Reveal><div className="eyebrow">Premium Advisory</div></Reveal>
          <Reveal delay={60}>
            <h2 className="h-section">
              Golden Visa, Permanent Residency <em>&amp; Citizenship by Investment</em>
            </h2>
          </Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>
          <Reveal delay={140}>
            <p className="sub">
              Explore pathways to long-term residency, second citizenship, and global mobility through government-approved investment programs across 11+ jurisdictions — based on verified public data.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="inv-chips">
              {[
                { Icon: Landmark,     label: "Government Regulated" },
                { Icon: Earth,        label: "11+ Jurisdictions" },
                { Icon: Users,        label: "Family Inclusion" },
                { Icon: Zap,          label: "Fast-Track Options" },
              ].map(({ Icon, label }) => (
                <span className="chip" key={label}><Icon size={12} />{label}</span>
              ))}
            </div>
          </Reveal>

          <motion.div
            className="inv-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {INVESTMENTS.map(inv => (
              <motion.div key={inv.country} variants={fadeUp}>
                <GlassCard padding="lg" className={`inv-card inv-card--${inv.tier}`}>
                  <div className="inv-region">{inv.region}</div>
                  <h3 className="inv-country">{inv.country}</h3>
                  <div className="inv-program">{inv.program}</div>
                  <div className="inv-invest">{inv.invest}</div>
                  <div className="inv-invest-label">{inv.investLabel}</div>
                  <div className="inv-pills">
                    {inv.pills.map(p => <span className="inv-pill" key={p}>{p}</span>)}
                  </div>
                  <ul className="inv-features">
                    {inv.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="inv-note">{inv.note}</div>
                  <Link to="/contact" className="btn btn-primary inv-cta">Request Consultation</Link>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={100}>
            <div className="inv-disclaimer">
              <p>
                <strong>Investment migration advisory only.</strong> All decisions are made solely by the respective government authorities. Investment thresholds are subject to change. All figures are based on publicly available government information as of 2025. No guarantee of approval is provided. Clients should seek independent legal counsel before any investment decision.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal><div className="eyebrow">Why Choose Us</div></Reveal>
          <Reveal delay={60}><h2 className="h-section">Why <em>Shahmco Global</em></h2></Reveal>
          <Reveal delay={100}><div className="divider" /></Reveal>

          <motion.div
            className="why-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {WHY.map(({ Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp}>
                <GlassCard padding="md" className="why-card">
                  <div className="why-ico"><Icon size={18} /></div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={120}>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 40 }}>
              <Link to="/contact" className="btn btn-primary">Start Your Application <ArrowRight size={14} /></Link>
              <Link to="/downloads" className="btn btn-ghost">Download Guides</Link>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="visa-disclaimer">
              <p>
                <ShieldCheck size={14} /> <strong>Important:</strong> Shahmco Global FZC LLC does not act as an immigration authority, embassy, or visa issuer. All visa decisions are made solely by the respective government authorities. No guarantee of approval is provided. Our services are limited to consultation, document preparation guidance, and advisory support. Applicants remain fully responsible for the accuracy of their applications and compliance with immigration requirements.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
