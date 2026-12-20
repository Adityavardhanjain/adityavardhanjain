import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Adityavardhan Jain — AI/ML & Data Analytics. Data Analytics Apprentice at Google.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Colours mirror the site tokens (neutral hue 85, accent hue 255) as hex,
// because the OG renderer does not support oklch().
const paper = '#faf7f0';
const surface = '#f1ece2';
const ink = '#24211c';
const ink2 = '#4d4840';
const ink3 = '#6c665c';
const line = '#d9d2c3';
const accent = '#1f4f8a';
const accentDeep = '#152c4d';

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), 'public/images/portrait.jpg'));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          background: paper,
          borderTop: `10px solid ${accent}`,
          padding: '64px 72px',
          gap: '64px',
          alignItems: 'center',
          color: ink,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '26px' }}>
          <div
            style={{
              display: 'flex',
              width: '58px',
              height: '58px',
              alignItems: 'center',
              justifyContent: 'center',
              border: `2px solid ${ink}`,
              boxShadow: `4px 4px 0 ${accent}`,
              fontFamily: 'Georgia, serif',
              fontSize: '26px',
              fontWeight: 600,
            }}
          >
            AJ
          </div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '78px', lineHeight: 1.02, fontWeight: 600 }}>
            Adityavardhan Jain
          </div>
          <div style={{ width: '72px', height: '5px', background: accent }} />
          <div style={{ fontSize: '30px', lineHeight: 1.4, color: ink2, maxWidth: '640px' }}>
            Data Analytics Apprentice at Google, working on automation and Generative AI.
          </div>
          <div style={{ display: 'flex', gap: '14px', marginTop: '6px' }}>
            {['NeuroTetris', 'WikiCrawl', 'LinkAdin'].map((name) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  background: surface,
                  border: `1px solid ${line}`,
                  fontSize: '22px',
                  fontWeight: 500,
                  color: ink,
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: '22px', color: ink3, marginTop: '4px' }}>
            adityavardhanjain.vercel.app · Hyderabad, India
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            padding: '10px',
            background: paper,
            border: `2px solid ${ink}`,
            boxShadow: `10px 10px 0 ${accentDeep}`,
          }}
        >
          <img
            src={portraitSrc}
            alt=""
            width={320}
            height={384}
            style={{ objectFit: 'cover', objectPosition: '50% 18%' }}
          />
        </div>
      </div>
    ),
    size,
  );
}
