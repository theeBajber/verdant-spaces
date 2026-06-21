import Link from "next/link";

interface FooterDict {
  portfolio: string;
  inquiries: string;
  privacyPolicy: string;
  copyright: string;
}

const footerLinks: { href: string; key: keyof FooterDict }[] = [
  { href: "/portfolio", key: "portfolio" },
  { href: "/contact", key: "inquiries" },
  { href: "#", key: "privacyPolicy" },
];

export function Footer({ t }: { t: FooterDict }) {
  return (
    <footer className="bg-surface-container border-t-[0.5px] border-secondary/20 w-full py-16">
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-h3 text-h3 text-primary mb-4">Verdant Spaces</p>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            {t.copyright}
          </p>
        </div>
        <nav className="flex flex-wrap gap-8 justify-start md:justify-end">
          {footerLinks.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className="font-label-caps text-label-caps text-on-surface-variant no-underline hover:text-secondary transition-colors uppercase"
            >
              {t[key]}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
