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

const title = 'Adityavardhan Jain — AI/ML & Data Analytics';
const description =
  'Engineering Analyst (Data Analytics Apprentice) at Google (gTech Ads CX) contributing to Adtech troubleshooting, CX automation, and Agentic AI. ACM-published author, SIH Winner, and Anthropic Certified AI Architect.';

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
