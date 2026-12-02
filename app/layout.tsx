import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fde047",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL
      ? process.env.NEXT_PUBLIC_SITE_URL
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"
  ),
  title: "ALI ALATAS // Neo-Brutalist Portfolio & Engineer",
  description:
    "Personal Neo-Brutalist portfolio of Ali Alatas, Computer Engineering Student at UNNES (2024), Software Engineer, and Creative UI/UX Designer.",
  keywords: [
    "Ali Alatas",
    "Portfolio",
    "Computer Engineering",
    "Teknik Komputer UNNES",
    "Software Engineer",
    "UI/UX Designer",
    "Next.js",
    "C++",
    "ASMARA",
    "ShareNDrop",
    "Virtual Tour ID",
  ],
  authors: [{ name: "Ali Alatas", url: "https://www.linkedin.com/in/ali-alatas-a782a4338/" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    title: "ALI ALATAS // Computer Engineering & Creative Software Portfolio",
    description:
      "Explore interactive engineering case studies (ASMARA, ShareNDrop, Virtual Tour ID), CLI Terminal, verified credentials, and ATS resume of Ali Alatas.",
    siteName: "Ali Alatas Portfolio",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "ALI ALATAS - Computer Engineering & Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALI ALATAS // Neo-Brutalist Portfolio & Engineer",
    description:
      "Computer Engineering at UNNES, Software Development (C/C++, Next.js, WebRTC, Three.js), and Creative UI/UX Design.",
    images: ["/og-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${jakarta.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="theme-yellow font-sans antialiased bg-grid-pattern selection:bg-[#fde047] selection:text-black transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
