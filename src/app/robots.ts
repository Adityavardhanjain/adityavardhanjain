import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'anthropic-ai',
          'Applebot-Extended',
          'Bingbot',
          '*',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://adityavardhanjain.vercel.app/sitemap.xml',
    host: 'https://adityavardhanjain.vercel.app',
  };
}
