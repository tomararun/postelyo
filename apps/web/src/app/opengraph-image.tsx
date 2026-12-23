import { ImageResponse } from 'next/og';

export const alt = 'Postelyo · Plan in Notion, publish everywhere';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ROWS: [string, string, string, string][] = [
  ['08:00', 'How we write in our brand voice', 'LinkedIn', 'Published'],
  ['09:00', 'Three lessons from 100 posts', 'X', 'Scheduled'],
  ['11:30', 'We’re hiring: a support lead', 'Instagram', 'Scheduled'],
];

/** Social share preview: the station board in miniature. Shown when a Postelyo link is posted. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#0d2240',
        color: 'white',
        fontFamily: 'sans-serif',
        padding: '56px 64px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            width: 52,
            height: 52,
            background: '#ffcc00',
            color: '#0d2240',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          P
        </div>
        <div style={{ fontSize: 34, fontWeight: 700 }}>Postelyo</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 44 }}>
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.02 }}>Plan in Notion.</div>
        <div style={{ display: 'flex', fontSize: 70, fontWeight: 800, lineHeight: 1.02 }}>
          Departs&nbsp;
          <span style={{ background: '#ffcc00', color: '#0d2240', padding: '0 12px' }}>
            on time
          </span>
          , exactly once.
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: 'auto',
          borderTop: '4px solid #ffcc00',
        }}
      >
        {ROWS.map(([t, post, platform, status]) => (
          <div
            key={t}
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 26,
              padding: '12px 0',
              borderBottom: '1px solid #27446f',
            }}
          >
            <span style={{ width: 110, color: '#ffcc00', fontWeight: 700 }}>{t}</span>
            <span style={{ flex: 1 }}>{post}</span>
            <span style={{ width: 200, color: '#d6e0ee' }}>{platform}</span>
            <span
              style={{
                width: 180,
                color: status === 'Published' ? '#8fe3a2' : 'white',
                fontWeight: 700,
              }}
            >
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
