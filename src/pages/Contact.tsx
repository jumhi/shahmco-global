import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Loader2, Send, MapPin, Mail, Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { PageHeader } from "../components/PageHeader";
import { GlassCard } from "../components/GlassCard";
import { Reveal } from "../components/Reveal";
import { staggerParent, fadeUp, viewportOnce } from "../lib/motion";
import { supabase } from "../lib/supabase";
import "./contact.css";

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormData, string>>;

const SERVICES = [
  "E-Invoicing Platform",
  "Company Formation",
  "Digital Solutions & Website",
  "Visa & Immigration Advisory",
  "Travel & Tourism",
  "Commercial Advisory",
  "Digital Downloads",
  "Other",
];

const RATE_LIMIT_KEY = "shahmco_last_submit";
const RATE_LIMIT_MS  = 30_000;

export function Contact() {
  const [form, setForm]     = useState<FormData>({ name: "", email: "", company: "", service: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent]     = useState(false);
  const honeypot = useRef<HTMLInputElement>(null);

  function set(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Honeypot check
    if (honeypot.current?.value) return;

    // Client-side rate limit
    const last = localStorage.getItem(RATE_LIMIT_KEY);
    if (last && Date.now() - Number(last) < RATE_LIMIT_MS) {
      toast.error("Please wait a moment before submitting again.");
      return;
    }

    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Errors = {};
      result.error.issues.forEach(i => {
        const key = i.path[0] as keyof FormData;
        fieldErrors[key] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.functions.invoke("send-email", {
        body: {
          name:    result.data.name,
          email:   result.data.email,
          company: result.data.company || "",
          service: result.data.service || "",
          message: result.data.message,
        },
      });

      if (error) throw error;

      localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      setForm({ name: "", email: "", company: "", service: "", message: "" });
      setSent(true);
      toast.success("Enquiry received — we'll reply within 1–2 business days.");
    } catch {
      toast.error("Couldn't send — please try again or WhatsApp us.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact "
        em="Shahmco Global"
        subtitle="Reach out for a consultation, request a service, or ask about any of our offerings. Our team responds within 1–2 business days."
      />

      <section className="sec">
        <div className="container">
          <motion.div
            className="contact-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {/* Form */}
            <motion.div variants={fadeUp}>
              <GlassCard padding="lg" className="contact-form-card">
                {sent ? (
                  <div className="contact-success">
                    <div className="contact-success-ico"><CheckCircle2 size={32} /></div>
                    <h3>Enquiry Received</h3>
                    <p>Thank you for reaching out. A member of our team will respond to your enquiry within 1–2 business days.</p>
                    <button className="btn btn-ghost" onClick={() => setSent(false)}>Send Another Enquiry</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Honeypot — hidden from real users */}
                    <input
                      ref={honeypot}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: "absolute", opacity: 0, pointerEvents: "none", height: 0 }}
                      aria-hidden="true"
                    />

                    <div className="form-row">
                      <div className="form-field">
                        <label htmlFor="cf-name">Full Name <span>*</span></label>
                        <input
                          id="cf-name" type="text" autoComplete="name"
                          placeholder="Your full name"
                          value={form.name} onChange={e => set("name", e.target.value)}
                          className={errors.name ? "input-err" : ""}
                        />
                        {errors.name && <span className="field-err">{errors.name}</span>}
                      </div>
                      <div className="form-field">
                        <label htmlFor="cf-email">Email Address <span>*</span></label>
                        <input
                          id="cf-email" type="email" autoComplete="email"
                          placeholder="your@email.com"
                          value={form.email} onChange={e => set("email", e.target.value)}
                          className={errors.email ? "input-err" : ""}
                        />
                        {errors.email && <span className="field-err">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-field">
                        <label htmlFor="cf-company">Company Name</label>
                        <input
                          id="cf-company" type="text" autoComplete="organization"
                          placeholder="Your company (optional)"
                          value={form.company} onChange={e => set("company", e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="cf-service">Service of Interest</label>
                        <select
                          id="cf-service"
                          value={form.service} onChange={e => set("service", e.target.value)}
                        >
                          <option value="">Select a service…</option>
                          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="cf-message">Message <span>*</span></label>
                      <textarea
                        id="cf-message" rows={5}
                        placeholder="Tell us about your enquiry, project, or question…"
                        value={form.message} onChange={e => set("message", e.target.value)}
                        className={errors.message ? "input-err" : ""}
                      />
                      {errors.message && <span className="field-err">{errors.message}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary contact-submit" disabled={loading}>
                      {loading
                        ? <><Loader2 size={16} className="spin" /> Sending…</>
                        : <><Send size={15} /> Send Enquiry</>
                      }
                    </button>

                    <p className="form-note">
                      All payments processed through a CBUAE-licensed gateway. A tax invoice referencing Corporate Tax TRN: 105208778800001 is issued automatically upon payment.
                    </p>
                  </form>
                )}
              </GlassCard>
            </motion.div>

            {/* Info sidebar */}
            <motion.div variants={fadeUp} className="contact-sidebar">
              <GlassCard padding="lg" className="contact-info-card">
                <div className="eyebrow" style={{ marginBottom: 20 }}>Contact Information</div>

                <div className="contact-info-items">
                  <div className="contact-info-item">
                    <div className="contact-info-ico"><MapPin size={16} /></div>
                    <div>
                      <div className="contact-info-label">Registered Office</div>
                      <div className="contact-info-val">Business Centre, Sharjah Publishing City Free Zone (SPCFZ), Sharjah, UAE</div>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="contact-info-ico"><Mail size={16} /></div>
                    <div>
                      <div className="contact-info-label">Email</div>
                      <div className="contact-info-val">
                        <a href="mailto:info@shahmco.com">info@shahmco.com</a>
                      </div>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="contact-info-ico"><Phone size={16} /></div>
                    <div>
                      <div className="contact-info-label">WhatsApp</div>
                      <div className="contact-info-val">
                        <a href="https://wa.me/971567878746" target="_blank" rel="noopener noreferrer">+971 56 787 8746</a>
                      </div>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="contact-info-ico"><MessageSquare size={16} /></div>
                    <div>
                      <div className="contact-info-label">Response Time</div>
                      <div className="contact-info-val">1–2 business days · WhatsApp faster</div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard padding="md" className="contact-license-card">
                <div className="contact-license-row">
                  <span className="contact-license-label mono">LICENSE NO.</span>
                  <span className="contact-license-val mono">4423928.01</span>
                </div>
                <div className="contact-license-row">
                  <span className="contact-license-label mono">JURISDICTION</span>
                  <span className="contact-license-val mono">SPCFZ · UAE</span>
                </div>
                <div className="contact-license-row">
                  <span className="contact-license-label mono">TAX TRN</span>
                  <span className="contact-license-val mono">105208778800001</span>
                </div>
              </GlassCard>

              <GlassCard padding="md" className="contact-wa-card">
                <MessageSquare size={18} className="contact-wa-ico" />
                <div className="contact-wa-text">
                  <div className="contact-wa-title">Prefer WhatsApp?</div>
                  <div className="contact-wa-desc">Chat directly with our advisory team for faster responses.</div>
                </div>
                <a
                  href={`https://wa.me/971567878746?text=${encodeURIComponent("Hello Shahmco Team, I am interested in your services.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost contact-wa-btn"
                >
                  Start Chat
                </a>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
