import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Heart, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import { breeds, CONTACT_INFO, getBreedBySlug, getCallHref, getWhatsAppHref } from "@/lib/breeds";

export const Route = createFileRoute("/breeds/$slug")({
  head: ({ params }) => {
    const breed = getBreedBySlug(params.slug);
    const title = breed
      ? `${breed.name} Puppies in Delhi NCR | Dogswalla`
      : "Breed Not Found | Dogswalla";
    const description = breed
      ? `${breed.overview} Explore ${breed.name} care, size, temperament and home suitability in Delhi NCR.`
      : "Explore puppy breeds in Delhi NCR with Dogswalla.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BreedDetailPage,
});

function BreedDetailPage() {
  const { slug } = Route.useParams();
  const breed = getBreedBySlug(slug);

  if (!breed) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <header className="site-header">
          <Link className="brand-mark" to="/" aria-label="Dogswalla home">
            <span className="brand-icon"><Heart aria-hidden="true" /></span>
            <span>Dogs<span className="brand-amp">walla</span></span>
          </Link>
          <Button asChild className="header-cta">
            <Link to="/">All breeds <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </header>
        <section className="breed-not-found">
          <p className="eyebrow">BREED NOT FOUND</p>
          <h1>We couldn’t find that breed.</h1>
          <p>Explore all 19 puppy breeds available for discovery across Delhi NCR.</p>
          <Button asChild size="lg" className="hero-button">
            <Link to="/"><ArrowLeft aria-hidden="true" /> Back to all breeds</Link>
          </Button>
        </section>
      </main>
    );
  }

  const otherBreeds = breeds.filter((item) => item.slug !== breed.slug).slice(0, 3);

  const traitRows = [
    { label: "Size", value: breed.traits.size },
    { label: "Energy level", value: breed.traits.energy },
    { label: "Grooming", value: breed.traits.grooming },
    { label: "Apartment fit", value: breed.traits.apartmentFit },
    { label: "Temperament", value: breed.traits.temperament },
    { label: "Lifespan", value: breed.traits.lifespan },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground" id="top">
      <header className="site-header">
        <Link className="brand-mark" to="/" aria-label="Dogswalla home">
          <span className="brand-icon"><Heart aria-hidden="true" /></span>
          <span>Dogs<span className="brand-amp">walla</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/">All breeds</Link>
          <a href="#delhi-ncr-care">Delhi NCR guide</a>
        </nav>
        <Button asChild className="header-cta">
          <a href={getCallHref()}>
            <Phone aria-hidden="true" /> Call Now
          </a>
        </Button>
      </header>

      <section className="breed-hero-section">
        <div className="breed-breadcrumb">
          <Link to="/" className="breed-back-link">
            <ArrowLeft aria-hidden="true" />
            <span>Back to all Delhi NCR breeds</span>
          </Link>
        </div>

        <div className="breed-hero-grid">
          <div className="breed-hero-media">
            <img
              src={breed.image}
              alt={`${breed.name} puppy in Delhi NCR`}
              width={912}
              height={912}
            />
            <span className="breed-fit">{breed.fit}</span>
          </div>

          <div className="breed-hero-copy">
            <p className="eyebrow">
              <MapPin aria-hidden="true" /> {breed.name} · Delhi NCR
            </p>
            <h1>
              {breed.name}
              <br />
              <em>in Delhi NCR.</em>
            </h1>
            <p className="breed-hero-tagline">{breed.note}</p>
            <p className="breed-hero-overview">{breed.overview}</p>

            <div className="breed-hero-ctas">
              <a className="cta-call-btn" href={getCallHref()}>
                <Phone aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                className="cta-whatsapp-btn"
                href={getWhatsAppHref(breed.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
            </div>

            <div className="breed-hero-trust">
              <span><ShieldCheck aria-hidden="true" /> Ask for vaccination &amp; health records</span>
              <span><MapPin aria-hidden="true" /> Serving Delhi, Gurugram, Noida, Faridabad &amp; Ghaziabad</span>
              <span><Phone aria-hidden="true" /> <a className="inline-phone-link" href={getCallHref()}>{CONTACT_INFO.phoneDisplay}</a></span>
            </div>
          </div>
        </div>
      </section>

      <section className="breed-specs-section" aria-label={`${breed.name} profile`}>
        <div className="breed-specs-inner">
          <div className="breed-specs-heading">
            <p className="eyebrow"><span className="eyebrow-mark">01</span> BREED PROFILE</p>
            <h2>What to expect<br /><em>every day.</em></h2>
          </div>

          <dl className="breed-specs-grid">
            {traitRows.map((trait) => (
              <div className="breed-spec-card" key={trait.label}>
                <dt>{trait.label}</dt>
                <dd>{trait.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="care-section" id="delhi-ncr-care">
        <div className="care-photo-wrap">
          <img src={breed.image} alt={`${breed.name} care guide for Delhi NCR`} width={912} height={912} loading="lazy" />
          <span className="care-photo-note">Thoughtful care for {breed.name} homes in Delhi NCR.</span>
        </div>
        <div className="care-copy">
          <p className="eyebrow"><span className="eyebrow-mark">02</span> DELHI NCR LIVING</p>
          <h2>Raising a {breed.name}<br /><em>in Delhi NCR.</em></h2>
          <p className="care-intro">{breed.delhiNcrFit}</p>
          <ul className="care-checklist">
            {breed.careHighlights.map((tip) => (
              <li key={tip}>
                <span><Check aria-hidden="true" /></span>
                {tip}
              </li>
            ))}
          </ul>
          <div className="breed-hero-ctas" style={{ marginTop: "2rem" }}>
            <a className="cta-call-btn" href={getCallHref()}>
              <Phone aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              className="cta-whatsapp-btn"
              href={getWhatsAppHref(breed.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      </section>

      <section className="breed-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark">03</span> KEEP EXPLORING</p>
            <h2>Other breeds in<br /><em>Delhi NCR.</em></h2>
          </div>
          <Link className="care-link" to="/">View all {breeds.length} breeds <ArrowRight aria-hidden="true" /></Link>
        </div>

        <div className="breed-grid">
          {otherBreeds.map((other, index) => (
            <article className="breed-card" key={other.slug}>
              <Link to="/breeds/$slug" params={{ slug: other.slug }} className="breed-card-link">
                <div className="breed-image-wrap">
                  <img
                    className="breed-image"
                    src={other.image}
                    alt={`${other.name} puppy in Delhi NCR`}
                    width={912}
                    height={912}
                    loading="lazy"
                  />
                  <span className="breed-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="breed-fit">{other.fit}</span>
                </div>
                <div className="breed-card-copy">
                  <div>
                    <p className="breed-kicker">Delhi NCR breed guide</p>
                    <h3>{other.name}</h3>
                    <p className="breed-note">{other.note}</p>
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
                  href={getWhatsAppHref(other.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
