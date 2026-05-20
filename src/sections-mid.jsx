// Sections 4 (System — HotSauce hero treatment) + 5 (Comparison table)

// ============================================================
// SECTION 4 — THE SYSTEM
// HotSauce (left) gets hero treatment; Agentic GTM + Human SDR balanced
// ============================================================

const HOTSAUCE_SIGNALS = [
  { icon: 'group_add', label: 'Hiring patterns' },
  { icon: 'memory', label: 'Tech stack changes' },
  { icon: 'event', label: 'Business events' },
  { icon: 'article', label: 'Content behaviour' },
  { icon: 'tune', label: 'Engineered signals' },
  { icon: 'psychology', label: 'Inferred challenges' },
];

const ENGAGE_CHANNELS = [
  { icon: 'mail', label: 'Email' },
  { icon: 'group', label: 'LinkedIn' },
  { icon: 'web', label: '1:1 microsites' },
  { icon: 'drafts', label: 'Handwritten postcards' },
  { icon: 'ads_click', label: '1:1 person-level ads' },
];

// --- HotSauce dashboard preview, larger version for Section 4 ---
function HotSauceDashLarge() {
  const rows = [
    { co: 'Northwind Tech', score: 94, signals: 'Hiring +12 SDRs · CRM migration', hot: true },
    { co: 'Atlas Logistics', score: 88, signals: 'New CRO · Funding round', hot: true },
    { co: 'Helios Health', score: 82, signals: 'Content output 2x · Tech swap', hot: true },
    { co: 'Mercer Capital', score: 71, signals: 'Earnings call: efficiency push', hot: false },
    { co: 'Quanta Robotics', score: 64, signals: 'Hiring CMO · Expanding EMEA', hot: false },
  ];
  return (
    <div style={{
      background: 'var(--pnch-pi-ink)', color: 'white',
      borderRadius: 16, padding: 18, fontSize: 13,
      border: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <HotSauceMark size={24} />
          <span style={{ fontSize: 13, fontWeight: 500 }}>HotSauce</span>
        </div>
        <span style={{
          fontSize: 10.5, letterSpacing: '0.10em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)',
        }}>Account prioritisation</span>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 80px 60px',
        padding: '0 12px 8px', fontSize: 10.5,
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: '0.08em', textTransform: 'uppercase',
      }}>
        <span>Account · signals</span>
        <span style={{ textAlign: 'right' }}>Match</span>
        <span style={{ textAlign: 'right' }}>Score</span>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        {rows.map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 80px 60px',
            alignItems: 'center', gap: 10,
            padding: '10px 12px', borderRadius: 10,
            background: r.hot ? 'rgba(255,102,0,0.10)' : 'rgba(255,255,255,0.04)',
            border: r.hot ? '1px solid rgba(255,102,0,0.22)' : '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 500, marginBottom: 2 }}>{r.co}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {r.signals}
              </div>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4,
              fontSize: 11.5, color: r.hot ? 'var(--pnch-orange-400)' : 'rgba(255,255,255,0.7)',
            }}>
              {r.hot ? 'In-market' : 'Warming'}
            </div>
            <div style={{
              textAlign: 'right',
              fontVariantNumeric: 'tabular-nums', fontWeight: 500,
              color: r.hot ? 'var(--pnch-orange-400)' : 'white',
            }}>{r.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Column 1: HotSauce (HERO) ---
function SystemColHotSauce() {
  return (
    <div style={{
      position: 'relative',
      background: 'var(--pnch-pi-ink)',
      color: 'white',
      borderRadius: 28,
      padding: 'clamp(1.5rem, 2.4vw, 2.25rem)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 24px 60px rgba(50,49,49,0.12), 0 6px 20px rgba(50,49,49,0.08)',
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column', gap: 22,
    }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(520px 360px at 0% 0%, rgba(255,102,0,0.18), transparent 55%),' +
          'radial-gradient(520px 360px at 100% 100%, rgba(73,116,255,0.12), transparent 55%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            fontSize: 11, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
          }}>1 · Identify</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <HotSauceMark size={44} />
          <div>
            <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.015em' }}>HotSauce</div>
            <div style={{
              fontSize: 11, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--pnch-orange-400)',
            }}>Unique-to-you signal intelligence</div>
          </div>
        </div>
        <h3 style={{
          fontSize: 'clamp(1.5rem, 2.1vw, 1.875rem)', lineHeight: 1.12,
          letterSpacing: '-0.02em', fontWeight: 400,
          margin: 0, color: 'white',
        }}>
          Buying signals your competitors can&rsquo;t access.
        </h3>
        <p style={{
          margin: '14px 0 0', color: 'rgba(255,255,255,0.75)',
          fontSize: 15, lineHeight: 1.55,
        }}>
          Bombora, ZoomInfo, Clay, KeyPlay. They all sell the same intent data to every company in your category. HotSauce builds signals unique to your business, from data points generic tools ignore.
        </p>
      </div>

      <div style={{ position: 'relative' }}>
        <HotSauceDashLarge />
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{
          fontSize: 11, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)',
          marginBottom: 10,
        }}>Six signal types</div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
        }}>
          {HOTSAUCE_SIGNALS.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 12px', borderRadius: 10,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--pnch-orange-400)' }}>
                {s.icon}
              </span>
              <span style={{ fontSize: 12.5, color: 'white', lineHeight: 1.15 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Column 2: Agentic GTM (supporting) ---
function SystemColAgenticGtm() {
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-1)',
      borderRadius: 24, padding: 'clamp(1.5rem, 2.4vw, 2rem)',
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      <div>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-3)', marginBottom: 10 }}>
          2 · Engage
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <OrbitMark size={40} />
          <div>
            <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.015em' }}>Agentic GTM</div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--pnch-blue-600)' }}>
              Managed service
            </div>
          </div>
        </div>
        <h3 className="lp-h3" style={{ fontWeight: 400, fontSize: 'clamp(1.25rem, 1.7vw, 1.5rem)', letterSpacing: '-0.018em' }}>
          AI outreach that goes beyond the inbox.
        </h3>
        <p style={{ margin: '12px 0 0', color: 'var(--fg-2)', fontSize: 14.5, lineHeight: 1.55 }}>
          Signal-triggered outreach across five channels. Every channel informed by the same unique-to-you signal. Every touchpoint built around a genuine reason to engage.
        </p>
      </div>

      <div style={{
        borderRadius: 16, padding: 16,
        background: 'var(--pnch-neutral-100)',
        border: '1px solid var(--border-2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <OrbitMark size={24} />
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>ORBIT GTM Orchestrator</span>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {ENGAGE_CHANNELS.map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 10,
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-2)',
            }}>
              <span style={{
                width: 28, height: 28, borderRadius: 8,
                background: 'var(--pnch-blue-50)',
                color: 'var(--pnch-blue-600)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flex: '0 0 auto',
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{c.icon}</span>
              </span>
              <span style={{ fontSize: 14, color: 'var(--fg-1)' }}>{c.label}</span>
              <span style={{
                marginLeft: 'auto', fontSize: 11,
                color: 'var(--fg-3)',
              }}>signal-triggered</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Column 3: Human SDR ---
function SystemColHumanSdr() {
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-1)',
      borderRadius: 24, padding: 'clamp(1.5rem, 2.4vw, 2rem)',
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      <div>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-3)', marginBottom: 10 }}>
          3 · Convert
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <SdrAvatarMark size={40} />
          <div>
            <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.015em' }}>Human SDR</div>
            <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--pnch-orange-600)' }}>
              Managed service
            </div>
          </div>
        </div>
        <h3 className="lp-h3" style={{ fontWeight: 400, fontSize: 'clamp(1.25rem, 1.7vw, 1.5rem)', letterSpacing: '-0.018em' }}>
          Calling with context.
        </h3>
        <p style={{ margin: '12px 0 0', color: 'var(--fg-2)', fontSize: 14.5, lineHeight: 1.55 }}>
          Enterprise-grade SDRs, signal-informed and fully briefed. Every call has a unique-to-you reason behind it. Plus our Relationship Revenue framework for accounts not yet ready, so deals that aren&rsquo;t ready today don&rsquo;t disappear from your pipeline permanently.
        </p>
      </div>

      <div style={{
        position: 'relative',
        borderRadius: 16, overflow: 'hidden',
        background: 'var(--pnch-neutral-200)',
        aspectRatio: '4/3',
        border: '1px solid var(--border-2)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 8, color: 'var(--fg-3)',
          textAlign: 'center', padding: 20,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 40, color: 'var(--pnch-neutral-400)' }}>
            person
          </span>
          <div style={{
            fontSize: 11, letterSpacing: '0.10em', textTransform: 'uppercase',
            color: 'var(--pnch-neutral-500)',
          }}>Placeholder</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.4, color: 'var(--fg-2)', maxWidth: 320 }}>
            Real Punch! team member, context of use shot (not stock headshot).
          </div>
        </div>
      </div>

      <div style={{
        borderRadius: 12, padding: '12px 14px',
        background: 'var(--pnch-neutral-100)',
        border: '1px solid var(--border-2)',
        display: 'flex', alignItems: 'flex-start', gap: 10,
      }}>
        <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--pnch-orange-600)', marginTop: 1 }}>
          format_quote
        </span>
        <div style={{ fontSize: 13.5, color: 'var(--fg-2)', lineHeight: 1.5 }}>
          Every call has a unique-to-you reason behind it. No scripts. No spray-and-pray.
        </div>
      </div>
    </div>
  );
}

