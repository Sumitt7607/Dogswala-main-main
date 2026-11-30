import { Link } from "@tanstack/react-router";
import { ArrowUp, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import dogswalaLogo from "@/assets/dogswala-logo.jpg";
import { CONTACT_INFO, breeds, getCallHref, getWhatsAppHref } from "@/lib/breeds";

const featuredFooterBreeds = breeds.slice(0, 6);
const ncrAreas = ["New Delhi", "Gurugram", "Noida", "Faridabad", "Ghaziabad"];
const quickLinks = [
  { label: "Explore Breeds", hash: "puppies" },
  { label: "How It Works", hash: "how-it-works" },
  { label: "Choose With Care", hash: "choosing" },
  { label: "Health Promise", hash: "health-promise" },
  { label: "Delhi NCR Guide", hash: "delhi-ncr" },
  { label: "Happy Families", hash: "reviews" },
  { label: "FAQ", hash: "faq" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid footer-grid-expanded">
        <div className="footer-brand-col">
          <Link className="brand-mark footer-brand" to="/" hash="top" aria-label="Dogswala home">
            <img
              src={dogswalaLogo}
              alt="Dogswala — Paw-sitive Care for Your Furry Friend"
              className="brand-logo-img footer-logo-img"
              width={180}
              height={96}
            />
          </Link>
          <p className="footer-tagline">
            Thoughtful puppy discovery across Delhi NCR — helping families find a healthy, well-matched companion.
          </p>
          <div className="footer-ctas">
            <a className="footer-cta-call" href={getCallHref()}>
              <Phone aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              className="footer-cta-whatsapp"
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">Quick Links</p>
          <ul className="footer-links">
            {quickLinks.map((item) => (
              <li key={item.hash}>
                <Link to="/" hash={item.hash}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">Popular Breeds</p>
          <ul className="footer-links">
            {featuredFooterBreeds.map((breed) => (
              <li key={breed.slug}>
                <Link to="/breeds/$slug" params={{ slug: breed.slug }}>
                  {breed.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">Delhi NCR Coverage</p>
          <ul className="footer-areas">
            {ncrAreas.map((area) => (
              <li key={area}>
                <MapPin aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <p className="footer-trust-note">
            <ShieldCheck aria-hidden="true" />
            <span>Always meet in person and verify vaccination records before deciding.</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dogswala · Puppies in Delhi NCR</span>
        <div className="footer-bottom-links">
          <Link to="/">All 19 Breeds</Link>
          <a href="#top" className="back-to-top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
