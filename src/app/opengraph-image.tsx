import { ImageResponse } from 'next/og';

export const alt = 'Adityavardhan Jain — AI/ML & Data Analytics';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          background: '#faf9f6',
          color: '#181816',
          borderTop: '8px solid #1d4e89',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: '20px',
            color: '#1d4e89',
            fontWeight: 600,
          }}
        >
          Adityavardhan Jain
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '72px',
              lineHeight: 1.08,
              color: '#181816',
            }}
          >
            AI/ML, Data Analytics &amp; Research
          </div>
          <div
            style={{
              maxWidth: '900px',
              color: '#4a4842',
              fontSize: '27px',
              lineHeight: 1.45,
            }}
          >
            Data Analytics Apprentice at Google working on automation and Generative AI projects.
            ACM-published author and Smart India Hackathon winner.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #e2dfd7',
            paddingTop: '22px',
            color: '#66635b',
            fontSize: '20px',
          }}
        >
          <span>adityavardhanjain.vercel.app</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    ),
    size,
  );
}
