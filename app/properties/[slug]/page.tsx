import Link from "next/link";
import { notFound } from "next/navigation";
import { Bed, Bathtub, Ruler, MapPin, ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";
import { getPropertyBySlug } from "@/lib/properties";
import { PropertyGallery } from "@/components/PropertyGallery";

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.properties;

  return (
    <>
      <section className="container-main pt-lg">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-secondary font-bold text-sm no-underline hover:opacity-80 transition-all mb-lg"
        >
          <ArrowLeft size={18} />
          Back to Properties
        </Link>
      </section>

      <section className="container-main pb-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <div className="lg:col-span-7">
            <PropertyGallery images={property.gallery} title={property.title} />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span
              className={`${property.tagClass} px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block w-fit mb-lg`}
            >
              {property.tag}
            </span>
            <h1 className="font-h1 text-3xl md:text-4xl lg:text-h1 text-primary mb-md">
              {property.title}
            </h1>
            <p className="text-on-surface-variant flex items-center gap-1.5 mb-lg text-sm">
              <MapPin size={16} className="text-secondary" />
              {property.location}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-lg text-on-surface-variant text-sm">
              <span className="flex items-center gap-1.5">
                <Bed size={18} className="text-secondary" />
                {property.beds} Beds
              </span>
              <span className="flex items-center gap-1.5">
                <Bathtub size={18} className="text-secondary" />
                {property.baths > 0 ? `${property.baths} Baths` : "Pool"}
              </span>
              <span className="flex items-center gap-1.5">
                <Ruler size={18} className="text-secondary" />
                {property.sqft} sqft
              </span>
            </div>
            <div className="text-3xl font-bold text-primary mb-lg">
              {property.price}
            </div>
            <a
              href={`/contact?subject=Schedule+Viewing&message=${encodeURIComponent("I'd like to schedule a viewing for " + property.title + ".")}`}
              className="bg-primary text-on-primary w-full py-4 rounded-xl font-bold text-center no-underline hover:opacity-90 transition-all active:scale-95 block"
            >
              {t.scheduleViewing}
            </a>
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface-container-low">
        <div className="container-main">
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-lg">About This Property</h2>
          <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant leading-relaxed max-w-3xl">
            {property.description}
          </p>
        </div>
      </section>

      <section className="py-xl">
        <div className="container-main">
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-lg">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {property.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-secondary/10"
              >
                <div className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                <span className="text-body-md font-body-md text-on-surface">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-xl bg-primary text-on-primary text-center">
        <div className="container-main">
          <h2 className="font-h2 text-2xl md:text-h2 text-on-primary mb-md">
            Interested in This Property?
          </h2>
          <p className="text-on-primary-container text-body-lg font-body-lg mb-lg max-w-2xl mx-auto">
            Contact our team for a private viewing or more information about this exclusive listing.
          </p>
          <a
            href={`/contact?subject=Schedule+Viewing&message=${encodeURIComponent("I'd like to learn more about " + property.title + ".")}`}
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold no-underline hover:opacity-90 transition-all"
          >
            Enquire Now <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </>
  );
}
