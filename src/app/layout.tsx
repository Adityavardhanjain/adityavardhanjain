import type { Metadata } from 'next';
import { Source_Serif_4, Instrument_Sans } from 'next/font/google';
import './globals.css';

const sourceSerif = Source_Serif_4({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://adityavardhanjain.vercel.app'),
  title: 'Adityavardhan Jain — AI/ML & Data Analytics',
  description:
    'Data Analytics Apprentice at Google working on automation and Generative AI projects, with experience in digital analytics, computer vision, and EEG research.',
  alternates: { canonical: '/' },
  authors: [{ name: 'Adityavardhan Jain' }],
  creator: 'Adityavardhan Jain',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Adityavardhan Jain',
    title: 'Adityavardhan Jain — AI/ML & Data Analytics',
    description:
      'Data Analytics Apprentice at Google working on automation and Generative AI projects, with experience in digital analytics, computer vision, and EEG research.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Adityavardhan Jain — AI/ML & Data Analytics',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adityavardhan Jain — AI/ML & Data Analytics',
    description:
      'Data Analytics Apprentice at Google working on automation and Generative AI projects.',
    images: ['/opengraph-image'],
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
    <html lang="en" className={`${sourceSerif.variable} ${instrumentSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Adityavardhan Jain',
              url: 'https://adityavardhanjain.vercel.app',
              email: 'mailto:jainadityavardhan@gmail.com',
              jobTitle: 'Data Analytics Apprentice (Engineering Analyst)',
              worksFor: { '@type': 'Organization', name: 'Google' },
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Indore Institute of Science and Technology',
              },
              sameAs: [
                'https://github.com/adityavardhanjain',
                'https://linkedin.com/in/adityavardhanjain',
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
