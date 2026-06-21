import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";
import { portfolio } from "@/lib/portfolio";

export default async function PortfolioPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.portfolioPage;

  return (
    <>
      <section className="container-main pt-xl pb-lg text-center">
        <p className="font-label-caps text-label-caps text-secondary mb-4 uppercase tracking-widest">
          {t.label}
        </p>
        <h1 className="font-h1 text-3xl md:text-4xl lg:text-h1 text-primary max-w-3xl mx-auto mb-md">
          {t.heading}
        </h1>
        <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {t.description}
        </p>
      </section>

      <section className="container-main mb-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item) => (
            <div
              key={item.title}
              className="group relative aspect-square overflow-hidden rounded-xl bg-primary cursor-pointer"
            >
              <Image
                className="w-full h-full object-cover group-hover:opacity-40 transition-all duration-500"
                src={item.image}
                alt={item.title}
                width={600}
                height={600}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all p-8 text-center">
                <h4 className="text-on-primary font-h3 mb-2">{item.title}</h4>
                <p className="text-secondary-fixed font-label-caps text-label-caps uppercase">
                  {item.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-xl bg-primary text-on-primary text-center">
        <div className="container-main">
          <h2 className="font-h2 text-2xl md:text-h2 text-on-primary mb-md">{t.cta.heading}</h2>
          <p className="text-on-primary-container text-base md:text-body-lg font-body-lg mb-lg max-w-2xl mx-auto">
            {t.cta.description}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold no-underline hover:opacity-90 transition-all"
          >
            {t.cta.button} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
