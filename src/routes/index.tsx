import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileCheck2,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import beaglePhoto from "@/assets/puppy-beagle.jpg";
import goldenPhoto from "@/assets/puppy-golden.jpg";
import heroPhoto from "@/assets/puppy-hero.jpg";
import shihTzuPhoto from "@/assets/puppy-shih-tzu.jpg";
import { breeds, CONTACT_INFO, getCallHref, getWhatsAppHref } from "@/lib/breeds";

const filters = [
  { label: "All breeds", value: "all" },
  { label: "Small-space friendly", value: "small" },
  { label: "Family favourites", value: "family" },
  { label: "Active companions", value: "active" },
];

const processSteps = [
  {
    step: "01",
    icon: MessageCircle,
    title: "Share your home & routine",
    description:
      "Tell us about your apartment or house size, family members, work hours, and whether this is your first dog.",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Shortlist the right breeds",
    description:
      "Compare energy levels, grooming needs, and Delhi NCR summer suitability before narrowing down your favourites.",
  },
  {
    step: "03",
    icon: CalendarCheck,
    title: "Meet & verify records",
    description:
      "Visit in person, observe the puppy’s temperament, and review age-appropriate vaccination and deworming records.",
  },
  {
    step: "04",
    icon: Home,
    title: "Settle in with guidance",
    description:
      "Bring your puppy home with a starter diet chart, potty-routine tips, and direct WhatsApp support whenever questions arise.",
  },
];

const healthPromises = [
  {
    icon: Stethoscope,
    title: "Vet-checked & vaccinated",
    description:
      "Every puppy comes with transparent documentation of age-appropriate vaccinations and a recent veterinary health check.",
  },
  {
    icon: FileCheck2,
    title: "Deworming & diet chart",
    description:
      "Receive a clear deworming log and a practical starter meal schedule suited for transitioning smoothly into your home.",
  },
  {
    icon: ShieldCheck,
    title: "Verified background",
    description:
      "Ask openly about parent traits, early socialisation, and temperament so there are no surprises as your puppy grows.",
  },
  {
    icon: Heart,
    title: "Ongoing NCR support",
    description:
      "First-time pet parent? Reach out to our team on call or WhatsApp for feeding, crate, and settling-in guidance.",
  },
];

const ncrRegions = [
  {
    area: "South & Central Delhi",
    localities: "Vasant Kunj, Greater Kailash, Defence Colony, Chanakyapuri",
    tip: "Great access to morning park walks and specialist veterinary clinics.",
  },
  {
    area: "Gurugram",
    localities: "DLF Phase 1–5, Sohna Road, Golf Course Extension, Sushant Lok",
    tip: "Ideal for both high-rise apartment breeds like Shih Tzu and active family dogs.",
  },
  {
    area: "Noida & Greater Noida",
    localities: "Sector 15–78, Expressway Sectors, Noida Extension",
    tip: "Spacious gated societies and wide green belts suit Golden Retrievers and Labradors.",
  },
  {
    area: "Faridabad & Ghaziabad",
    localities: "Sector 14–21, Indirapuram, Vaishali, Raj Nagar Extension",
    tip: "Independent homes and calm residential lanes make early leash training easy.",
  },
];

const familyStories = [
  {
    quote:
      "We wanted a gentle breed for our 2BHK in Gurugram and our kids. Dogswala helped us compare Shih Tzu and Cavalier traits calmly before we decided.",
    family: "Ananya & Rohit Verma",
    location: "DLF Phase 4, Gurugram",
    breed: "Shih Tzu",
  },
  {
    quote:
      "Having all vaccination dates explained clearly and being encouraged to meet in person gave us complete peace of mind as first-time dog parents.",
    family: "Kabir Malhotra",
    location: "Greater Kailash II, New Delhi",
    breed: "Golden Retriever",
  },
  {
    quote:
      "Their starter food chart and summer walk advice for Noida made the first two weeks effortless. Our Beagle settled in within days.",
    family: "Meera Nair",
    location: "Sector 50, Noida",
    breed: "Beagle",
  },
];

