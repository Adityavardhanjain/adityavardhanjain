import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Adityavardhan Jain — AI/ML & Data Analytics. Data Analytics Apprentice at Google.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const bg = '#0b0f17';
const surface = '#131c2e';
const ink = '#eef2f6';
const ink2 = '#a8b4c4';
const ink3 = '#7c8da6';
const line = '#26344d';
const accent = '#f5b041';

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
          background: bg,
          borderTop: `8px solid ${accent}`,
          padding: '64px 72px',
          gap: '64px',
          alignItems: 'center',
          color: ink,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '24px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '20px',
              color: accent,
              letterSpacing: '0.08em',
            }}
          >
            / PORTFOLIO
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '16px',
              fontSize: '72px',
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: '-0.03em',
            }}
          >
            <span>Hi,</span>
            <span style={{ color: accent }}>adi</span>
            <span>here</span>
          </div>
          <div style={{ fontSize: '28px', lineHeight: 1.4, color: ink2, maxWidth: '640px' }}>
            Data Analytics Apprentice at Google (gTech Ads CX) · Engineering, analytics, CX automation, and Agentic AI.
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
            {['InferX', 'WikiCrawl', 'NeuroTetris', 'LinkAdin'].map((name) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  background: surface,
                  border: `1px solid ${line}`,
                  borderRadius: '6px',
                  fontSize: '20px',
                  fontWeight: 500,
                  color: ink,
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: '20px', color: ink3, marginTop: '4px' }}>
            adityavardhanjain.vercel.app · Hyderabad, India
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            padding: '10px',
            background: surface,
            border: `2px solid ${accent}`,
            borderRadius: '14px',
          }}
        >
          <img
            src={portraitSrc}
            alt=""
            width={310}
            height={372}
            style={{ objectFit: 'cover', objectPosition: '50% 18%', borderRadius: '8px' }}
          />
        </div>
      </div>
    ),
    size,
  );
}
