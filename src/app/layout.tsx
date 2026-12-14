import type { Metadata, Viewport } from "next";
import LeadModal from "@/components/LeadModal";
import { LeadModalProvider } from "@/context/LeadModalContext";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const SITE_URL = "https://www.asygnuz.com";
const TITLE = "Asygnuz | Software y marketing impulsados por IA";
const DESCRIPTION =
  "Un equipo impulsado por IA: construimos apps, tiendas virtuales, POS y sistemas de gestión, y los llenamos de clientes con contenido y pauta, más rápido que una agencia tradicional.";
const SHARE_DESCRIPTION =
  "Apps, tiendas, sistemas de gestión, contenido y pauta, hechos por un equipo impulsado por IA. Clientes: Claudia Uribe, Lumia, One Star, Café Quindío y Eficacia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Asygnuz",
  },
  description: DESCRIPTION,
  applicationName: "Asygnuz",
  keywords: [
    "agencia de desarrollo de software con IA",
    "desarrollo de software Colombia",
    "marketing digital con IA",
    "desarrollo de apps a la medida",
    "tiendas virtuales",
    "sistema POS",
    "sistemas de gestión",
    "automatizaciones n8n",
    "producción de contenido y video",
    "pauta en Meta y Google",
  ],
  authors: [{ name: "Asygnuz Ingeniería", url: SITE_URL }],
  creator: "Asygnuz Ingeniería",
  publisher: "Asygnuz Ingeniería",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Asygnuz",
    locale: "es_CO",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Asygnuz: software y marketing impulsados por IA, a otra velocidad.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfd",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Asygnuz",
        "legalName": "Asygnuz Ingeniería",
        "url": SITE_URL,
        "logo": `${SITE_URL}/logos/AsygnuzLogo1-010.png`,
        "image": `${SITE_URL}/og.jpg`,
        "description": DESCRIPTION,
        "slogan": "Software y marketing impulsados por IA, a otra velocidad.",
        "areaServed": "CO",
        "knowsAbout": [
          "Desarrollo de software",
          "Inteligencia artificial",
          "Marketing digital",
          "Automatización",
          "Producción de video",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Asygnuz",
        "inLanguage": "es-CO",
        "publisher": { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué hace Asygnuz?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Construimos apps, tiendas virtuales, sistemas POS y sistemas de gestión, y los llenamos de clientes con contenido, video y pauta en Meta y Google. Un mismo equipo responde por el software y el marketing.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Cómo usa Asygnuz la inteligencia artificial?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Trabajamos con agentes de IA en cada paso: escriben, revisan y prueban código con nuestros ingenieros, asisten la edición de video, color y música, y automatizan el seguimiento de cada lead. Por eso entregamos mucho más rápido que una agencia tradicional.",
            },
          },
          {
            "@type": "Question",
            "name": "¿Con qué empresas ha trabajado Asygnuz?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Claudia Uribe, Lumia Odontología, One Star, Café Quindío y Eficacia, en desarrollo de software, marketing o ambos.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="es" className={cn("dark scroll-smooth", "font-sans", geist.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white antialiased">
        <LeadModalProvider>
          {children}
          <LeadModal />
        </LeadModalProvider>
        <Toaster theme="dark" richColors position="top-right" />
      </body>
    </html>
  );
}
