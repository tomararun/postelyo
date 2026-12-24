import { ImageResponse } from 'next/og';

export const alt = 'Postelyo · Plan in Notion, publish everywhere';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PLATFORMS: [string, string][] = [
  ['LinkedIn', '#0a66c2'],
  ['X', '#0b0b0f'],
  ['Facebook', '#1877f2'],
  ['Instagram', '#d62976'],
];

/** Social share preview: ink card with the signature gradient glow. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: 'white',
        fontFamily: 'sans-serif',
        background:
          'radial-gradient(60% 70% at 10% 0%, rgba(79,70,229,0.75), transparent), radial-gradient(50% 60% at 95% 10%, rgba(139,92,246,0.6), transparent), radial-gradient(45% 55% at 70% 110%, rgba(255,122,89,0.45), transparent), #0b1020',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: 17,
            background: 'linear-gradient(110deg, #4f46e5, #8b5cf6 45%, #ff7a59 80%, #ffc83d)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          P
        </div>
        <div style={{ fontSize: 36, fontWeight: 600 }}>Postelyo</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          Plan in Notion.
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -3,
            backgroundImage: 'linear-gradient(100deg, #a5b4fc, #c4b5fd 35%, #ffb199 70%, #ffe08a)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Publish everywhere.
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
          {PLATFORMS.map(([name, color]) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 18px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.18)',
                fontSize: 24,
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 4, background: color }} />
              {name}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
