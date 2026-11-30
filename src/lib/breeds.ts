import beaglePhoto from "@/assets/puppy-beagle.jpg";
import bichonFrisePhoto from "@/assets/puppy-bichon-frise.jpg";
import blackGsdPhoto from "@/assets/puppy-black-gsd.jpg";
import cavalierPhoto from "@/assets/puppy-cavalier.jpg";
import cockerSpanielPhoto from "@/assets/puppy-cocker-spaniel.jpg";
import dachshundPhoto from "@/assets/puppy-dachshund.jpg";
import frenchBulldogPhoto from "@/assets/puppy-french-bulldog.jpg";
import germanShepherdPhoto from "@/assets/puppy-german-shepherd.jpg";
import goldenPhoto from "@/assets/puppy-golden.jpg";
import huskyPhoto from "@/assets/puppy-husky.jpg";
import labradorPhoto from "@/assets/puppy-labrador.jpg";
import maltesePhoto from "@/assets/puppy-maltese.jpg";
import maltipooPhoto from "@/assets/puppy-maltipoo.jpg";
import pomeranianPhoto from "@/assets/puppy-pomeranian.jpg";
import pugPhoto from "@/assets/puppy-pug.jpg";
import rottweilerPhoto from "@/assets/puppy-rottweiler.jpg";
import shihTzuPhoto from "@/assets/puppy-shih-tzu.jpg";
import tibetanMastiffPhoto from "@/assets/puppy-tibetan-mastiff.jpg";
import toyPoodlePhoto from "@/assets/puppy-toy-poodle.jpg";

export const CONTACT_INFO = {
  phoneDisplay: "+91 85274 77519",
  phoneHref: "tel:+918527477519",
  whatsappNumber: "918527477519",
};

export function getCallHref(): string {
  return CONTACT_INFO.phoneHref;
}

