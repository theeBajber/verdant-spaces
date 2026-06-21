import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Noto_Serif, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Chatbot } from "@/components/Chatbot";
import { getDictionary } from "@/lib/translations";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-noto-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Verdant Spaces | Where Heritage Meets Home",
  description:
    "Bespoke real estate and interior design bridging Arabic elegance with Kenyan warmth. Discover the modern oasis curated for the refined life.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = cookieStore.get("locale")?.value ?? "en";
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir="ltr"
      className={`${notoSerif.variable} ${manrope.variable}`}
    >
      <body className="bg-surface text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container">
        <Header t={dict.header} locale={locale} />
        <main>{children}</main>
        <Footer t={dict.footer} />
        <Chatbot t={dict.whatsApp} />
      </body>
    </html>
  );
}
