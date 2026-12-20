import type { Metadata, Viewport } from 'next';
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

const title = 'Adityavardhan Jain — AI/ML & Data Analytics';
const description =
  'Data Analytics Apprentice at Google working on automation and Generative AI. Projects in brain-computer interfaces, knowledge graphs and agentic AI; ACM-published author and Smart India Hackathon winner.';

export const viewport: Viewport = {
  themeColor: '#faf7f0',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://adityavardhanjain.vercel.app'),
  title,
  description,
  applicationName: 'Adityavardhan Jain',
  keywords: [
    'Adityavardhan Jain',
    'AI/ML engineer',
    'Data Analytics',
    'Google',
    'Generative AI',
    'Brain-computer interface',
    'Computer vision',
    'Portfolio',
  ],
  alternates: { canonical: '/' },
  authors: [{ name: 'Adityavardhan Jain', url: 'https://adityavardhanjain.vercel.app' }],
  creator: 'Adityavardhan Jain',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/images/portrait.jpg' }],
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: '/',
    siteName: 'Adityavardhan Jain',
    title,
    description,
    firstName: 'Adityavardhan',
    lastName: 'Jain',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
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
      <head />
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
