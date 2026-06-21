import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Buildings,
  PaintBrush,
  MapPin,
  Envelope,
  Star,
} from "@phosphor-icons/react/dist/ssr";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";
import { ContactForm } from "@/components/ContactForm";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; message?: string }>;
}) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.contact;
  const params = await searchParams;

  return (
    <>
      <HeroSection t={t.hero} />
      <ServicesSection t={t.services} />
      <AboutSection t={t.about} />
      <ContactSection
        t={t.form}
        initialSubject={params.subject}
        initialMessage={params.message}
      />
    </>
  );
}

function HeroSection({
  t,
}: {
  t: {
    label: string;
    heading: string;
    description: string;
    viewBtn: string;
    portfolioBtn: string;
  };
}) {
  return (
    <section className="relative min-h-0 md:min-h-[600px] lg:min-h-[921px] flex items-center overflow-hidden pt-12 pb-xl">
      <div className="container-main grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="z-10">
          <p className="font-label-caps text-label-caps text-secondary tracking-[0.2em] mb-6 block uppercase">
            {t.label}
          </p>
          <h1 className="font-h1 text-3xl md:text-4xl lg:text-h1 text-primary mb-8 max-w-lg">
            {t.heading}
          </h1>
          <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant mb-10">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/properties"
              className="bg-primary text-on-primary px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold hover:shadow-lg transition-all no-underline text-center"
            >
              {t.viewBtn}
            </Link>
            <Link
              href="/portfolio"
              className="border border-secondary text-secondary px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold hover:bg-secondary/5 transition-all no-underline text-center"
            >
              {t.portfolioBtn}
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-t-[50%] rounded-lg overflow-hidden shadow-2xl h-64 md:h-[600px]">
            <Image
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfJK3k3dYVbeQkN4TFOUm2VwWk2iOpNWs3dzMbU90JuCWNaGAiMPgEdCS8LcPGvrDyyunfl3anZ7hMRU-iYiAaZWUQ7K3wj1B3RfYtG3l5wjNb9X5bbIOqjUPNpZfPD9EoLsMidOyJcH1FOdNQsIg6a6norl0bWeQZV7YnHGB_FjzDQ52kBL3IpGItIPKLZAjoted5I9sP52g5N3sNQuJbp24bdixZlceTdcKSkZZkC_SGAvEKAY1DX__yRp5KNimQJYm-ZclpQses"
              alt="Grand interior of a luxury villa with vaulted ceilings and arched windows"
              width={800}
              height={1000}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection({
  t,
}: {
  t: {
    realEstate: { heading: string; description: string; link: string };
    interiorDecor: { heading: string; description: string; link: string };
  };
}) {
  return (
    <section className="py-xl bg-surface-container-low">
      <div className="container-main">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-1 bg-white p-6 md:p-12 rounded-xl shadow-[0_4px_20px_rgba(212,119,60,0.08)] border border-outline-variant/30 hover:-translate-y-1 transition-all">
            <Buildings size={48} className="text-secondary mb-6" />
            <h3 className="font-h3 text-h3 text-primary mb-4">
              {t.realEstate.heading}
            </h3>
            <p className="text-body-md font-body-md text-on-surface-variant mb-6">
              {t.realEstate.description}
            </p>
            <Link
              href="/properties"
              className="font-label-caps text-label-caps text-secondary flex items-center gap-2 hover:gap-4 transition-all uppercase no-underline"
            >
              {t.realEstate.link} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-1 bg-white p-6 md:p-12 rounded-xl shadow-[0_4px_20px_rgba(212,119,60,0.08)] border border-outline-variant/30 hover:-translate-y-1 transition-all">
            <PaintBrush size={48} className="text-secondary mb-6" />
            <h3 className="font-h3 text-h3 text-primary mb-4">
              {t.interiorDecor.heading}
            </h3>
            <p className="text-body-md font-body-md text-on-surface-variant mb-6">
              {t.interiorDecor.description}
            </p>
            <Link
              href="/portfolio"
              className="font-label-caps text-label-caps text-secondary flex items-center gap-2 hover:gap-4 transition-all uppercase no-underline"
            >
              {t.interiorDecor.link} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection({
  t,
}: {
  t: { heading: string; paragraphs: readonly string[]; italic: string };
}) {
  return (
    <section className="py-xl relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#97480e_0.5px,transparent_0.5px)] bg-[length:24px_24px] opacity-[0.05]" />
      <div className="container-main relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-8">
            {t.heading}
          </h2>
          {t.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-base md:text-body-lg font-body-lg text-on-surface mb-6 leading-relaxed"
            >
              {p}
            </p>
          ))}
          <div className="flex items-center gap-4">
            <div className="w-16 h-px bg-secondary" />
            <p className="font-serif italic text-primary">{t.italic}</p>
          </div>
        </div>
        <div className="md:col-span-5 relative">
          <div className="rounded-t-[50%] rounded-lg overflow-hidden shadow-lg aspect-[4/5]">
            <Image
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtZddarOhDT9JvqaXc6QB9M1rqj2yszPxchgLerIxUbjXV1Xgd6YawdY2UP3ildA38u3o0wO1etLniqjFsgC_QeIb9JISQO7wIbGFt1i__4goa9OamwE-SgtjmPl6wWr_CyTgOvacBpmXVMXPLk_sWjBlfEn8Kk0akVRe_3l898_SGA_jFyqZ21T_l0Wr_RmrBfkXJowkXM1RkJMhH-VUMW2K1q6tPvIpCzIZCTuS8Q-zm5w1pNBUZWPbrY4AOFeGCzRU5nGiwAA8E"
              alt="Designer sketching Arabic geometric patterns with terracotta clay tiles"
              width={600}
              height={750}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({
  t,
  initialSubject,
  initialMessage,
}: {
  t: {
    heading: string;
    description: string;
    address: string;
    email: string;
    fullName: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    interestLabel: string;
    interestOptions: readonly string[] | string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
  };
  initialSubject?: string;
  initialMessage?: string;
}) {
  return (
    <section id="contact-form" className="py-xl container-main">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div>
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-6">
            {t.heading}
          </h2>
          <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant mb-12">
            {t.description}
          </p>
          <div className="flex flex-col gap-6 mb-12">
            <div className="flex items-center gap-4">
              <MapPin size={24} className="text-secondary" />
              <span className="text-body-md font-body-md">{t.address}</span>
            </div>
            <div className="flex items-center gap-4">
              <Envelope size={24} className="text-secondary" />
              <span className="text-body-md font-body-md">{t.email}</span>
            </div>
          </div>
        </div>
        <ContactForm
          t={t}
          initialSubject={initialSubject}
          initialMessage={initialMessage}
        />
      </div>
    </section>
  );
}
