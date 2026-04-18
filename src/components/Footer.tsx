import { Link } from "react-router-dom";
import { Mail, MapPin, Globe, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import "./footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-grid">
        <div className="site-footer-brand">
          <Logo size={40} />
          <div>
            <div className="site-footer-name">SHAHMCO GLOBAL</div>
            <div className="site-footer-sub">FZC LLC · SPCFZ Licensed</div>
            <div className="mono site-footer-id">License No. 4423928.01</div>
          </div>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/pricing">Products</Link></li>
            <li><Link to="/downloads">Downloads</Link></li>
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Digital Solutions</Link></li>
            <li><Link to="/services">Business Advisory</Link></li>
            <li><Link to="/visa">Visa Consultation</Link></li>
            <li><Link to="/services">Commercial Documentation</Link></li>
          </ul>
        </div>

        <div>
          <h4>Legal</h4>
          <ul>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="site-footer-contact">
          <h4>Registered</h4>
          <p><MapPin size={14} /> Business Centre, Sharjah Publishing City Free Zone, UAE</p>
          <p><Globe size={14} /> www.shahmco.com</p>
          <p><Mail size={14} /> info@shahmco.com</p>
          <p><ShieldCheck size={14} /> AML / KYC Compliant</p>
        </div>
      </div>

      <div className="container site-footer-base">
        <p>&copy; {new Date().getFullYear()} Shahmco Global FZC LLC. All rights reserved.</p>
        <p className="site-footer-disclaimer">
          Shahmco Global FZC LLC is a Free Zone Company licensed in SPCFZ (License No. 4423928.01). Regulated services are delivered through licensed third-party partners. No client funds are held by Shahmco Global.
        </p>
      </div>
    </footer>
  );
}
