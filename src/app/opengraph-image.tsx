import { ImageResponse } from 'next/og';

export const alt = 'Adityavardhan Jain — Data Analytics Apprentice at Google · AI/ML Engineer & Researcher';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          position: 'relative',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 68px',
          overflow: 'hidden',
          background: '#070b1b',
          color: '#f2f5ff',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '-90px',
            top: '-160px',
            width: '620px',
            height: '620px',
            border: '1px solid rgba(102,216,255,0.28)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '40px',
            top: '-30px',
            width: '360px',
            height: '360px',
            border: '1px solid rgba(177,154,255,0.26)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: '#66d8ff',
            fontSize: '18px',
            letterSpacing: '2px',
          }}
        >
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#66d8ff' }} />
          GOOGLE (gTECH ADS CX) <span style={{ color: '#b19aff' }}>·</span> AI / ML <span style={{ color: '#b19aff' }}>·</span> RESEARCH
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '82px', lineHeight: 1.02 }}>
            Adityavardhan Jain
          </div>
          <div style={{ maxWidth: '820px', color: '#b7c6e4', fontSize: '26px', lineHeight: 1.42 }}>
            Engineering Analyst working on automation &amp; Generative AI at Google · Digital Analytics, Computer Vision &amp; EEG Research · ACM Author &amp; SIH Winner
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(163,184,232,0.24)',
            paddingTop: '20px',
            color: '#9eb0d4',
            fontSize: '16px',
            letterSpacing: '1.5px',
          }}
        >
          <span>ADITYAVARDHANJAIN.VERCEL.APP</span>
          <span style={{ color: '#66d8ff' }}>HYDERABAD, INDIA</span>
        </div>
      </div>
    ),
    size,
  );
}
