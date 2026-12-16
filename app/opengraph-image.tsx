import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The card shown when the site is shared in chats and on social media. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#FFFFFF',
        color: '#1D1D1F',
      }}
    >
      <div style={{ display: 'flex', fontSize: 26, color: '#6E6E73' }}>Beatrice Capule</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, lineHeight: 1.02, letterSpacing: -5 }}>Where technology</div>
        <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, lineHeight: 1.02, letterSpacing: -5 }}>meets creativity.</div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 40, fontWeight: 700, letterSpacing: -1.5, color: '#86868B' }}>
          Software Developer · AI Automation · Digital Creative
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 24, color: '#6E6E73' }}>Portfolio · Philippines</div>
    </div>,
    size,
  );
}
