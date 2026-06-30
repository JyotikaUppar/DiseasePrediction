import { Link } from "react-router-dom";
import footerLogo from "../img/footerimg.svg";

const footerLinks = [
  { label: "Disease Predictor", to: "/disease-predictor" },
  { label: "Doctors", to: "/doctors" },
  { label: "Medicines", to: "/medicines" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mw-footer">
      <div className="mw-container mw-footer__grid">
        <Link to="/" className="mw-footer__brand" aria-label="MediWare home">
          <img src={footerLogo} alt="" />
          <div>
            <strong>MediWare</strong>
            <span>Healthcare intelligence for everyday care.</span>
          </div>
        </Link>

        <nav className="mw-footer__links" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mw-container mw-footer__bottom">
        <span>Copyright 2026 MediWare. All rights reserved.</span>
        <span>Decision support only. Always consult a qualified clinician.</span>
      </div>
    </footer>
  );
}
