import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Iris 337 Security Services | Guarding Africa with Excellence",
    template: "%s | Iris 337 Security Services",
  },
  description:
    "Iris 337 Security Services Ltd provides reliable, professional, and technology-driven security guard services, CCTV installation, 24/7 surveillance, and close protection in Ghana and across Africa.",
  keywords: [
    "security company Ghana",
    "security services Ghana",
    "private security company Ghana",
    "security guards Ghana",
    "CCTV installation Ghana",
    "event security Ghana",
    "mobile patrol services Ghana",
    "close protection Ghana",
    "Iris 337",
    "corporate security Africa",
  ],
  authors: [{ name: "Iris 337 Security Services" }],
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "https://www.iris337security.com",
    title: "Iris 337 Security Services | Guarding Africa with Excellence",
    description:
      "Iris 337 Security Services Ltd provides reliable, professional, and technology-driven security services including guards, CCTV, and mobile patrols.",
    siteName: "Iris 337 Security Services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iris 337 Security Services | Guarding Africa with Excellence",
    description:
      "Reliable, professional, and technology-driven security services in Ghana and across Africa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full dark antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground select-none">
        {children}
      </body>
    </html>
  );
}
