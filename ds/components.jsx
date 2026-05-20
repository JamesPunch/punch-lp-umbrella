// Punch! UI Kit — website primitives
// Shared React components used across Punch! landing pages.
// Load AFTER react + react-dom + babel, BEFORE your page script.

const { useState } = React;

// ---------- Arrow icon used by buttons ----------
const ArrowSvg = () => (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ---------- Button ----------
// variant: 'dark' (default) | 'light'
// size: 'md' (default) | 'sm'
function PunchBtn({ children, variant = 'dark', size = 'md', href, onClick, className = '', style }) {
  const cls = [
    'pnch-btn',
    variant === 'light' ? 'is-alt' : '',
    size === 'sm' ? 'is-sm' : '',
    className,
  ].filter(Boolean).join(' ');
  const inner = (
    <>
      {children}
      <span className="pnch-btn__icon"><ArrowSvg /></span>
    </>
  );
  if (href) return <a href={href} className={cls} style={style} onClick={onClick}>{inner}</a>;
  return <button className={cls} style={style} onClick={onClick}>{inner}</button>;
}

// ---------- Eyebrow ----------
function Eyebrow({ children, onDark, style }) {
  return (
    <div className="eyebrow" style={{ color: onDark ? 'var(--fg-on-inverse-2)' : undefined, ...style }}>
      {children}
    </div>
  );
}

// ---------- Pill ----------
function Pill({ children, icon, onDark }) {
  return (
    <span className={`pnch-pill ${onDark ? 'on-dark' : ''}`}>
      {icon ? <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span> : null}
      {children}
    </span>
  );
}

// ---------- Section wrapper ----------
// tone: 'light' (default), 'dark', 'page' (warm off-white)
function Section({ children, tone = 'page', bleed = false, style, ...rest }) {
  const bg = tone === 'dark' ? 'var(--bg-inverse)' : tone === 'light' ? 'var(--bg-surface)' : 'var(--bg-page)';
  const color = tone === 'dark' ? 'var(--fg-on-inverse)' : 'var(--fg-1)';
  return (
    <section
      {...rest}
      style={{
        background: bg,
        color,
        padding: bleed ? '0' : 'clamp(4rem, 9vw, 8rem) clamp(1.5rem, 4vw, 2.5rem)',
        ...style,
      }}
    >
      {bleed ? children : <div style={{ maxWidth: 1280, margin: '0 auto' }}>{children}</div>}
    </section>
  );
}

// ---------- Nav ----------
function PunchNav({ cta = 'Book discovery call' }) {
  return (
    <div style={{
      position: 'sticky', top: 16, zIndex: 50,
      padding: '0 clamp(1rem, 3vw, 2rem)',
      pointerEvents: 'none',
    }}>
      <nav style={{
        maxWidth: 1280, margin: '0 auto',
        borderRadius: 999,
        background: 'rgba(50,49,49,0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: 'white',
        display: 'flex', alignItems: 'center',
        padding: '8px 8px 8px 24px',
        gap: 24,
        pointerEvents: 'auto',
      }}>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none', fontSize: 20, fontWeight: 500 }}>Punch!</a>
        <div style={{ display: 'flex', gap: 20, fontSize: 14, marginLeft: 'auto', marginRight: 16, opacity: 0.85 }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Platform</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Method</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Customers</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Resources</a>
        </div>
        <PunchBtn variant="light" size="sm">{cta}</PunchBtn>
      </nav>
    </div>
  );
}

// ---------- Hero ----------
function PunchHero({ eyebrow, title, lede, primaryCta = 'Book discovery call', secondaryCta = 'See the method', image }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
      gap: 'clamp(2rem, 4vw, 4rem)', alignItems: 'center',
    }}>
      <div>
        {eyebrow ? <Eyebrow style={{ marginBottom: 24 }}>{eyebrow}</Eyebrow> : null}
        <h1 className="h-display" style={{ margin: 0 }}>{title}</h1>
        {lede ? (
          <p className="body-lg" style={{ color: 'var(--fg-2)', marginTop: 24, maxWidth: 560 }}>{lede}</p>
        ) : null}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 32 }}>
          <PunchBtn>{primaryCta}</PunchBtn>
          {secondaryCta ? (
            <a href="#" style={{ color: 'var(--fg-2)', fontSize: 15, textDecoration: 'none' }}>
              {secondaryCta} →
            </a>
          ) : null}
        </div>
      </div>
      {image ? (
        <div style={{
          aspectRatio: '1/1', borderRadius: 24, overflow: 'hidden',
          background: 'var(--pnch-neutral-200)',
        }}>
          <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ) : null}
    </div>
  );
}