function LpSystem() {
  return (
    <section className="lp-section lp-section--page" id="system" data-screen-label="05 System">
      <div className="lp-inner">
        <div style={{ maxWidth: 880, marginBottom: 56 }}>
          <LpEyebrow>The system</LpEyebrow>
          <h2 className="lp-h2" style={{ marginTop: 18 }}>Signal-led. Agent-activated. Human-converted.</h2>
          <p className="lp-lede" style={{ marginTop: 18 }}>
            One connected system that gets more valuable over time. Agentic by nature. Human by choice.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 1fr)',
          gap: 18,
          alignItems: 'stretch',
        }}>
          <SystemColHotSauce />
          <SystemColAgenticGtm />
          <SystemColHumanSdr />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 5 — COMPARISON
// ============================================================
function LpCompareCell({ value, isPunch = false }) {
  let badge = null;
  if (value === 'yes') {
    badge = (
      <span className={isPunch ? 'lp-badge lp-badge--yes-on-dark' : 'lp-badge lp-badge--yes'}>
        <LpCheck size={12} /> Yes
      </span>
    );
  } else if (value === 'no') {
    badge = (
      <span className="lp-badge lp-badge--no" style={isPunch ? { color: 'rgba(255,255,255,0.55)' } : undefined}>
        <LpDash size={12} /> No
      </span>
    );
  } else if (value === 'partial') {
    badge = (
      <span className="lp-badge lp-badge--partial">
        Partial
      </span>
    );
  }
  return (
    <div className={'lp-compare__cell' + (isPunch ? ' lp-compare__col-punch' : '')}>
      {badge}
    </div>
  );
}

