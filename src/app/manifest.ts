import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Adityavardhan Jain — Data Analytics & AI/ML',
    short_name: 'Adityavardhan Jain',
    description:
      'Official portfolio of Adityavardhan Jain, Data Analytics Apprentice at Google (gTech Ads CX), ACM-published author, and AI/ML builder.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f5f0',
    theme_color: '#f7f5f0',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/images/portrait.jpg',
        sizes: '400x400',
        type: 'image/jpeg',
      },
    ],
  };
}
