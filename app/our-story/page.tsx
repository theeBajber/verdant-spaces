import Image from "next/image";
import { Quotes, ArrowRight, Compass } from "@phosphor-icons/react/dist/ssr";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/translations";

export default async function OurStoryPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.ourStory;

  return (
    <>
      <Hero t={t.hero} />
      <StoryBlock1 t={t.block1} />
      <Divider />
      <StoryBlock2 t={t.block2} />
      <StoryBlock3 t={t.block3} />
      <QuoteSection t={t.quote} />
    </>
  );
}

function Hero({ t }: { t: { label: string; heading: string; description: string } }) {
  return (
    <section className="container-main py-xl flex flex-col items-center text-center relative">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#97480e_0.5px,transparent_0.5px)] bg-[length:24px_24px] opacity-[0.05]" />
      <p className="font-label-caps text-label-caps text-secondary mb-4 uppercase tracking-widest relative">
        {t.label}
      </p>
      <h1 className="font-h1 text-3xl md:text-4xl lg:text-h1 text-primary max-w-4xl mb-lg relative">
        {t.heading}
      </h1>
      <p className="text-base md:text-body-lg font-body-lg text-on-surface-variant max-w-2xl relative">
        {t.description}
      </p>
    </section>
  );
}

function StoryBlock1({ t }: { t: { number: string; heading: string; text1: string; textHighlight1: string; text2: string } }) {
  return (
    <section className="container-main py-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
      <div className="md:col-span-5 flex flex-col gap-sm">
        <p className="text-secondary font-bold font-h3">{t.number}</p>
        <h2 className="font-h2 text-2xl md:text-h2 text-primary">{t.heading}</h2>
        <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
          {t.text1}
          <span className="text-secondary font-bold">{t.textHighlight1}</span>
          {t.text2}
        </p>
        <div className="pt-sm">
          <div className="w-12 h-px bg-secondary/30" />
        </div>
      </div>
      <div className="md:col-span-7 flex justify-end">
        <div className="rounded-t-[9999px] overflow-hidden w-full max-w-2xl h-64 md:h-[500px] shadow-xl">
          <Image
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSFB50-utlbiqIWPyaK865OM5cjSZTbR2gk9OZzjZuuZ-HsOGVw4WlECirziuIwOEsdpY52jOB_9pAa4sdiBfojiTc4MK8WGq-yk_kociNTKcs3op3nf-1d4r3srFA0pzbwwGLHsrrrdmNFFnUtDfNO51dJPGBVuwXypPr-JjdrUmbozlbUFx2UFD3Onq25jRuR2pd01Tp7g1Qq0ZXaJK9HZ_0dNlJ6-gEkLl_0acoXwfDi5QPiSgpejKO9dzielTkIZla7dBH9QmG"
            alt="Traditional Arabic architecture with geometric stone carvings and arched doorways"
            width={800}
            height={500}
          />
        </div>
      </div>
    </section>
  );
}

function Divider() {
  return (
    <div className="flex justify-center py-sm">
      <Compass size={24} className="text-secondary/40" />
    </div>
  );
}

function StoryBlock2({ t }: { t: { number: string; heading: string; text1: string; textHighlight1: string; text2: string } }) {
  return (
    <section className="container-main py-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
      <div className="md:col-span-7 order-2 md:order-1">
        <div className="rounded-t-[9999px] overflow-hidden w-full max-w-2xl h-64 md:h-[500px] shadow-xl">
          <Image
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBGkHLXqu4tSRP7fPNR700NuJ2Xkmetga1ASeY3NqUuq5InT44eF4ItQ5Zw3kEAtYGIRhoj99mDLrSlGIHgblExEWv_cSYroNJjARt_7JF54VnSsrj75LbaZb7SQ2hHXDTePDrsCSrxZle2FJk5qCK7u4SaUK7CjsbJjAwgZwulGBv16-sfEswDerRsZk3F1Hwi3Tf1jYA-MkPa-mlATW-cAEMb5u7XHiXuSszt-IJtFbCAA8dDvrIm57F8A5lX-H5NwrLS2_HBYM2"
            alt="Kenyan villa with Swahili-inspired white coral stone walls and tropical palms"
            width={800}
            height={500}
          />
        </div>
      </div>
      <div className="md:col-span-5 order-1 md:order-2 flex flex-col gap-sm">
        <p className="text-secondary font-bold font-h3">{t.number}</p>
        <h2 className="font-h2 text-2xl md:text-h2 text-primary">{t.heading}</h2>
        <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
          {t.text1}
          <span className="text-secondary font-bold">{t.textHighlight1}</span>
          {t.text2}
        </p>
        <div className="pt-sm">
          <div className="w-12 h-px bg-secondary/30" />
        </div>
      </div>
    </section>
  );
}

function StoryBlock3({ t }: { t: { number: string; heading: string; description: string; button: string } }) {
  return (
    <section className="container-main py-xl">
      <div className="bg-surface-container-low rounded-xl p-lg grid grid-cols-1 md:grid-cols-2 gap-lg items-center relative overflow-hidden">
        <div className="z-10">
          <p className="text-secondary font-bold font-h3">{t.number}</p>
        <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-md">{t.heading}</h2>
        <p className="text-body-md font-body-md text-on-surface-variant mb-lg">{t.description}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-secondary/20 no-underline"
          >
            {t.button}
            <ArrowRight size={20} />
          </a>
        </div>
        <div className="relative h-64 md:h-[400px]">
          <div className="absolute inset-0 bg-primary/10 rounded-xl" />
          <Image
            className="w-full h-full object-cover rounded-xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8xagPdUiJ6srXQq5sGQmw81iKRy0I7S-g0L78xGxG00MWyIIXa7Phi7WTTaNXXe66Q2I8n3HRbSRjHmOb4pXHcUJKfApFj6iUenDJCwEvtXCHc8S1KH6EwU_yJUjvqoxqCTEFe4SPw676_nKxdRJ5d-3kdRgIAOxy9WcmVBWxuHS5OR-_CLfTwBinCNnGqVB696drqh-dY_oUq1pnjkt1KTyR0ci-6qvOm3gBJ-uCyshTisQxndwJdeJTdu2NaCn-nM_X1Qp9QWuV"
            alt="Luxurious interior blending Arabic and Kenyan design"
            width={800}
            height={600}
          />
        </div>
      </div>
    </section>
  );
}

function QuoteSection({ t }: { t: { text: string; author: string } }) {
  return (
    <section className="py-xl bg-primary text-on-primary">
      <div className="max-w-4xl mx-auto px-gutter text-center">
        <Quotes size={32} className="text-secondary-fixed mb-md mx-auto" />
        <blockquote className="font-h2 text-xl md:text-2xl lg:text-h2 mb-lg italic">
          {t.text}
        </blockquote>
        <p className="font-label-caps text-label-caps uppercase tracking-widest text-on-primary-container">
          {t.author}
        </p>
      </div>
    </section>
  );
}