function LpComparison() {
  const cols = ['SDR agency', 'AI SDR tool', 'Intent data', 'Punch!'];
  const rows = [
    ['Unique-to-you signals', ['no', 'no', 'no', 'yes']],
    ['Always-on agentic monitoring', ['no', 'no', 'partial', 'yes']],
    ['Multi-channel activation', ['no', 'partial', 'no', 'yes']],
    ['Signal-informed human calling', ['partial', 'no', 'no', 'yes']],
    ['Relationship Revenue framework', ['no', 'no', 'no', 'yes']],
    ['One connected system', ['no', 'no', 'no', 'yes']],
  ];
  return (
    <section className="lp-section lp-section--surface" data-screen-label="06 Comparison">
      <div className="lp-inner">
        <div style={{ maxWidth: 760, marginBottom: 40 }}>
          <LpEyebrow>The comparison</LpEyebrow>
          <h2 className="lp-h2" style={{ marginTop: 18 }}>Punch! vs. the rest.</h2>
        </div>

        <div className="lp-compare">
          <div className="lp-compare__row lp-compare__head">
            <div className="lp-compare__cell">&nbsp;</div>
            {cols.map((c, i) => (
              <div
                key={c}
                className={'lp-compare__cell' + (i === cols.length - 1 ? ' lp-compare__col-punch' : '')}
              >
                {c}
              </div>
            ))}
          </div>
          {rows.map(([label, vals], r) => (
            <div className="lp-compare__row" key={r}>
              <div className="lp-compare__cell">{label}</div>
              {vals.map((v, c) => (
                <LpCompareCell key={c} value={v} isPunch={c === vals.length - 1} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  LpSystem, LpComparison,
});
