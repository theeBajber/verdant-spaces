import Image from "next/image";
import Link from "next/link";
import {
  ChatDots,
  Compass,
  ShoppingBag,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <>
      <HeroSection t={h.hero} />
      <ProcessSection t={h.process} />
      <FeaturedProject t={h.featured} />
      <ServiceTiers t={h.services} />
    </>
  );
}

function HeroSection({
  t,
}: {
  t: {
    badge: string;
    heading: string;
    description: string;
    exploreBtn: string;
    approachBtn: string;
    quote: string;
  };
}) {
  return (
    <section className="py-xl container-main">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-center">
        <div className="lg:col-span-5 z-10">
          <p className="text-secondary font-label-caps text-label-caps uppercase mb-4">
            {t.badge}
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-h1 font-h1 text-primary mb-6">
            {t.heading}
          </h1>
          <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant mb-8">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/properties"
              className="bg-primary text-on-primary px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold shadow-lg hover:-translate-y-0.5 transition-transform no-underline inline-block text-center"
            >
              {t.exploreBtn}
            </Link>
            <Link
              href="/our-story"
              className="border border-secondary text-secondary px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold hover:bg-secondary-fixed transition-colors no-underline inline-block text-center"
            >
              {t.approachBtn}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 relative">
          <div className="arched-frame overflow-hidden w-full aspect-[4/5] shadow-2xl">
            <Image
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeB-NLuqdwpN2vfuhS8ytNjOslQwI5rOa7caJGLSCqg6d9b5goc3mcc-gLeFf6IcNpE_hpGTfuPJM_HJ-h6uiwOEF2_4dDxz_6QCBjIvgQXJZoifSajfVOGBTGjJuyDtt2fPMj3XKI62r9glwVpYGmxVFDUAU_boSLViklVyUxmTLfCbulSsBr6iyLgAOCSEVMm2Pu5u7otAT39b-bqwCA8yIFGL0ShJTNLAStNXZY9rqtL14rLcam4gPMP_Zkp2FxN6HDG2AC8vtb"
              alt="A luxuriously designed living room blending modern minimalism with heritage accents"
              width={800}
              height={1000}
              priority
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-surface-container-high p-8 rounded-xl border-l-4 border-secondary shadow-lg hidden md:block">
            <p className="font-h3 text-h3 text-primary italic">
              &ldquo;{t.quote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection({
  t,
}: {
  t: {
    heading: string;
    steps: readonly { readonly title: string; readonly description: string }[];
  };
}) {
  const icons = [ChatDots, Compass, ShoppingBag, Sparkle];

  return (
    <section className="py-xl bg-surface-container-low border-y-[0.5px] border-secondary/20">
      <div className="container-main">
        <div className="text-center mb-16">
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-4">
            {t.heading}
          </h2>
          <div className="w-24 h-0.5 bg-secondary mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {t.steps.map(({ title, description }, i) => {
            const Icon = icons[i];
            return (
              <div key={title} className="text-center group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-secondary/10 group-hover:scale-110 transition-transform">
                  <Icon size={28} className="text-secondary" />
                </div>
                <h3 className="font-h3 text-h3 text-primary mb-2">{title}</h3>
                <p className="text-on-surface-variant text-sm">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedProject({
  t,
}: {
  t: { badge: string; title: string; description: string; link: string };
}) {
  return (
    <section className="py-xl container-main">
      <div className="bg-primary rounded-[2rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
        <div className="lg:w-1/2 p-lg lg:p-xl flex flex-col justify-center">
          <p className="text-on-primary-container font-label-caps text-label-caps uppercase mb-4">
            {t.badge}
          </p>
          <h2 className="font-h2 text-2xl md:text-h2 text-on-primary mb-6">
            {t.title}
          </h2>
          <p className="text-on-primary-container text-base md:text-body-lg font-body-lg mb-8">
            {t.description}
          </p>
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-on-primary-container" />
            <Link
              href="/properties/the-swahili-suite"
              className="text-on-primary font-bold tracking-widest uppercase text-xs no-underline hover:tracking-[0.2em] transition-all"
            >
              {t.link}
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 relative h-64 md:h-[500px] lg:h-auto overflow-hidden">
          <Image
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE8AaAUQLwEB1qIbcOodQC5gU0Hj8nI0hiWFr3DCkItpQ2KakbScG9pGWFVJe6L1BTy5rar9uueshT7wSdMwd7Cu7dcATfDJRDQ0EZF7YuJHkZTr0fDyaNW95mVMLlf4nyqS0Wq2tqebKFNo11xDHyvdE3fjTdVUZRKlkl-PTKbhmnIG3WugiBO8FYxmg7OJQt8DrHXr0bNTqmueCeLKo5pBI0AUNU2kdjSAj4DhVwdVeKivve9VEUkGkcXtIql_nCt6kGSXMlIjVn"
            alt="Expansive living room with Arabic geometric floor tiles and mahogany furniture"
            width={800}
            height={600}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent lg:hidden" />
        </div>
      </div>
    </section>
  );
}

function ServiceTiers({
  t,
}: {
  t: {
    heading: string;
    description: string;
    tiers: readonly {
      readonly badge: string;
      readonly title: string;
      readonly description: string;
      readonly highlighted: boolean;
    }[];
    mostPopular: string;
    enquireBtn: string;
  };
}) {
  const badgeBg = (highlighted: boolean, label: string) => {
    if (highlighted) return "bg-secondary text-on-secondary";
    return label === "Foundation" || label === "أساسي"
      ? "bg-secondary-fixed text-on-secondary-fixed"
      : "bg-secondary-fixed text-on-secondary-fixed";
  };

  return (
    <section className="py-xl px-gutter bg-surface-bright">
      <div className="container-main text-center mb-lg">
        <h2 className="font-h2 text-2xl md:text-h2 text-primary">
          {t.heading}
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mt-4 text-base md:text-body-lg">
          {t.description}
        </p>
      </div>
      <div className="container-main grid grid-cols-1 md:grid-cols-3 gap-8">
        {t.tiers.map(({ badge, title, description, highlighted }) => (
          <div
            key={title}
            className={`rounded-2xl flex flex-col h-full ${
              highlighted
                ? "bg-primary text-on-primary shadow-2xl lg:scale-105 z-10 relative"
                : "bg-white shadow-[0_4px_20px_rgba(212,119,60,0.05)] border border-stone-100 hover:shadow-xl"
            } p-6 md:p-8 transition-shadow`}
          >
            <div className="mb-6">
              <span
                className={`${badgeBg(highlighted, badge)} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}
              >
                {badge}
              </span>
            </div>
            <h3
              className={`font-h3 text-h3 mb-4 ${
                  highlighted ? "text-on-primary" : "text-primary"
              }`}
            >
              {title}
            </h3>
            <p
              className={`mb-8 flex-grow ${
                highlighted
                  ? "text-on-primary-container"
                  : "text-on-surface-variant"
              }`}
            >
              {description}
            </p>
                <div className="pt-6 border-t border-stone-100/20 mt-auto">
              <a
                href={`/contact?subject=${encodeURIComponent(highlighted ? "Full Renovation Inquiry" : title === "Consultation" || title === "Ushauri" ? "Interior Decor Consultation" : "Interior Decor Consultation")}&message=${encodeURIComponent("I'd like to learn more about your " + badge + " " + title + " package.")}`}
                  className="block w-full py-3 rounded-xl font-bold bg-secondary text-on-secondary hover:opacity-90 transition-opacity text-center no-underline"
              >
                {t.enquireBtn}
              </a>
            </div>
            {highlighted && (
              <div className="absolute top-0 right-0 bg-secondary-container text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-lg">
                {t.mostPopular}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
