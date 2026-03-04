export type ServiceIconKey =
  | "alert"
  | "search"
  | "drain"
  | "wrench"
  | "tap"
  | "shield"
  | "flame"
  | "flameCircle";

export type ServiceItem = {
  title: string;
  benefit: string;
  description: string;
  icon: ServiceIconKey;
  image: string;
  alt: string;
};

export type Testimonial = {
  name: string;
  suburb: string;
  rating: number;
  quote: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

export const businessName = "Goldstar Plumbing";
export const address = "Harris St, Merrylands NSW";
export const phone = "(02) 0000 0000";
export const email = "hello@goldstarplumbing.com.au";

export const services: ServiceItem[] = [
  {
    title: "Emergency Plumbing",
    benefit: "24/7 urgent support",
    description: "Fast-response callouts for burst pipes, overflows, and sudden plumbing failures.",
    icon: "alert",
    image: "/images/emergency-plumbing.jpg",
    alt: "Licensed plumber carrying out an emergency repair"
  },
  {
    title: "Leak Detection",
    benefit: "Accurate fault finding",
    description: "We locate hidden leaks quickly to reduce water damage and avoid wasted water.",
    icon: "search",
    image: "/images/leak-detection.jpg",
    alt: "Plumber diagnosing a leaking pipe under a sink"
  },
  {
    title: "Blocked Drains",
    benefit: "Clear, free-flowing drains",
    description: "Targeted drain-clearing solutions for recurring blockages and stormwater issues.",
    icon: "drain",
    image: "/images/blocked-drain.jpg",
    alt: "Blocked drain requiring plumbing attention"
  },
  {
    title: "Pipe Repairs",
    benefit: "Long-lasting repairs",
    description: "Reliable repairs and replacements for damaged, worn, or corroded pipework.",
    icon: "wrench",
    image: "/images/pipe-repair-service.jpg",
    alt: "Professional plumber repairing household pipework"
  },
  {
    title: "Fixture Installations",
    benefit: "Clean, precise installs",
    description: "Neat installation of taps, toilets, sinks, and showers with quality finishes.",
    icon: "tap",
    image: "/images/fixture-installation.jpg",
    alt: "Modern kitchen plumbing fixture installation"
  },
  {
    title: "Maintenance & Inspections",
    benefit: "Prevent costly surprises",
    description: "Routine checks and maintenance to keep your plumbing system running smoothly.",
    icon: "shield",
    image: "/images/maintenance-inspection.jpg",
    alt: "Plumber recording inspection notes during home visit"
  },
  {
    title: "Hot Water Systems",
    benefit: "Consistent hot water",
    description: "Installation, repairs, and servicing of electric and instantaneous systems.",
    icon: "flame",
    image: "/images/hot-water-system.jpg",
    alt: "Tankless hot water system setup"
  },
  {
    title: "Gasfitting",
    benefit: "Licensed gas work",
    description: "Safe gas appliance connections, upgrades, and compliance-focused gas repairs.",
    icon: "flameCircle",
    image: "/images/gasfitting-service.jpg",
    alt: "Gas installation components handled by a licensed technician"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Maya R.",
    suburb: "Parramatta",
    rating: 5,
    quote: "Called at 7am for a burst pipe and the team arrived before 8. Clear quote, tidy work, zero hassle."
  },
  {
    name: "Daniel K.",
    suburb: "Guildford",
    rating: 5,
    quote: "They explained every step before starting, fixed our hot water issue same day, and cleaned up properly."
  },
  {
    name: "Leanne T.",
    suburb: "Wentworthville",
    rating: 5,
    quote: "Blocked drains sorted quickly and no upsell pressure. Professional from first call to final check."
  }
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/hero-plumber.jpg",
    alt: "Plumber working in a residential kitchen",
    label: "Residential sink repair"
  },
  {
    src: "/images/leak-detection.jpg",
    alt: "Plumber tightening pipe connections",
    label: "Leak fix completed"
  },
  {
    src: "/images/blocked-drain.jpg",
    alt: "Blocked stormwater drain before clearing",
    label: "Blocked drain callout"
  },
  {
    src: "/images/hot-water-system.jpg",
    alt: "Installed tankless hot water unit",
    label: "Hot water upgrade"
  },
  {
    src: "/images/fixture-installation.jpg",
    alt: "Clean kitchen tap installation",
    label: "New fixture install"
  },
  {
    src: "/images/gallery-professional-service-van.jpg",
    alt: "Plumbing service van parked outside homes",
    label: "On-site local service"
  }
];

