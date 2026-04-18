import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import "./nav.css";

const ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/pricing" },
  { label: "Downloads", to: "/downloads" },
  { label: "Visa Services", to: "/visa" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <button className="nav-brand" onClick={() => { navigate("/"); setOpen(false); }} aria-label="Go to home">
          <Logo size={40} />
          <span className="nav-brand-text">
            <span className="nav-brand-1">SHAHMCO GLOBAL</span>
            <span className="nav-brand-2">FZC LLC · Sharjah Publishing City Free Zone</span>
            <span className="nav-brand-3">Corporate Advisory & Software Solutions</span>
          </span>
        </button>

        <div className="nav-links">
          {ITEMS.map(it => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link--active" : ""}`}
            >
              {it.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn btn-ghost nav-cta">Get Started</NavLink>
        </div>

        <button className="nav-burger" onClick={() => setOpen(o => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={`nav-drawer ${open ? "nav-drawer--open" : ""}`} aria-hidden={!open}>
        <div className="nav-drawer-inner glass-hi">
          {ITEMS.map(it => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-drawer-link ${isActive ? "nav-drawer-link--active" : ""}`}
            >
              {it.label}
            </NavLink>
          ))}
          <NavLink to="/contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 16 }}>
            Get Started
          </NavLink>
        </div>
      </div>
    </>
  );
}
