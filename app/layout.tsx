import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { categorii, site } from "@/content/site";
import { SITE_URL } from "@/lib";
import { DemoBand, Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/Motion";
import { plain } from "@/components/T";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap", adjustFontFallback: true });
const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700", "800"], variable: "--font-outfit", display: "swap" });

const title = "Școală de șoferi Tecuci — permis auto și moto | Volan Academy (demo)";
const description = "Școală de șoferi Tecuci: permis auto Tecuci (categoria B) și moto (A1, A2, A), cursuri teoretice și ore de conducere, instructori răbdători, program flexibil. Site demonstrativ, firmă fictivă.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: title, template: "%s | Volan Academy, școală de șoferi Tecuci (demo)" },
  description,
  keywords: ["școală de șoferi Tecuci", "permis auto Tecuci", "permis moto Tecuci", "școala de șoferi Galați", "ore de conducere Tecuci"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website", locale: "ro_RO", siteName: "Volan Academy (demo)", title, description, url: "./",
    images: [{ url: "og.jpg", width: 1200, height: 630, alt: "Volan Academy, școală de șoferi Tecuci — site demonstrativ" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["og.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#14213d" };

// schema.org cu datele FICTIVE ale firmei demonstrative.
const school = {
  "@type": "DrivingSchool",
  "@id": SITE_URL + "/#scoala",
  name: site.nume,
  description: "Site demonstrativ realizat de Manotek pentru o firmă fictivă. " + site.descriere,
  url: SITE_URL + "/",
  image: SITE_URL + "/og.jpg",
  logo: SITE_URL + "/icon.svg",
  telephone: site.telefon.afisat,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.adresa.strada, addressLocality: site.adresa.localitate, addressRegion: site.adresa.judet, addressCountry: site.adresa.tara },
  geo: { "@type": "GeoCoordinates", latitude: 45.8667, longitude: 27.4167 },
  areaServed: { "@type": "City", name: "Tecuci" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
};
const courses = categorii.filter((c) => c.disponibila).map((c) => ({
  "@type": "Course",
  name: `Curs permis categoria ${c.id} — ${c.titlu}`,
  description: `${c.ce} Vârsta minimă: ${c.varsta}.`,
  inLanguage: "ro",
  provider: { "@id": SITE_URL + "/#scoala" },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", location: "Tecuci" },
  ...(/\d/.test(c.pret) ? { offers: { "@type": "Offer", category: "Paid", priceCurrency: "RON", price: plain(c.pret).split("–")[0].replace(/\D/g, "") } } : {}),
}));
const jsonLd = { "@context": "https://schema.org", "@graph": [school, ...courses] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <DemoBand />
        <Header />
        <MotionRoot>
          <main id="continut" tabIndex={-1} className="outline-none">{children}</main>
        </MotionRoot>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