const faqItems = [
  {
    question: "Can we meet the puppy in person before making a decision?",
    answer:
      "Yes — we strongly encourage meeting the puppy in person, observing their energy and comfort level, and reviewing all health and vaccination records before deciding.",
  },
  {
    question: "Which breeds are best suited for apartments in Delhi NCR?",
    answer:
      "Shih Tzu, Toy Poodle, Maltese, Bichon Frise, Pug, Cavalier King Charles Spaniel, and French Bulldog adapt especially well to apartment living with regular indoor play and short walks.",
  },
  {
    question: "What health documents should we check before bringing a puppy home?",
    answer:
      "Always verify the puppy’s vaccination card (with dates and vet stamp), deworming schedule, current diet, and age (ideally 8 weeks or older so they have had proper early socialisation).",
  },
  {
    question: "How do heavy-coated breeds handle Delhi NCR summers?",
    answer:
      "Breeds like Golden Retrievers, German Shepherds, and Huskies need cool indoor spaces during peak afternoons, constant fresh water, and walks scheduled early in the morning or after sunset.",
  },
  {
    question: "Do you assist families across Gurugram, Noida, Faridabad, and Ghaziabad?",
    answer:
      "Yes! We guide families across all of Delhi NCR — including New Delhi, Gurugram, Noida, Greater Noida, Faridabad, and Ghaziabad — via phone, WhatsApp, and scheduled visits.",
  },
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
      <SiteHeader />

      <section className="hero-section-new" id="top">
        <div className="hero-split-grid">
          <div className="hero-left-col">
            <div className="hero-pill">
              <MapPin aria-hidden="true" />
              <span>Delhi NCR · 19 Curated Puppy Breeds</span>
            </div>
            <h1>
              Paw-sitive care for your next <em>best friend.</em>
            </h1>
            <p className="hero-subcopy">
              Compare temperament, apartment fit, and daily care across New Delhi, Gurugram, Noida, Faridabad, and Ghaziabad — then meet your puppy in person before deciding.
            </p>

            <div className="hero-cta-row">
              <Button asChild size="lg" className="hero-primary-btn">
                <a href="#puppies">
                  Browse all 19 breeds <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a
                className="hero-whatsapp-btn"
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
              <a className="hero-call-link" href={getCallHref()}>
                <Phone aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

          </div>

          <div className="hero-right-col" aria-label="Featured puppy photos">
            <div className="hero-bento">
              <div className="hero-bento-main">
                <img
                  src={heroPhoto}
                  alt="A golden retriever puppy enjoying a sunny garden in Delhi NCR"
                  width={1600}
                  height={960}
                  fetchPriority="high"
                />
                <div className="hero-bento-badge">
                  <ShieldCheck aria-hidden="true" />
                  <div>
                    <strong>Thoughtful matching</strong>
                    <span>Verify vaccination & health records</span>
                  </div>
                </div>
              </div>
              <div className="hero-bento-side">
                <Link to="/breeds/$slug" params={{ slug: "golden-retriever" }} className="hero-bento-card">
                  <img
                    src={goldenPhoto}
                    alt="Golden Retriever puppy"
                    width={912}
                    height={912}
                  />
                  <span>Golden Retriever</span>
                </Link>
                <Link to="/breeds/$slug" params={{ slug: "shih-tzu" }} className="hero-bento-card">
                  <img
                    src={shihTzuPhoto}
                    alt="Shih Tzu puppy"
                    width={912}
                    height={912}
                  />
                  <span>Shih Tzu</span>
                </Link>
                <Link to="/breeds/$slug" params={{ slug: "beagle" }} className="hero-bento-card hero-bento-card-wide">
                  <img
                    src={beaglePhoto}
                    alt="Beagle puppy"
                    width={912}
                    height={912}
                  />
                  <span>Beagle · Family favourite</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="breed-section" id="puppies">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark">01</span> EXPLORE THE BREEDS
            </p>
            <h2>
              Find a friend who
              <br />
              <em>fits your life.</em>
            </h2>
          </div>
          <p className="section-intro">
            A puppy’s personality is only part of the picture. Tap any breed for its full Delhi NCR guide, or reach out directly at{" "}
            <a className="inline-phone-link" href={getCallHref()}>
              {CONTACT_INFO.phoneDisplay}
            </a>
            .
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
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find a breed"
            />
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
                    <span>
                      <ArrowRight aria-hidden="true" />
                    </span>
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
        <p className="availability-note">
          These profiles are for guidance, not live availability. Confirm current details and meet in person before making a decision.
        </p>
      </section>

      <section className="care-section" id="choosing">
        <div className="care-photo-wrap">
          <img
            src={shihTzuPhoto}
            alt="A small puppy at home beside a sunny window"
            width={912}
            height={912}
            loading="lazy"
          />
          <span className="care-photo-note">Good choices start with a conversation.</span>
        </div>
        <div className="care-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark">02</span> CHOOSE WITH CARE
          </p>
          <h2>
            A happy match
            <br />
            <em>starts with care.</em>
          </h2>
          <p className="care-intro">
            Take time to meet the puppy, ask clear questions, and make sure you can support their needs for years to come.
          </p>
          <ul className="care-checklist">
            <li>
              <span>
                <Check aria-hidden="true" />
              </span>
              Ask for health and vaccination records.
            </li>
            <li>
              <span>
                <Check aria-hidden="true" />
              </span>
              Learn about daily care, socialisation and routine.
            </li>
            <li>
              <span>
                <Check aria-hidden="true" />
              </span>
              Check that the breed’s needs fit your home and schedule.
            </li>
          </ul>
          <a className="care-link" href="#puppies">
            Compare breed needs <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="process-section" id="how-it-works">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark">03</span> HOW IT WORKS
            </p>
            <h2>
              Four calm steps to
              <br />
              <em>welcome a puppy.</em>
            </h2>
          </div>
          <p className="section-intro">
            No rush and no guesswork. Here is how families across Delhi NCR go from browsing breeds to bringing home the right companion.
          </p>
        </div>

        <div className="process-grid">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <article className="process-card" key={item.step}>
                <div className="process-card-top">
                  <span className="process-step">{item.step}</span>
                  <span className="process-icon">
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="promise-section" id="health-promise">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark">04</span> PAW-SITIVE CARE PROMISE
            </p>
            <h2>
              Health & transparency
              <br />
              <em>come first.</em>
            </h2>
          </div>
          <p className="section-intro">
            Every conversation is built around honest health checks, clear records, and practical preparation for your puppy’s first months.
          </p>
        </div>

        <div className="promise-grid">
          {healthPromises.map((item) => {
            const Icon = item.icon;
            return (
              <article className="promise-card" key={item.title}>
                <span className="promise-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ncr-section" id="delhi-ncr">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark">05</span> ACROSS DELHI NCR
            </p>
            <h2>
              Guidance tailored to
              <br />
              <em>your neighbourhood.</em>
            </h2>
          </div>
          <p className="section-intro">
            From high-rise apartments in Gurugram and Noida to leafy homes in South Delhi, we help match each breed to your local climate and lifestyle.
          </p>
        </div>

        <div className="ncr-grid">
          {ncrRegions.map((region) => (
            <article className="ncr-card" key={region.area}>
              <div className="ncr-card-header">
                <MapPin aria-hidden="true" />
                <h3>{region.area}</h3>
              </div>
              <p className="ncr-localities">{region.localities}</p>
              <p className="ncr-tip">
                <Sun aria-hidden="true" />
                <span>{region.tip}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark">06</span> HAPPY FAMILIES
            </p>
            <h2>
              Stories from homes
              <br />
              <em>across the NCR.</em>
            </h2>
          </div>
          <p className="section-intro">
            Hear how families chose the right breed for their space, schedule, and children.
          </p>
        </div>

        <div className="reviews-grid">
          {familyStories.map((story) => (
            <article className="review-card" key={story.family}>
              <div className="review-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} aria-hidden="true" />
                ))}
              </div>
              <blockquote>“{story.quote}”</blockquote>
              <div className="review-meta">
                <div>
                  <p className="review-author">{story.family}</p>
                  <p className="review-location">{story.location}</p>
                </div>
                <span className="review-breed">{story.breed}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-layout">
          <div className="faq-intro-col">
            <p className="eyebrow">
              <span className="eyebrow-mark">07</span> COMMON QUESTIONS
            </p>
            <h2>
              Questions families
              <br />
              <em>ask before deciding.</em>
            </h2>
            <p className="section-intro">
              Still wondering which breed fits your home best? Call or message us on WhatsApp and we will walk through it together.
            </p>
            <div className="faq-ctas">
              <a className="cta-call-btn" href={getCallHref()}>
                <Phone aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                className="cta-whatsapp-btn"
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="faq-list-col">
            <Accordion type="single" collapsible className="faq-accordion">
              {faqItems.map((item, idx) => (
                <AccordionItem value={`faq-${idx}`} key={item.question} className="faq-item">
                  <AccordionTrigger className="faq-trigger">{item.question}</AccordionTrigger>
                  <AccordionContent className="faq-answer">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-inner">
          <p className="eyebrow">A THOUGHTFUL FIRST STEP</p>
          <h2>
            Meet your next
            <br />
            <em>best friend</em> in Delhi NCR.
          </h2>
          <div className="closing-actions">
            <Button asChild size="lg" className="closing-button">
              <a href="#puppies">
                Explore the breeds <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a className="closing-phone-link" href={getCallHref()}>
              <Phone aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
          <span className="closing-spark" aria-hidden="true">
            ✳
          </span>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