export const serviceAreas = [
  "Merrylands",
  "Guildford",
  "Granville",
  "Parramatta",
  "Harris Park",
  "Auburn",
  "Lidcombe",
  "Wentworthville",
  "Westmead",
  "Fairfield",
  "Smithfield",
  "Yennora"
];

export const googleMapsLink =
  "https://www.google.com/maps/place/Goldstar+Plumbing/@-33.8422589,150.8331901,12z/data=!4m6!3m5!1s0xac12405f74e89dc3:0xcd260a4715ebc55!8m2!3d-33.8422589!4d150.9773857!16s%2Fg%2F11rwkxvs55?entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D";

export const websiteDomain = "goldstarplumbing.vercel.app";

export const heroImage = "/images/hero-plumber.jpg";

export const trustBadges = [
  "Licensed & Insured",
  "Upfront Pricing",
  "Same-Day Service",
  "Emergency Help"
];

export const whyChooseUs = [
  "Prompt response and reliable arrival windows",
  "Clear communication before work begins",
  "Respectful, clean in-home service",
  "Quality workmanship using trusted parts",
  "Transparent pricing with no hidden surprises",
  "Local knowledge across Merrylands and nearby suburbs"
];

export const faqs = [
  {
    question: "Do you offer same-day plumbing service?",
    answer:
      "Yes. We prioritise urgent work and offer same-day availability across Merrylands and surrounding suburbs whenever schedule allows."
  },
  {
    question: "Are your plumbers licensed and insured?",
    answer:
      "Absolutely. Our team is fully licensed and insured for plumbing and gasfitting work in NSW."
  },
  {
    question: "How much does a callout cost?",
    answer:
      "Callout pricing depends on time, location, and job type. We provide clear upfront pricing before work starts."
  },
  {
    question: "Can you help with blocked drains and repeat clogs?",
    answer:
      "Yes. We clear blocked drains and diagnose recurring issues so you get a longer-term fix, not just a temporary patch."
  },
  {
    question: "What should I do if a pipe starts leaking?",
    answer:
      "Turn off your main water supply if safe to do so, then call us right away. We will guide you through immediate safety steps on the phone."
  },
  {
    question: "Do you repair and install hot water systems?",
    answer:
      "Yes, we handle repairs, replacements, and new installations for electric and instantaneous hot water systems."
  },
  {
    question: "Do you handle gas appliance connections?",
    answer:
      "Yes. Licensed gasfitting services include appliance connections, gas line checks, and safety-focused repairs."
  },
  {
    question: "Which suburbs do you cover?",
    answer:
      "We service Merrylands plus nearby suburbs including Parramatta, Guildford, Granville, Westmead, Fairfield, and surrounds."
  }
];

export const siteData = {
  businessName,
  address,
  phone,
  email,
  services,
  testimonials,
  galleryImages,
  serviceAreas,
  googleMapsLink,
  websiteDomain,
  heroImage,
  trustBadges,
  whyChooseUs,
  faqs,
  replyWindow: "2 business hours",
  hours: [
    "Mon - Fri: 6:30am - 7:00pm",
    "Saturday: 7:00am - 4:00pm",
    "Sunday: Emergency callouts"
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "Google Maps", href: googleMapsLink }
  ]
};

export type SiteData = typeof siteData;
