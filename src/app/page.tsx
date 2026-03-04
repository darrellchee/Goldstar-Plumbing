import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Flame,
  Handshake,
  MapPin,
  MessagesSquare,
  Phone,
  Search,
  ShieldCheck,
  ShowerHead,
  Star,
  Wrench,
  WrenchIcon
} from "lucide-react";

import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import {
  address,
  businessName,
  email,
  galleryImages,
  googleMapsLink,
  phone,
  serviceAreas,
  services,
  siteData,
  testimonials
} from "@/lib/data";
import { createGoogleMapsEmbedUrl } from "@/lib/maps";

const serviceIcons = {
  alert: AlertTriangle,
  search: Search,
  drain: ShowerHead,
  wrench: Wrench,
  tap: WrenchIcon,
  shield: ShieldCheck,
  flame: Flame,
  flameCircle: CircleDollarSign
} as const;

const whyChooseIcons = [Clock3, MessagesSquare, Handshake, BadgeCheck, CircleDollarSign, MapPin];

const navigationLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#areas", label: "Areas" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" }
];

export default function HomePage() {
  const mapEmbedUrl = createGoogleMapsEmbedUrl(googleMapsLink);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <ScrollReveal />

      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="#" className="flex items-center gap-3" aria-label={`${businessName} home`}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <Wrench size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-steel">Goldstar</span>
              <span className="block text-base font-semibold text-slate-900">Plumbing</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navigationLinks.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-steel"
            aria-label={`Call ${businessName}`}
          >
            <Phone size={16} aria-hidden="true" />
            Call Now
          </a>
        </div>
      </header>

      <main id="main-content" className="overflow-hidden">
        <section className="relative border-b border-slate-200 bg-hero-glow">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-16">
            <div data-reveal className="space-y-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-steel shadow-soft">
                <ShieldCheck size={14} aria-hidden="true" />
                Trusted Local Plumbers
              </p>

              <div className="space-y-4">
                <h1 className="text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Fast, Reliable Plumbing in Merrylands and Surrounding Suburbs
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  24/7 emergency response, transparent pricing, and licensed, insured workmanship from a local team that shows up on time and treats your home with care.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-steel"
                >
                  <Phone size={16} aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-900"
                >
                  Get a Quote
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-steel transition hover:text-slate-900"
                >
                  Book a Service
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <p className="text-sm text-slate-500">Response-first support. Clear pricing before work starts. No mess left behind.</p>
            </div>

            <div data-reveal className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-premium">
                <div className="relative h-[320px] overflow-hidden rounded-[1.6rem] sm:h-[420px]">
                  <Image
                    src={siteData.heroImage}
                    alt="Professional plumber working in a clean residential kitchen"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-8 left-8 rounded-2xl border border-white/40 bg-white/90 px-4 py-3 shadow-soft backdrop-blur">
                  <p className="text-sm font-semibold text-slate-900">Same-day service available</p>
                  <p className="text-xs text-slate-600">Across Merrylands and nearby suburbs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8">
            <ul data-reveal className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
              {siteData.trustBadges.map((badge) => (
                <li key={badge} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                  <CheckCircle2 size={16} className="text-steel" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Complete Plumbing and Gasfitting Services"
              description="From urgent repairs to planned upgrades, every job is completed with clear communication, quality materials, and workmanship you can trust."
            />
          </div>

          <div data-reveal className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} Icon={serviceIcons[service.icon]} />
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/80">
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
            <div data-reveal>
              <SectionHeading
                eyebrow="Why Goldstar"
                title="Professional Service With a Premium Local Standard"
                description="We focus on speed, respect, and consistency so you feel informed and confident from the first call to final handover."
              />
            </div>

            <ul data-reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siteData.whyChooseUs.map((point, index) => {
                const Icon = whyChooseIcons[index % whyChooseIcons.length];

                return (
                  <li key={point} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-premium">
                    <span className="mt-0.5 inline-flex rounded-xl bg-slate-100 p-2 text-steel">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <p className="text-sm leading-relaxed text-slate-700">{point}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Local Reviews From Real Jobs"
              description="Short, specific feedback from homeowners and families who trusted us for emergency and routine plumbing work."
            />
          </div>

          <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={`${item.name}-${item.suburb}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-premium">
                <div className="mb-4 flex items-center gap-1 text-amber" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star key={starIndex} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-slate-700">“{item.quote}”</blockquote>
                <p className="mt-4 text-sm font-semibold text-slate-900">{item.name}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{item.suburb}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/80">
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
            <div data-reveal>
              <SectionHeading
                eyebrow="Gallery"
                title="Recent Plumbing and Gasfitting Work"
                description="A snapshot of clean installs, repair jobs, and responsive callouts completed across local homes."
              />
            </div>

            <div data-reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image) => (
                <figure key={image.src} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="border-t border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">{image.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div data-reveal>
            <SectionHeading
              eyebrow="About Us"
              title="A Local Team Focused on Quality, Clarity, and Care"
              description="Goldstar Plumbing was built around straightforward service: show up when promised, communicate clearly, and complete work to a professional standard every time."
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              We work with homeowners, landlords, and local businesses throughout Western Sydney, with a strong focus on long-term reliability and respectful in-home service.
            </p>
          </div>

          <div data-reveal className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-premium">
            <div className="relative h-[340px] overflow-hidden rounded-[1.6rem]">
              <Image
                src="/images/about-clean-professional-van.jpg"
                alt="Local plumbing service vehicle parked near residential properties"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="areas" className="border-y border-slate-200 bg-white/80">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
            <div data-reveal>
              <SectionHeading
                eyebrow="Service Area"
                title="Areas We Cover"
                description="Based near Merrylands, we provide fast-response plumbing and gasfitting across nearby suburbs with local route knowledge for quicker arrival times."
              />

              <ul className="mt-8 flex flex-wrap gap-2">
                {serviceAreas.map((suburb) => (
                  <li key={suburb} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                    {suburb}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="rounded-3xl border border-slate-200 bg-white p-3 shadow-premium">
              <div className="overflow-hidden rounded-[1.35rem] border border-slate-200">
                <iframe
                  title="Goldstar Plumbing service area map"
                  src={mapEmbedUrl}
                  className="h-[360px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between px-3 pb-2 pt-4">
                <p className="text-sm text-slate-600">Need directions? Open the full map view.</p>
                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-900 hover:text-slate-900"
                >
                  Get Directions
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common Plumbing Questions"
              description="Quick answers to common callout, pricing, and service questions from local customers."
            />
          </div>

          <div data-reveal className="mt-10 space-y-4">
            {siteData.faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft open:shadow-premium"
              >
                <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-slate-900 marker:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 bg-gradient-to-b from-white to-slate-100/70">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal className="space-y-7">
              <SectionHeading
                eyebrow="Contact"
                title="Call Now or Request a Quote"
                description="Need urgent help or planning a service? Reach out now and our team will get back to you quickly."
              />

              <div className="space-y-4 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Phone:</span>{" "}
                  <a className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                    {phone}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Email:</span>{" "}
                  <a className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900" href={`mailto:${email}`}>
                    {email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Address:</span> {address}
                </p>
                <div>
                  <p className="font-semibold text-slate-900">Hours:</p>
                  <ul className="mt-1 space-y-1 text-slate-600">
                    {siteData.hours.map((hoursItem) => (
                      <li key={hoursItem}>{hoursItem}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div data-reveal className="rounded-3xl border border-slate-200 bg-white p-6 shadow-premium sm:p-8">
              <form className="space-y-5" method="post" action="#" aria-label="Contact form">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-800">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-slate-800">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="suburb" className="mb-2 block text-sm font-medium text-slate-800">
                      Suburb
                    </label>
                    <input
                      id="suburb"
                      name="suburb"
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="service-needed" className="mb-2 block text-sm font-medium text-slate-800">
                      Service Needed
                    </label>
                    <select
                      id="service-needed"
                      name="serviceNeeded"
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.title} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-800">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-steel focus:ring-2 focus:ring-steel/20"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">We usually reply within {siteData.replyWindow}.</p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-steel"
                  >
                    Get a Quote
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 text-sm text-slate-600 sm:px-8 lg:grid-cols-4">
          <div>
            <p className="text-base font-semibold text-slate-900">{businessName}</p>
            <p className="mt-3 leading-relaxed">Reliable plumbing and gasfitting services for Merrylands and surrounding suburbs.</p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Contact</p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-slate-900">
                  {phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="hover:text-slate-900">
                  {email}
                </a>
              </li>
              <li>{address}</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Service Areas</p>
            <p className="mt-3 leading-relaxed">{serviceAreas.slice(0, 8).join(", ")}, and nearby suburbs.</p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Social</p>
            <ul className="mt-3 space-y-2">
              {siteData.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-slate-900"
                  >
                    {social.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-center text-xs text-slate-500 sm:px-8">
          © {currentYear} {businessName}. All rights reserved.
        </div>
      </footer>
    </>
  );
}
