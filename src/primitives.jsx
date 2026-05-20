// Primitives shared across the landing page.
// Loaded after ds/components.jsx — PunchBtn, Pill, Eyebrow already on window.

const { useState, useRef, useEffect } = React;

// ---------- Arrow icons ----------
const LpArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const LpArrowDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const LpCheck = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const LpDash = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M4 8h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);
const LpChev = ({ size = 12, dir = 'right' }) => {
  const rot = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// ---------- Wordmark ----------
function PunchWordmark({ inverted = false, height = 26 }) {
  return (
    <img
      src="ds/assets/punch-wordmark.png"
      alt="Punch!"
      style={{
        height, display: 'block',
        filter: inverted ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  );
}

// ---------- Brand button (wraps PunchBtn but lets us use spans cleanly) ----------
// already have PunchBtn — re-export under nicer name
const LpBtn = window.PunchBtn;

// ---------- Plus button for connecting steps ----------
function LpStepConnector({ vertical = false }) {
  if (vertical) {
    return (
      <div aria-hidden="true" style={{
        height: 36, width: 1, background: 'var(--border-1)',
        position: 'relative', margin: '0 auto',
      }}>
        <span style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'var(--bg-surface)', border: '1px solid var(--border-1)',
          borderRadius: 999, width: 26, height: 26,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--fg-3)',
        }}>
          <LpChev dir="down" />
        </span>
      </div>
    );
  }
  return (
    <div aria-hidden="true" style={{
      height: 1, flex: 1, background: 'var(--border-1)',
      position: 'relative', minWidth: 24,
    }}>
      <span style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        background: 'var(--bg-surface)', border: '1px solid var(--border-1)',
        borderRadius: 999, width: 26, height: 26,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--fg-3)',
      }}>
        <LpChev dir="right" />
      </span>
    </div>
  );
}

// ---------- Tiny product mark used in the hero 3-step graphic ----------
// HotSauce: a flame/dot mark on a dark surface
function HotSauceMark({ size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 8,
      background: 'var(--pnch-pi-ink)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flex: '0 0 auto',
    }}>
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2c0 4-4 5-4 9a4 4 0 008 0c0-1.5-.5-2.5-1.5-3.5C12 6.5 13 4 12 2z"
          fill="#FF6600"
        />
        <circle cx="12" cy="16" r="2" fill="#FFDFCF" />
      </svg>
    </div>
  );
}
// ORBIT: a circle with orbiting dot
function OrbitMark({ size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 8,
      background: 'var(--pnch-blue-50)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flex: '0 0 auto',
    }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="12" rx="9" ry="4" stroke="#4974FF" strokeWidth="1.5" transform="rotate(-25 12 12)"/>
        <circle cx="19" cy="9" r="2.5" fill="#4974FF"/>
        <circle cx="12" cy="12" r="2.5" fill="#3655C0"/>
      </svg>
    </div>
  );
}
// Human SDR avatar mark
function SdrAvatarMark({ size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 8,
      background: 'var(--pnch-orange-100)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flex: '0 0 auto',
    }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="9" r="4" fill="#EB5400"/>
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" fill="#EB5400"/>
      </svg>
    </div>
  );
}

// ---------- Reusable signal/anti-pattern card ----------
function LpCard({ children, padding = 24, style }) {
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-1)',
      borderRadius: 20,
      padding,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ---------- Sentence-spacing helper ----------
function LpEyebrow({ children, onDark = false, accent = false, style }) {
  const cls = ['lp-eyebrow'];
  if (onDark) cls.push('lp-eyebrow--on-dark');
  if (accent) cls.push('lp-eyebrow--accent');
  return <div className={cls.join(' ')} style={style}>{children}</div>;
}

Object.assign(window, {
  LpArrowRight, LpArrowDown, LpCheck, LpDash, LpChev,
  PunchWordmark, LpBtn, LpStepConnector,
  HotSauceMark, OrbitMark, SdrAvatarMark,
  LpCard, LpEyebrow,
});
