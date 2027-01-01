import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrumentSans = Instrument_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const SITE_URL = 'https://adityavardhanjain.vercel.app';
const title = 'Adityavardhan Jain — Data Analytics & AI/ML at Google';
const description =
  'Official portfolio of Adityavardhan Jain (Adi Jain) — Data Analytics Apprentice at Google (gTech Ads CX) contributing to engineering, analytics, Adtech troubleshooting, CX automation, and Agentic AI. ACM-published author and Smart India Hackathon Winner.';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f17' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: '%s | Adityavardhan Jain',
  },
  description,
  applicationName: 'Adityavardhan Jain',
  category: 'technology',
  keywords: [
    'Adityavardhan Jain',
    'Adi Jain',
    'Adityavardhan Jain Google',
    'Adityavardhan Jain portfolio',
    'Adityavardhan Jain AI ML',
    'Adityavardhan Jain IIST',
    'Data Analytics Apprentice Google',
    'Agentic AI',
    'InferX',
    'WikiCrawl',
    'NeuroTetris',
    'LinkAdin',
  ],
  alternates: { canonical: SITE_URL },
  authors: [{ name: 'Adityavardhan Jain', url: SITE_URL }],
  creator: 'Adityavardhan Jain',
  publisher: 'Adityavardhan Jain',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/images/portrait.jpg' }],
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Adityavardhan Jain',
    title,
    description,
    firstName: 'Adityavardhan',
    lastName: 'Jain',
    username: 'adityavardhanjain',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Adityavardhan Jain',
      alternateName: ['Adi Jain', 'Adityavardhan Jain Portfolio'],
      description,
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Adityavardhan Jain',
      givenName: 'Adityavardhan',
      familyName: 'Jain',
      alternateName: ['Adi Jain', 'Adityavardhan'],
      url: SITE_URL,
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/portrait.jpg`,
        caption: 'Adityavardhan Jain',
      },
      email: 'mailto:jainadityavardhan@gmail.com',
      jobTitle: 'Data Analytics Apprentice',
      description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'Google',
        url: 'https://about.google',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Indore Institute of Science and Technology',
      },
      knowsAbout: [
        'Data Analytics',
        'Agentic AI',
        'Generative AI',
        'Machine Learning',
        'Computer Vision',
        'Brain-Computer Interfaces',
        'Natural Language to SQL (NL2SQL)',
        'LLM Inference Systems',
        'Python',
        'Rust',
        'SQL',
        'BigQuery',
        'Next.js',
        'TypeScript',
      ],
      award: [
        'Winner, Smart India Hackathon 2023 (Software)',
        'Best Paper Award, ACET-25',
        'Spot Award, Tatvic Analytics',
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Claude Certified Architect – Foundations (CCAR-F)',
          recognizedBy: { '@type': 'Organization', name: 'Anthropic' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Google Advanced Data Analytics Professional Certificate',
          recognizedBy: { '@type': 'Organization', name: 'Google' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Google AI Professional Certificate',
          recognizedBy: { '@type': 'Organization', name: 'Google' },
        },
      ],
      sameAs: [
        'https://github.com/adityavardhanjain',
        'https://www.linkedin.com/in/adityavardhanjain',
        'https://dl.acm.org/doi/10.1145/3793449.3793517',
        'https://wiki-crawl.vercel.app',
        'https://link-adin.vercel.app/showcase',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('adi_theme');if(t==='dark'){document.documentElement.dataset.theme='dark';}}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </body>
    </html>
  );
}
