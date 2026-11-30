import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Heart, MapPin, MessageCircle, Phone, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import heroPhoto from "@/assets/puppy-hero.jpg";
import shihTzuPhoto from "@/assets/puppy-shih-tzu.jpg";
import { breeds, CONTACT_INFO, getCallHref, getWhatsAppHref } from "@/lib/breeds";

const filters = [
  { label: "All breeds", value: "all" },
  { label: "Small-space friendly", value: "small" },
  { label: "Family favourites", value: "family" },
  { label: "Active companions", value: "active" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dogswalla | Puppies in Delhi NCR" },
      {
        name: "description",
        content:
          "Meet your new best friend with Dogswalla. Explore puppy breeds in Delhi NCR and choose a companion with care.",
      },
      { property: "og:title", content: "Dogswalla | Puppies in Delhi NCR" },
      {
        property: "og:description",
        content:
          "Meet your new best friend with Dogswalla. Explore puppy breeds in Delhi NCR and choose a companion with care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");

  const visibleBreeds = breeds.filter((breed) => {
    const matchesFilter = activeFilter === "all" || breed.group === activeFilter;
    const matchesSearch = `${breed.name} ${breed.note}`.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Dogswalla home">
          <span className="brand-icon"><Heart aria-hidden="true" /></span>
          <span>Dogs<span className="brand-amp">walla</span></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#puppies">Meet the breeds</a>
          <a href="#choosing">A thoughtful start</a>
          <a className="nav-phone" href={getCallHref()}>
            <Phone aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
        </nav>
        <Button asChild className="header-cta">
          <a href="#puppies">Find your puppy <ArrowRight aria-hidden="true" /></a>
        </Button>
      </header>

      <section className="hero-section" id="top">
        <img
          className="hero-photo"
          src={heroPhoto}
          alt="A golden retriever puppy enjoying a sunny garden"
          width={1600}
          height={960}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><MapPin aria-hidden="true" /> Puppy discovery · Delhi NCR</div>
          <h1>Puppies in<br /><em>Delhi NCR.</em></h1>
          <p>Meet a companion that fits your home. Explore popular breeds, understand their everyday needs and take your time choosing.</p>
          <div className="hero-actions">
            <Button asChild size="lg" className="hero-button">
              <a href="#puppies">Explore breeds <ArrowRight aria-hidden="true" /></a>
            </Button>
            <a className="quiet-link" href="#choosing"><span className="quiet-link-icon"><ArrowDown aria-hidden="true" /></span>How to choose</a>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-line" />Thoughtful puppy discovery across Delhi NCR</div>
        </div>
      </section>

      <section className="trust-ribbon" aria-label="Choosing a puppy thoughtfully">
        <div><ShieldCheck aria-hidden="true" /><span>Ask about health and vaccination records</span></div>
        <span className="ribbon-dot" aria-hidden="true">✳</span>
        <div><Heart aria-hidden="true" /><span>Meet before you decide</span></div>
        <span className="ribbon-dot" aria-hidden="true">✳</span>
        <div><MapPin aria-hidden="true" /><span>Match their needs to your daily life</span></div>
      </section>

      <section className="breed-section" id="puppies">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark">01</span> EXPLORE THE BREEDS</p>
            <h2>Find a friend who<br /><em>fits your life.</em></h2>
          </div>
          <p className="section-intro">
            A puppy’s personality is only part of the picture. Tap any breed for its full Delhi NCR guide, or reach out directly at{" "}
            <a className="inline-phone-link" href={getCallHref()}>{CONTACT_INFO.phoneDisplay}</a>.
          </p>
        </div>

        <div className="breed-tools">
          <div className="filter-list" aria-label="Filter breeds">
            {filters.map((filter) => (
              <button
                className={`filter-chip${activeFilter === filter.value ? " is-active" : ""}`}
                key={filter.value}
                type="button"
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <label className="breed-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Search breeds</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a breed" />
          </label>
        </div>

        <div className="breed-grid">
          {visibleBreeds.map((breed, index) => (
            <article className="breed-card" key={breed.slug}>
              <Link
                to="/breeds/$slug"
                params={{ slug: breed.slug }}
                className="breed-card-link"
              >
                <div className="breed-image-wrap">
                  <img
                    className="breed-image"
                    src={breed.image}
                    alt={`${breed.name} puppy in Delhi NCR`}
                    width={912}
                    height={912}
                    loading="lazy"
                  />
                  <span className="breed-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="breed-fit">{breed.fit}</span>
                </div>
                <div className="breed-card-copy">
                  <div>
                    <p className="breed-kicker">Delhi NCR breed guide</p>
                    <h3>{breed.name}</h3>
                    <p className="breed-note">{breed.note}</p>
                  </div>
                  <span className="breed-more">
                    View breed details
                    <span><ArrowRight aria-hidden="true" /></span>
                  </span>
                </div>
              </Link>
              <div className="breed-card-actions">
                <a className="breed-action-call" href={getCallHref()}>
                  <Phone aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  className="breed-action-whatsapp"
                  href={getWhatsAppHref(breed.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </article>
          ))}
          {visibleBreeds.length === 0 && (
            <p className="no-results">No breeds match that search. Try another name.</p>
          )}
        </div>
        <p className="availability-note">These profiles are for guidance, not live availability. Confirm current details and meet in person before making a decision.</p>
      </section>

      <section className="care-section" id="choosing">
        <div className="care-photo-wrap">
          <img src={shihTzuPhoto} alt="A small puppy at home beside a sunny window" width={912} height={912} loading="lazy" />
          <span className="care-photo-note">Good choices start with a conversation.</span>
        </div>
        <div className="care-copy">
          <p className="eyebrow"><span className="eyebrow-mark">02</span> CHOOSE WITH CARE</p>
          <h2>A happy match<br /><em>starts with care.</em></h2>
          <p className="care-intro">Take time to meet the puppy, ask clear questions, and make sure you can support their needs for years to come.</p>
          <ul className="care-checklist">
            <li><span><Check aria-hidden="true" /></span>Ask for health and vaccination records.</li>
            <li><span><Check aria-hidden="true" /></span>Learn about daily care, socialisation and routine.</li>
            <li><span><Check aria-hidden="true" /></span>Check that the breed’s needs fit your home and schedule.</li>
          </ul>
          <a className="care-link" href="#puppies">Compare breed needs <ArrowRight aria-hidden="true" /></a>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-inner">
          <p className="eyebrow">A THOUGHTFUL FIRST STEP</p>
          <h2>Meet your next<br /><em>best friend</em> in Delhi NCR.</h2>
          <div className="closing-actions">
            <Button asChild size="lg" className="closing-button">
              <a href="#puppies">Explore the breeds <ArrowRight aria-hidden="true" /></a>
            </Button>
            <a className="closing-phone-link" href={getCallHref()}>
              <Phone aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
          <span className="closing-spark" aria-hidden="true">✳</span>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
