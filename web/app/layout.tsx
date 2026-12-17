import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { cookies, headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import "./styles/tokens.css";
import "./globals.css";
import "./styles/frame.css";
import "./styles/transition.css";
import { Providers } from "./providers";
import SiteBand from "@/components/layout/frame/SiteBand";
import SiteFooter from "@/components/layout/frame/SiteFooter";
import SiteNav from "@/components/layout/frame/SiteNav";
import TransitionPilot from "@/components/layout/frame/TransitionPilot";
import {
  LOCALE_COOKIE,
  detectLocaleFromAcceptLanguage,
  isLocale,
} from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/dictionaries";
import SmoothScroll from "@/components/common/SmoothScroll";
import RevealObserver from "@/components/common/Reveal";
import Preloader from "@/components/common/Preloader";
import { getProjects } from "@/lib/projects/getProjects";
import { getSiteContent } from "@/lib/content/getSiteContent";
import { mergeSiteContent } from "@/lib/content/merge";
import { pick } from "@/lib/content/localize";
import type { SiteContent } from "@/lib/content/types";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

// Polices de la direction (DESIGN.md, spec 0001). Archivo porte les titres, à la largeur
// 62 % de son axe wdth : les métriques d'Arial ne peuvent pas l'imiter, d'où un repli
// condensé (fontFamily.display) plutôt qu'un ajustement automatique.
const archivo = Archivo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  adjustFontFallback: false,
});

// General Sans est téléchargée avant chaque build par scripts/polices.mjs : sa licence
// interdit de la versionner dans ce dépôt public.
const generalSans = localFont({
  src: "./fonts/fontshare/GeneralSans-Variable.woff2",
  weight: "200 700",
  variable: "--font-general-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const SITE_URL = "https://jmk-portfolio.vercel.app";

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jean-Marc Koffi · Développeur Front-End",
    template: "%s | Jean-Marc Koffi",
  },
  description:
    "Développeur front-end à Abidjan. Interfaces performantes, accessibles, optimisées SEO. Architectures modernes, pour des produits qui durent.",
  keywords: [
    "Jean-Marc Koffi",
    "développeur front-end",
    "frontend developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Abidjan",
    "France",
    "Canada",
    "remote",
    "freelance",
    "e-commerce",
    "institutionnel",
    "fintech",
  ],
  authors: [{ name: "Jean-Marc Koffi" }],
  creator: "Jean-Marc Koffi",
  alternates: {
    canonical: "/",
    languages: { fr: "/", en: "/" },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    title: "Jean-Marc Koffi · Développeur Front-End",
    description:
      "Interfaces performantes et accessibles, architectures modernes : fintech, agences, institutions.",
    siteName: "Jean-Marc Koffi · Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jean-Marc Koffi · Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jean-Marc Koffi · Développeur Front-End",
    description:
      "Interfaces performantes et accessibles, architectures modernes.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

// Title, description and share image come from Sanity (site settings),
// with the values above as fallback.
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = mergeSiteContent(await getSiteContent());
  const title = pick(settings.seoTitle, "fr");
  const description = pick(settings.seoDescription, "fr");
  const images = settings.ogImage
    ? [{ url: settings.ogImage, width: 1200, height: 630, alt: title }]
    : baseMetadata.openGraph?.images;

  return {
    ...baseMetadata,
    title: { default: title, template: "%s | Jean-Marc Koffi" },
    description,
    openGraph: { ...baseMetadata.openGraph, title, description, images },
    twitter: {
      ...baseMetadata.twitter,
      title,
      description,
      ...(settings.ogImage ? { images: [settings.ogImage] } : {}),
    },
  };
}

export const viewport: Viewport = {
  // Token `background` de DESIGN.md.
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const buildJsonLd = ({ settings, experiences }: SiteContent) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Jean-Marc Koffi",
      alternateName: "Jean-Marc Koffi",
      jobTitle: "Développeur Front-End",
      url: SITE_URL,
      email: `mailto:${settings.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Abidjan",
        addressCountry: "CI",
      },
      worksFor: {
        "@type": "Organization",
        name: experiences[0]?.company ?? "Inexa",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Clean Architecture",
        "Hexagonal Architecture",
        "Accessibility (WCAG)",
        "Performance & SEO",
      ],
      sameAs: settings.socialLinks
        .map((l) => l.url)
        .filter((url) => !url.startsWith("https://wa.me")),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Jean-Marc Koffi · Portfolio",
      inLanguage: ["fr", "en"],
      author: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#webpage`,
      url: SITE_URL,
      name: "Jean-Marc Koffi · Développeur Front-End",
      inLanguage: ["fr", "en"],
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: { "@id": `${SITE_URL}#person` },
    },
  ],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [cookieStore, projects, cmsContent] = await Promise.all([
    cookies(),
    getProjects(),
    getSiteContent(),
  ]);
  const content = mergeSiteContent(cmsContent);
  const cookieValue = cookieStore.get(LOCALE_COOKIE)?.value;

  let initialLocale: Locale;
  if (isLocale(cookieValue)) {
    initialLocale = cookieValue;
  } else {
    const headerStore = await headers();
    initialLocale = detectLocaleFromAcceptLanguage(
      headerStore.get("accept-language"),
    );
  }

  return (
    <html
      lang={initialLocale}
      className={`${geist.variable} ${plusJakarta.variable} ${archivo.variable} ${generalSans.variable} antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Runs before hydration: marks <html> so CSS can hide the
            preloader instantly on return visits: no hero flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (sessionStorage.getItem('jmk-preloaded') === '1' ||
                    matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  document.documentElement.classList.add('jmk-preloaded');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(content)) }}
        />
      </head>
      <body className="font-sans">
        <a href="#main-content" className="site-skip-link type-action">
          {initialLocale === "en"
            ? "Skip to main content"
            : "Aller au contenu principal"}
        </a>
        <Providers initialLocale={initialLocale} projects={projects} content={content}>
          <Preloader />
          <SmoothScroll />
          <RevealObserver />
          {/* La navigation, fixe, passe en premier au clavier. La page est une pile
              de cartes sur le fond noir (DESIGN.md, « Layout ») : la bande, le
              contenu dans sa carte, le pied de page. */}
          {/* Le pilote de la transition passe avant la page : ses effets de mise
              en page s'exécutent avant ceux de la page qui arrive (spec 0002). */}
          <TransitionPilot />
          <SiteNav />
          <div className="site-page">
            <SiteBand />
            <main id="main-content" className="site-card">
              {children}
              <Analytics />
            </main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
