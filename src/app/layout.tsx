import type { Metadata } from "next";
import LeadModal from "@/components/LeadModal";
import { LeadModalProvider } from "@/context/LeadModalContext";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "Asygnuz | Software y marketing impulsados por IA",
  description:
    "Un equipo impulsado por IA: construimos apps, tiendas virtuales, POS y sistemas de gestión, y los llenamos de clientes con contenido y pauta, más rápido que una agencia tradicional. Clientes: Claudia Uribe, Lumia Odontología, One Star, Café Quindío y Eficacia.",
  keywords: [
    "Growth Engineering B2B",
    "Desarrollo de software y growth",
    "Ingeniería aplicada a las ventas",
    "automatización",
    "CRM",
  ],
  openGraph: {
    title: "Asygnuz | Software y marketing impulsados por IA",
    description:
      "Apps, tiendas, sistemas de gestión, contenido y pauta, hechos por un equipo impulsado por IA.",
    type: "website",
  },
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
        "name": "Asygnuz",
        "url": "https://asygnuz.com",
        "logo": "https://asygnuz.com/logos/AsygnuzLogo1-010.png",
        "description": "Infraestructura de Growth Engineering integrando Software, IA y MarTech.",
        "slogan": "Ingeniería aplicada a las ventas"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "¿Qué es el Growth Engineering y por qué supera al marketing tradicional?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El Growth Engineering une desarrollo de software de alto rendimiento, IA autónoma y estrategias de adquisición técnicas. Supera al marketing tradicional porque no solo genera tráfico, sino que construye la infraestructura tecnológica necesaria para retener, calificar y convertir clientes de forma escalable."
            }
          },
          {
            "@type": "Question",
            "name": "¿Cómo integra Asygnuz tecnología y ventas en un solo sistema?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Construimos arquitecturas web ultrarrápidas (Software Core), implementamos agentes de IA para atención 24/7 (Autonomous AI), y orquestamos campañas de adquisición con tracking avanzado (Growth & MarTech) para crear un embudo unificado."
            }
          },
          {
            "@type": "Question",
            "name": "¿Qué tipo de empresas se benefician de esta infraestructura de crecimiento?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Empresas B2B, Clínicas de Alta Especialidad y Creadores High-Ticket que ya tienen un producto validado pero están perdiendo dinero por culpa de embudos lentos, seguimientos manuales o falta de trazabilidad en su inversión en marketing."
            }
          }
        ]
      }
    ]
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
