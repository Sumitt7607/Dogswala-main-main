import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import dogswalaLogo from "@/assets/dogswala-logo.jpg";
import { CONTACT_INFO, getCallHref, getWhatsAppHref } from "@/lib/breeds";

const navLinks = [
  { label: "Breeds", hash: "puppies" },
  { label: "How It Works", hash: "how-it-works" },
  { label: "Choose With Care", hash: "choosing" },
  { label: "Health Promise", hash: "health-promise" },
  { label: "Delhi NCR", hash: "delhi-ncr" },
  { label: "Reviews", hash: "reviews" },
  { label: "FAQ", hash: "faq" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHashClick = (hash: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <div className="site-header-bar">
        <Link className="brand-mark" to="/" hash="top" aria-label="Dogswala home">
          <img
            src={dogswalaLogo}
            alt="Dogswala — Paw-sitive Care for Your Furry Friend"
            className="brand-logo-img"
            width={180}
            height={96}
          />
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              onClick={() => handleHashClick(item.hash)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="nav-phone" href={getCallHref()}>
            <Phone aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <Button asChild className="header-cta">
            <Link to="/" hash="puppies" onClick={() => handleHashClick("puppies")}>
              Find your puppy <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          <div className="mobile-nav-links">
            {navLinks.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => handleHashClick(item.hash)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mobile-nav-ctas">
            <a className="breed-action-call" href={getCallHref()}>
              <Phone aria-hidden="true" />
              <span>Call {CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              className="breed-action-whatsapp"
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
