import type { Metadata } from "next";
import { Source_Serif_4, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./cosmos.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adityavardhanjain.vercel.app"),
  title: "Adityavardhan Jain — Data Analytics Apprentice at Google · AI/ML Engineer & Researcher",
  description:
    "Data Analytics Apprentice at Google working as an Engineering Analyst in the Customer Experience Team on automation and Generative AI projects, with experience in digital analytics, computer vision, and EEG research. ACM-published author and SIH Winner.",
  alternates: { canonical: "/" },
  keywords: [
    "Adityavardhan Jain",
    "Data Analytics Apprentice",
    "Google",
    "Engineering Analyst",
    "Generative AI",
    "Agentic AI",
    "AI/ML Engineer",
    "Computer Vision",
    "Brain-Computer Interfaces",
    "ACM Author",
  ],
  authors: [{ name: "Adityavardhan Jain" }],
  creator: "Adityavardhan Jain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Adityavardhan Jain Portfolio",
    title: "Adityavardhan Jain — Data Analytics Apprentice at Google · AI/ML Engineer & Researcher",
    description:
      "Working on automation and Generative AI at Google (gTech Ads CX), with applied depth across digital analytics, computer vision, and EEG research.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Adityavardhan Jain — Google · AI / ML · Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adityavardhan Jain — Data Analytics Apprentice at Google · AI/ML Engineer",
    description:
      "Automation & Generative AI at Google · Digital Analytics, Computer Vision & EEG Research · ACM Author & SIH Winner.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Adityavardhan Jain",
              url: "https://adityavardhanjain.vercel.app",
              email: "mailto:jainadityavardhan@gmail.com",
              telephone: "+91-83199-63737",
              jobTitle: "Data Analytics Apprentice (Engineering Analyst)",
              worksFor: { "@type": "Organization", name: "Google" },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Indore Institute of Science and Technology",
              },
              sameAs: [
                "https://github.com/adityavardhanjain",
                "https://linkedin.com/in/adityavardhanjain",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