export function getWhatsAppHref(breedName?: string): string {
  const message = breedName
    ? `Hi Dogswalla, I'm interested in ${breedName} puppies in Delhi NCR. Please share details.`
    : "Hi Dogswalla, I'm looking for a puppy in Delhi NCR. Please share details.";
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type BreedGroup = "family" | "small" | "active";

export interface BreedTraits {
  size: string;
  energy: string;
  grooming: string;
  apartmentFit: string;
  temperament: string;
  lifespan: string;
}

export interface Breed {
  slug: string;
  name: string;
  note: string;
  fit: string;
  group: BreedGroup;
  image: string;
  detail: string;
  overview: string;
  delhiNcrFit: string;
  traits: BreedTraits;
  careHighlights: string[];
}

export const breeds: Breed[] = [
  {
    slug: "golden-retriever",
    name: "Golden Retriever",
    note: "The sunny, people-loving companion",
    fit: "Family favourite",
    group: "family",
    image: goldenPhoto,
    detail:
      "A sociable, active breed that often thrives with companionship, daily movement and a little room to play.",
    overview:
      "Golden Retrievers are among the most loved family dogs in Delhi NCR thanks to their gentle nature, eagerness to learn and steady affection around children and guests.",
    delhiNcrFit:
      "Well suited to spacious apartments and independent homes across Delhi, Gurugram and Noida. Because of their thick double coat, schedule outdoor walks early in the morning or after sunset during peak NCR summers.",
    traits: {
      size: "Large (25–34 kg)",
      energy: "High · 60 min daily play",
      grooming: "Moderate · Brushing 3–4×/week",
      apartmentFit: "Good with daily outdoor exercise",
      temperament: "Gentle, friendly, eager to please",
      lifespan: "10–12 years",
    },
    careHighlights: [
      "Keep indoor spaces cool and well-ventilated from April to September.",
      "Brush their double coat regularly to manage seasonal shedding.",
      "Start basic obedience and leash training early for calm park walks.",
    ],
  },
  {
    slug: "labrador",
    name: "Labrador",
    note: "Gentle, eager and always ready to play",
    fit: "Family favourite",
    group: "family",
    image: labradorPhoto,
    detail:
      "A friendly, food-motivated family dog that thrives on daily walks, early training and plenty of human company.",
    overview:
      "Labrador Retrievers are dependable, joyful companions known for their easygoing temperament and quick responsiveness to positive reinforcement training.",
    delhiNcrFit:
      "A top choice for first-time pet parents in Delhi NCR. Their short coat handles local weather fairly well, though steady portion control and daily walks keep them fit in apartment settings.",
    traits: {
      size: "Large (25–36 kg)",
      energy: "High · Loves fetch & walks",
      grooming: "Low · Weekly brushing",
      apartmentFit: "Adapts well with structured walks",
      temperament: "Outgoing, even-tempered, loyal",
      lifespan: "10–12 years",
    },
    careHighlights: [
      "Measure meals carefully to prevent weight gain as they grow.",
      "Provide chew toys and puzzle feeders to channel puppy energy.",
      "Maintain routine deworming, tick prevention and vaccination schedules.",
    ],
  },
  {
    slug: "shih-tzu",
    name: "Shih Tzu",
    note: "A little shadow with a big heart",
    fit: "Small-space friendly",
    group: "small",
    image: shihTzuPhoto,
    detail:
      "A small companion breed that can suit apartment life, with regular grooming and close company part of the picture.",
    overview:
      "Shih Tzus are affectionate indoor companions bred for close human company. Their compact size and playful, calm temperament make them effortless apartment residents.",
    delhiNcrFit:
      "Ideal for high-rise apartments in Gurugram, Noida and South Delhi. Keep them indoors during midday heat, and maintain a short 'puppy cut' trim for comfort in warmer months.",
    traits: {
      size: "Toy / Small (4–7.5 kg)",
      energy: "Low–Moderate · Short indoor play",
      grooming: "High · Daily brushing & trims",
      apartmentFit: "Excellent for apartments",
      temperament: "Affectionate, cheerful, people-loving",
      lifespan: "10–16 years",
    },
    careHighlights: [
      "Wipe around the eyes daily and keep facial hair neatly trimmed.",
      "Schedule professional grooming every 4–6 weeks.",
      "Avoid strenuous exercise in hot, humid weather due to their short muzzle.",
    ],
  },
  {
    slug: "pomeranian",
    name: "Pomeranian",
    note: "Bright-eyed fluff with lively charm",
    fit: "Small-space friendly",
    group: "small",
    image: pomeranianPhoto,
    detail:
      "An alert, compact companion suited to apartments, needing regular coat brushing and gentle indoor play.",
    overview:
      "Pomeranians pack confident, expressive personality into a tiny frame. They bond closely with their household and enjoy learning simple tricks and indoor games.",
    delhiNcrFit:
      "A long-standing favourite across Delhi NCR apartments. Their fluffy double coat insulates against both cool winters and AC rooms, while short evening walks easily meet their exercise needs.",
    traits: {
      size: "Toy (1.5–3.5 kg)",
      energy: "Moderate · Playful indoors",
      grooming: "Moderate–High · Brushing 3×/week",
      apartmentFit: "Excellent for compact homes",
      temperament: "Lively, alert, affectionate",
      lifespan: "12–16 years",
    },
    careHighlights: [
      "Use a soft slicker brush to prevent tangles in the undercoat.",
      "Socialise early with visitors and other pets to curb excessive barking.",
      "Use a well-fitted harness instead of a collar on walks to protect the trachea.",
    ],
  },
  {
    slug: "german-shepherd",
    name: "German Shepherd",
    note: "Loyal, sharp and deeply devoted",
    fit: "For active homes",
    group: "active",
    image: germanShepherdPhoto,
    detail:
      "An intelligent working breed that flourishes with structured training, mental engagement and generous daily exercise.",
    overview:
      "German Shepherds are courageous, deeply loyal dogs that form a strong protective bond with their families and excel at obedience and agility.",
    delhiNcrFit:
      "Best suited to independent houses, farmhouses or active families near open parks in Delhi NCR who can commit to daily physical exercise and structured training.",
    traits: {
      size: "Large (22–40 kg)",
      energy: "High · Needs active routine",
      grooming: "Moderate · Regular deshedding",
      apartmentFit: "Needs spacious home or active routine",
      temperament: "Confident, watchful, intelligent",
      lifespan: "9–13 years",
    },
    careHighlights: [
      "Prioritise early socialisation with people, sounds and other dogs.",
      "Include mental stimulation like scent work and obedience drills.",
      "Choose large-breed puppy nutrition to support healthy joint growth.",
    ],
  },
  {
    slug: "beagle",
    name: "Beagle",
    note: "Curious nose, cheerful spirit",
    fit: "For active homes",
    group: "active",
    image: beaglePhoto,
    detail:
      "A curious, energetic hound who benefits from engaging walks, play and a secure space to explore.",
    overview:
      "Beagles are merry, friendly scent hounds with boundless curiosity and an affectionate streak that makes them great companions for active households.",
    delhiNcrFit:
      "Their short coat suits Delhi NCR's climate year-round. Always keep them on a secure leash during walks—when a Beagle catches an interesting scent, their nose takes over.",
    traits: {
      size: "Small–Medium (9–11 kg)",
      energy: "High · Loves sniff walks",
      grooming: "Low · Weekly brushing",
      apartmentFit: "Good with daily active walks",
      temperament: "Curious, friendly, determined",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Keep walks engaging with sniff time and secure leash handling.",
      "Clean floppy ears regularly to keep them dry and healthy.",
      "Store food securely—Beagles are famously clever snack seekers.",
    ],
  },
  {
    slug: "siberian-husky",
    name: "Siberian Husky",
    note: "Spirited runner with a striking coat",
    fit: "For active homes",
    group: "active",
    image: huskyPhoto,
    detail:
      "An athletic, vocal breed built for long outings, cool indoor comfort and consistent, patient socialisation.",
    overview:
      "Siberian Huskies are expressive, pack-oriented dogs known for their striking eyes, playful vocalisations and remarkable stamina.",
    delhiNcrFit:
      "Requires dedicated climate management in Delhi NCR: air-conditioned indoor living during summer months and early-morning or late-night exercise sessions.",
    traits: {
      size: "Medium–Large (16–27 kg)",
      energy: "Very High · Endurance runner",
      grooming: "High · Seasonal coat blowouts",
      apartmentFit: "Challenging without high exercise",
      temperament: "Friendly, independent, playful",
      lifespan: "12–14 years",
    },
    careHighlights: [
      "Ensure reliable air conditioning and fresh cool water through summer.",
      "Never shave a Husky's double coat—it protects against heat and sun.",
      "Secure gates and balconies; Huskies are natural escape artists.",
    ],
  },
  {
    slug: "pug",
    name: "Pug",
    note: "Easygoing charm in a compact frame",
    fit: "Small-space friendly",
    group: "small",
    image: pugPhoto,
    detail:
      "An affectionate indoor companion that enjoys short, cool-hour walks, gentle play and staying close to family.",
    overview:
      "Pugs are charming, comical house dogs that thrive on closeness and fit effortlessly into relaxed family routines.",
    delhiNcrFit:
      "Very popular in Delhi NCR apartments for their quiet indoor nature. As a flat-faced breed, they need cool rooms and brief walks during cooler hours.",
    traits: {
      size: "Small (6–8 kg)",
      energy: "Low · Short gentle walks",
      grooming: "Low–Moderate · Clean facial folds",
      apartmentFit: "Excellent for apartments",
      temperament: "Charming, affectionate, social",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Gently clean and dry facial wrinkles to prevent skin irritation.",
      "Avoid midday heat and high-intensity running.",
      "Watch treat portions closely to keep their joints comfortable.",
    ],
  },
  {
    slug: "french-bulldog",
    name: "French Bulldog",
    note: "Playful ears, calm apartment energy",
    fit: "Small-space friendly",
    group: "small",
    image: frenchBulldogPhoto,
    detail:
      "A quiet, people-oriented breed that adapts well to city apartments and prefers shaded, moderate daily strolls.",
    overview:
      "French Bulldogs are affectionate, low-barking companions with expressive bat ears and a calm, adaptable temperament suited to modern city life.",
    delhiNcrFit:
      "Well matched to Delhi NCR apartment living thanks to their quiet habits and low exercise demands. Keep them cool in summer and stick to shaded evening strolls.",
    traits: {
      size: "Small (8–13 kg)",
      energy: "Low–Moderate · Playful bursts",
      grooming: "Low · Occasional wipe-downs",
      apartmentFit: "Excellent for city apartments",
      temperament: "Affectionate, alert, easygoing",
      lifespan: "10–12 years",
    },
    careHighlights: [
      "Keep indoor temperatures cool; Frenchies overheat quickly.",
      "Clean skin folds and ears weekly with pet-safe wipes.",
      "Use a harness on walks to avoid strain on the neck and airway.",
    ],
  },
  {
    slug: "maltese",
    name: "Maltese",
    note: "Silky-coated, gentle and affectionate",
    fit: "Small-space friendly",
    group: "small",
    image: maltesePhoto,
    detail:
      "A light-footed lap companion suited to indoor living, with daily coat care and calm companionship at its core.",
    overview:
      "Maltese puppies are gentle, devoted companions prized for their silky white coat, minimal shedding and lively affection for their family.",
    delhiNcrFit:
      "A great fit for Delhi NCR apartments and families seeking a low-shedding small dog. Keeping their coat in a neat trim simplifies upkeep.",
    traits: {
      size: "Toy (2–4 kg)",
      energy: "Low–Moderate · Indoor play",
      grooming: "High · Daily combing or short trim",
      apartmentFit: "Excellent for apartments",
      temperament: "Gentle, playful, devoted",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Brush daily or keep a tidy puppy trim to avoid matting.",
      "Wipe tear-stain areas gently and maintain regular dental care.",
      "Provide soft indoor bedding and gentle play with supervision.",
    ],
  },
  {
    slug: "dachshund",
    name: "Dachshund",
    note: "Bold personality on little legs",
    fit: "Small-space friendly",
    group: "small",
    image: dachshundPhoto,
    detail:
      "A clever, spirited hound that fits smaller homes well, while benefiting from back-friendly play and regular walks.",
    overview:
      "Dachshunds are courageous, loyal little hounds with big personalities and an endearing attachment to their favourite people.",
    delhiNcrFit:
      "Compact enough for any Delhi NCR apartment, with minimal grooming needs. Use ramps for beds or sofas to protect their long backs.",
    traits: {
      size: "Small (5–11 kg)",
      energy: "Moderate · Daily brisk walks",
      grooming: "Low · Minimal coat care",
      apartmentFit: "Very good for apartments",
      temperament: "Clever, lively, devoted",
      lifespan: "12–16 years",
    },
    careHighlights: [
      "Support their spine by limiting jumping off high furniture.",
      "Support both chest and hindquarters when picking them up.",
      "Keep them at a lean, healthy weight to protect their back.",
    ],
  },
  {
    slug: "cocker-spaniel",
    name: "Cocker Spaniel",
    note: "Velvet ears and a merry temperament",
    fit: "Family favourite",
    group: "family",
    image: cockerSpanielPhoto,
    detail:
      "A warm, affectionate sporting breed that loves family routines, outdoor sniff walks and regular ear and coat care.",
    overview:
      "Cocker Spaniels are gentle, expressive family companions with silky coats and an eager, loving nature that bonds smoothly with children.",
    delhiNcrFit:
      "Adapts well to Delhi NCR apartments and homes alike when given daily walks and regular grooming to keep ears clean and coats tangle-free.",
    traits: {
      size: "Medium (11–14 kg)",
      energy: "Moderate–High · Loves walks",
      grooming: "High · Regular brushing & ear care",
      apartmentFit: "Good with daily walks",
      temperament: "Gentle, merry, affectionate",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Inspect and dry long floppy ears weekly to prevent infections.",
      "Brush feathered fur several times a week to prevent knots.",
      "Use positive, gentle training—they respond best to kind encouragement.",
    ],
  },
  {
    slug: "maltipoo",
    name: "Maltipoo",
    note: "Cuddly curls and quick-to-learn charm",
    fit: "Small-space friendly",
    group: "small",
    image: maltipooPhoto,
    detail:
      "An adaptable, low-shedding companion that thrives on close family attention, light play and regular grooming.",
    overview:
      "Combining the Maltese's sweetness with the Poodle's intelligence, Maltipoos are affectionate, easy-to-train companions ideal for indoor living.",
    delhiNcrFit:
      "One of the most sought-after apartment companions in Delhi NCR due to their low-shedding wavy coat, compact size and friendly manners.",
    traits: {
      size: "Toy / Small (3–7 kg)",
      energy: "Moderate · Playful & adaptable",
      grooming: "Moderate–High · Brushing & trims",
      apartmentFit: "Excellent for apartments",
      temperament: "Affectionate, smart, gentle",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Brush curls 3–4 times a week and book grooming every 6 weeks.",
      "Keep them mentally engaged with short trick-training sessions.",
      "Avoid leaving them alone for very long stretches without company.",
    ],
  },
  {
    slug: "tibetan-mastiff",
    name: "Tibetan Mastiff",
    note: "Calm guardian with a noble presence",
    fit: "For active homes",
    group: "active",
    image: tibetanMastiffPhoto,
    detail:
      "A powerful, independent giant breed best suited to spacious homes, experienced care and early socialisation.",
    overview:
      "Tibetan Mastiffs are majestic, watchful guardians with a calm demeanour at home and strong protective instincts.",
    delhiNcrFit:
      "Strictly suited to spacious independent homes or farmhouses in Delhi NCR with secure fencing, experienced handling and cool indoor shelter during summer.",
    traits: {
      size: "Giant (35–70+ kg)",
      energy: "Moderate · Needs space to patrol",
      grooming: "High · Heavy seasonal coat",
      apartmentFit: "Not suited to small apartments",
      temperament: "Calm, protective, independent",
      lifespan: "10–12 years",
    },
    careHighlights: [
      "Invest in early, consistent socialisation from puppyhood.",
      "Provide cool, shaded indoor rest areas in warm NCR months.",
      "Use sturdy fencing and large-breed joint-supporting nutrition.",
    ],
  },
  {
    slug: "bichon-frise",
    name: "Bichon Frisé",
    note: "Cheerful puffball with a sunny nature",
    fit: "Small-space friendly",
    group: "small",
    image: bichonFrisePhoto,
    detail:
      "A sociable, apartment-friendly breed known for its buoyant mood, gentle manners and regular grooming needs.",
    overview:
      "Bichon Frisés are upbeat, affectionate little dogs with plush white curls and a friendly, welcoming attitude toward visitors and family.",
    delhiNcrFit:
      "A wonderful match for Delhi NCR apartments, especially for households looking for a low-shedding, cheerful companion.",
    traits: {
      size: "Small (5–8 kg)",
      energy: "Moderate · Loves indoor games",
      grooming: "High · Regular brushing & trims",
      apartmentFit: "Excellent for apartments",
      temperament: "Cheerful, gentle, sociable",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Schedule regular trims to keep their plush coat neat and breathable.",
      "Give them short daily walks plus interactive indoor fetch.",
      "Keep eyes and ears clean during routine grooming.",
    ],
  },
  {
    slug: "toy-poodle",
    name: "Toy Poodle",
    note: "Clever, compact and quick to bond",
    fit: "Small-space friendly",
    group: "small",
    image: toyPoodlePhoto,
    detail:
      "A bright, responsive miniature breed that enjoys puzzle games, tidy apartment living and routine coat trims.",
    overview:
      "Toy Poodles are exceptionally intelligent, low-shedding companions that pick up house rules and tricks remarkably fast.",
    delhiNcrFit:
      "Ideal for Delhi NCR apartments and busy urban routines where a smart, tidy, low-shedding companion fits seamlessly.",
    traits: {
      size: "Toy (2–4 kg)",
      energy: "Moderate · Loves mental games",
      grooming: "High · Trims every 4–6 weeks",
      apartmentFit: "Excellent for apartments",
      temperament: "Intelligent, alert, affectionate",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Use puzzle toys and short training games to satisfy their sharp mind.",
      "Brush curls regularly so tangles don't form close to the skin.",
      "Maintain regular dental brushing for small-breed oral health.",
    ],
  },
  {
    slug: "cavalier-king-charles-spaniel",
    name: "Cavalier King Charles Spaniel",
    note: "Soft-eyed, sweet and deeply gentle",
    fit: "Family favourite",
    group: "family",
    image: cavalierPhoto,
    detail:
      "An affectionate, adaptable companion that gets along warmly with children and settles happily into home life.",
    overview:
      "Cavalier King Charles Spaniels combine gentle spaniel warmth with a compact size, making them wonderful companions for families and seniors alike.",
    delhiNcrFit:
      "Adapts smoothly to Delhi NCR apartments and houses, enjoying moderate morning/evening walks and plenty of indoor cuddle time.",
    traits: {
      size: "Small (5.5–8 kg)",
      energy: "Moderate · Adaptable pace",
      grooming: "Moderate · Silky coat brushing",
      apartmentFit: "Excellent for apartments & homes",
      temperament: "Gentle, affectionate, patient",
      lifespan: "12–15 years",
    },
    careHighlights: [
      "Brush their silky ears and feathered coat a few times a week.",
      "Schedule routine vet check-ups including heart and ear checks.",
      "Keep walks on a leash—they may chase birds or butterflies.",
    ],
  },
  {
    slug: "rottweiler",
    name: "Rottweiler",
    note: "Steady, confident and fiercely loyal",
    fit: "For active homes",
    group: "active",
    image: rottweilerPhoto,
    detail:
      "A strong, devoted working breed that rewards firm, kind training, active routines and early socialisation.",
    overview:
      "Rottweilers are calm, confident protectors when well-raised, showing deep affection and steadiness toward their own family.",
    delhiNcrFit:
      "Best suited to spacious homes in Delhi NCR with experienced owners who enjoy structured obedience training and daily outdoor activity.",
    traits: {
      size: "Large (35–55 kg)",
      energy: "Moderate–High · Structured walks",
      grooming: "Low · Weekly brushing",
      apartmentFit: "Best in spacious homes",
      temperament: "Confident, calm, devoted",
      lifespan: "9–10 years",
    },
    careHighlights: [
      "Begin calm, positive socialisation and leash manners early.",
      "Avoid excessive heat during midday walks in NCR summers.",
      "Feed balanced large-breed puppy nutrition for steady bone growth.",
    ],
  },
  {
    slug: "black-german-shepherd",
    name: "Black German Shepherd",
    note: "Sleek, alert and eager to work",
    fit: "For active homes",
    group: "active",
    image: blackGsdPhoto,
    detail:
      "A striking all-black shepherd with high drive and loyalty, thriving on daily exercise and purposeful training.",
    overview:
      "The Black German Shepherd shares the intelligence, loyalty and athleticism of the classic German Shepherd, wrapped in a dramatic solid-black coat.",
    delhiNcrFit:
      "Thrives in active Delhi NCR households with open spaces or regular park access, plus cool shade since dark coats absorb warmth faster in sunlight.",
    traits: {
      size: "Large (22–40 kg)",
      energy: "High · Needs active training",
      grooming: "Moderate · Regular brushing",
      apartmentFit: "Needs active daily routine",
      temperament: "Alert, loyal, trainable",
      lifespan: "9–13 years",
    },
    careHighlights: [
      "Schedule outdoor training in early morning or evening shade.",
      "Provide structured obedience and fetch games every day.",
      "Socialise early with family guests, traffic and park environments.",
    ],
  },
];

export function getBreedBySlug(slug: string): Breed | undefined {
  return breeds.find((breed) => breed.slug === slug);
}