// ---------- Stat marquee ----------
// stats: [{ big, label, tone: 'dark'|'light'|'grad'|'accent' }]
function StatMarquee({ stats, cols = 4 }) {
  const toneStyle = {
    dark: { background: 'var(--pnch-black-900)', color: 'white' },
    light: { background: 'var(--bg-surface)', color: 'var(--fg-1)', border: '1px solid var(--border-1)' },
    grad: { background: 'var(--pnch-gradient-soft)', color: 'var(--fg-1)' },
    accent: { background: 'var(--pnch-orange-500)', color: 'white' },
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
      {stats.map((s, i) => (
        <div key={i} style={{
          padding: 28, borderRadius: 20, aspectRatio: '1',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          ...toneStyle[s.tone || 'light'],
        }}>
          <div style={{
            fontSize: 'clamp(3rem, 4.5vw, 4rem)', lineHeight: 0.95, letterSpacing: '-0.035em',
            fontWeight: 400, fontVariantNumeric: 'tabular-nums',
          }}>{s.big}</div>
          <div style={{ fontSize: 14, opacity: 0.85, maxWidth: '85%' }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ---------- Feature grid ----------
// items: [{ icon, title, body, tone: 'orange'|'blue'|'neutral' }]
function FeatureGrid({ items }) {
  const iconToneBg = {
    orange: 'var(--pnch-orange-100)',
    blue: 'var(--pnch-blue-50)',
    neutral: 'var(--pnch-neutral-200)',
  };
  const iconToneFg = {
    orange: 'var(--pnch-orange-600)',
    blue: 'var(--pnch-blue-600)',
    neutral: 'var(--pnch-black-900)',
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, 1fr)`, gap: 16 }}>
      {items.map((it, i) => (
        <div key={i} style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-1)',
          borderRadius: 24, padding: 28,
          display: 'grid', gap: 14,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: iconToneBg[it.tone || 'orange'],
            color: iconToneFg[it.tone || 'orange'],
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="material-symbols-outlined">{it.icon}</span>
          </div>
          <h3 style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.015em', margin: 0, lineHeight: 1.15 }}>
            {it.title}
          </h3>
          <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: 15, lineHeight: 1.5 }}>{it.body}</p>
        </div>
      ))}
    </div>
  );
}

// ---------- Testimonial ----------
function Testimonial({ quote, name, role, avatar }) {
  return (
    <div style={{
      background: 'var(--pnch-gradient-soft)',
      borderRadius: 24, padding: 'clamp(2rem, 4vw, 3rem)',
      display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'end',
    }}>
      <div>
        <p style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', lineHeight: 1.25, letterSpacing: '-0.015em', margin: 0, maxWidth: 720 }}>
          {quote}
        </p>
        <div style={{ fontSize: 14, color: 'var(--fg-2)', marginTop: 16 }}>
          <strong style={{ color: 'var(--fg-1)', fontWeight: 500 }}>{name}</strong>
          {role ? <> · {role}</> : null}
        </div>
      </div>
      {avatar ? (
        <div style={{ width: 72, height: 72, borderRadius: 999, overflow: 'hidden', background: 'var(--pnch-neutral-300)' }}>
          <img src={avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ) : null}
    </div>
  );
}

// ---------- Closing CTA card ----------
function CTACard({ title, body, cta = 'Book discovery call' }) {
  return (
    <div style={{
      background: 'var(--pnch-black-900)', color: 'white',
      borderRadius: 28, padding: 'clamp(2rem, 5vw, 4rem)',
      overflow: 'hidden', position: 'relative',
      display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 32, alignItems: 'center',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(400px 300px at 100% 0%, rgba(255,102,0,0.35), transparent 60%), radial-gradient(400px 300px at 0% 100%, rgba(73,116,255,0.22), transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative' }}>
        <h3 style={{ margin: 0, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.02, letterSpacing: '-0.025em', fontWeight: 400, maxWidth: 640 }}>
          {title}
        </h3>
        {body ? <p style={{ margin: '14px 0 0', color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 520 }}>{body}</p> : null}
      </div>
      <PunchBtn variant="light" style={{ position: 'relative' }}>{cta}</PunchBtn>
    </div>
  );
}

// ---------- Footer ----------
function PunchFooter() {
  const cols = [
    { h: 'Platform', links: ['HotSauce', 'Agentic GTM', 'Priority Intent™', 'Integrations'] },
    { h: 'Services', links: ['Human SDR', 'GTM Modernisation', 'Method', 'Pricing'] },
    { h: 'Company', links: ['Customers', 'Careers', 'Blog', 'Contact'] },
  ];
  return (
    <footer style={{ background: 'var(--bg-inverse)', color: 'var(--fg-on-inverse)', padding: '4rem clamp(1.5rem, 4vw, 2.5rem) 2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: 48 }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 500, marginBottom: 16 }}>Punch!</div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, maxWidth: 360, lineHeight: 1.5 }}>
              The Human-Agentic GTM Partner. Agentic by nature. Human by choice.
            </p>
          </div>
          {cols.map((c, i) => (
            <div key={i}>
              <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>{c.h}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                {c.links.map((l, j) => (
                  <li key={j}><a href="#" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: 15 }}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 64, paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.12)',
          display: 'flex', justifyContent: 'space-between',
          fontSize: 13, color: 'rgba(255,255,255,0.55)',
        }}>
          <span>© 2025 Punch! Ltd. All rights reserved.</span>
          <span>Tech enabled. People powered.</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  PunchBtn, ArrowSvg, Eyebrow, Pill, Section,
  PunchNav, PunchHero, StatMarquee, FeatureGrid, Testimonial, CTACard, PunchFooter,
});
