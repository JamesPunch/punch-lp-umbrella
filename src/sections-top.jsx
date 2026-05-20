// Sections 1-3: Minimal header, Hero (+ 3-step system graphic), Trust strip, Problem

// ============================================================
// HEADER — minimal: logo left, single CTA right
// ============================================================
function LpHeader({ onCtaClick }) {
  return (
    <header className="lp-header" data-screen-label="01 Header">
      <div className="lp-header__inner">
        <a href="#top" className="lp-header__logo" aria-label="Punch! homepage">
          <PunchWordmark height={24} />
        </a>
        <LpBtn size="sm" onClick={onCtaClick}>Book a 20-min discovery call</LpBtn>
      </div>
    </header>
  );
}

// ============================================================
// 3-STEP SYSTEM GRAPHIC (hero visual) — must work in isolation
// ============================================================

// --- Step 1 visual: HotSauce account prioritisation preview ---
function HotSaucePreview() {
  const rows = [
    { co: 'Northwind Tech', score: 94, hot: true, signals: ['Hiring +12 SDRs', 'Salesforce → HubSpot'] },
    { co: 'Atlas Logistics', score: 88, hot: true, signals: ['New CRO appointed'] },
    { co: 'Helios Health', score: 71, hot: false, signals: ['Doubled content output'] },
    { co: 'Mercer Capital', score: 64, hot: false, signals: ['Earnings call: efficiency'] },
  ];
  return (
    <div style={{
      background: 'var(--pnch-pi-ink)', color: 'white',
      borderRadius: 14, padding: 14, fontSize: 12,
      border: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 10, color: 'rgba(255,255,255,0.6)', fontSize: 11,
        letterSpacing: '0.08em', textTransform: 'uppercase',
      }}>
        <span>Top in-market accounts</span>
        <span style={{ color: 'var(--pnch-orange-400)' }}>● Live</span>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        {rows.map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto',
            alignItems: 'center', gap: 10,
            padding: '8px 10px', borderRadius: 10,
            background: r.hot ? 'rgba(255,102,0,0.10)' : 'rgba(255,255,255,0.04)',
            border: r.hot ? '1px solid rgba(255,102,0,0.25)' : '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 500, fontSize: 12.5, marginBottom: 2 }}>{r.co}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {r.signals.join(' · ')}
              </div>
            </div>
            <div style={{
              fontVariantNumeric: 'tabular-nums', fontWeight: 500,
              color: r.hot ? 'var(--pnch-orange-400)' : 'white',
              fontSize: 13,
            }}>{r.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Step 2 visual: ORBIT card with five channels ---
function OrbitPreview() {
  const channels = [
    { icon: 'mail', label: 'Email' },
    { icon: 'group', label: 'LinkedIn' },
    { icon: 'web', label: 'Microsite' },
    { icon: 'drafts', label: 'Postcard' },
    { icon: 'ads_click', label: '1:1 ads' },
  ];
  return (
    <div style={{
      background: 'white', borderRadius: 14, padding: 14,
      border: '1px solid var(--border-1)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <OrbitMark size={26} />
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>ORBIT</div>
        <div style={{ marginLeft: 'auto', fontSize: 10.5, color: 'var(--fg-3)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Orchestrator
        </div>
      </div>
      <div style={{ fontSize: 11, color: 'var(--fg-3)', marginBottom: 8 }}>
        Trigger: <span style={{ color: 'var(--pnch-orange-600)', fontWeight: 500 }}>Hiring + tech-stack signal</span>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        {channels.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '7px 10px', borderRadius: 8,
            background: 'var(--pnch-neutral-100)',
          }}>
            <span className="material-symbols-outlined" style={{
              fontSize: 16, color: 'var(--pnch-blue-600)',
            }}>{c.icon}</span>
            <span style={{ fontSize: 12.5, color: 'var(--fg-1)' }}>{c.label}</span>
            <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--fg-3)' }}>queued</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Step 3 visual: SDR call card ---
function SdrCallPreview() {
  return (
    <div style={{
      background: 'white', borderRadius: 14, padding: 14,
      border: '1px solid var(--border-1)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 999,
          background: 'var(--pnch-orange-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--pnch-orange-600)', fontWeight: 500, fontSize: 14,
        }}>SH</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 500 }}>Sophia, Punch! SDR</div>
          <div style={{ fontSize: 10.5, color: 'var(--fg-3)' }}>Calling Atlas Logistics · Marcus Reed, VP Sales</div>
        </div>
      </div>
      <div style={{
        fontSize: 11, color: 'var(--fg-3)', marginBottom: 6,
        letterSpacing: '0.08em', textTransform: 'uppercase',
      }}>
        Reason to call
      </div>
      <div style={{
        background: 'var(--pnch-neutral-100)',
        borderLeft: '3px solid var(--pnch-orange-500)',
        borderRadius: 8, padding: '10px 12px',
        fontSize: 12.5, color: 'var(--fg-1)', lineHeight: 1.4,
      }}>
        New CRO appointed last week. Hiring 12 SDRs. Just migrated off legacy CRM. They need pipeline answers fast.
      </div>
      <div style={{
        marginTop: 10, display: 'flex', alignItems: 'center', gap: 6,
        fontSize: 11, color: 'var(--pnch-success)',
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--pnch-success)' }} />
        Meeting booked · Tue 10:30
      </div>
    </div>
  );
}

// --- One step card wrapper ---
function SystemStepCard({ stepNum, stepLabel, product, mark, body, accent, children }) {
  return (
    <div style={{
      flex: 1, minWidth: 0,
      background: 'rgba(253,253,252,0.04)',
      border: '1px solid rgba(253,253,252,0.10)',
      borderRadius: 22, padding: 18,
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 24, height: 24, borderRadius: 999,
          background: 'rgba(253,253,252,0.08)',
          color: 'rgba(253,253,252,0.65)',
          fontSize: 11, fontWeight: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flex: '0 0 auto',
        }}>{stepNum}</div>
        <div style={{
          fontSize: 11, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: 'rgba(253,253,252,0.65)',
        }}>{stepLabel}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {mark}
        <div>
          <div style={{ color: 'white', fontWeight: 500, fontSize: 17, lineHeight: 1.1 }}>{product}</div>
          <div style={{ color: 'rgba(253,253,252,0.6)', fontSize: 12 }}>{body}</div>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

// --- Hero visual: HotSauce dashboard ONLY (centre of gravity) ---
function HotSauceHeroVisual() {
  const segments = [
    { label: 'All in-market', count: 142, active: true },
    { label: 'New this week', count: 23 },
    { label: 'Hiring signal', count: 41 },
    { label: 'Tech stack change', count: 18 },
    { label: 'New exec hire', count: 12 },
    { label: 'Engineered signal', count: 9 },
  ];
  const rows = [
    { co: 'Northwind Tech', score: 94, hot: true, industry: 'B2B SaaS', signals: ['Hiring +12 SDRs', 'Salesforce → HubSpot', 'New CRO'], since: '2d ago' },
    { co: 'Atlas Logistics', score: 88, hot: true, industry: 'Supply chain', signals: ['Funding round', 'Earnings call: efficiency push'], since: '4d ago' },
    { co: 'Helios Health', score: 82, hot: true, industry: 'Healthtech', signals: ['Content output 2x', 'Hiring marketing lead'], since: '1w ago' },
    { co: 'Mercer Capital', score: 71, hot: false, industry: 'Financial services', signals: ['Earnings: cost discipline', 'New COO appointed'], since: '1w ago' },
    { co: 'Quanta Robotics', score: 64, hot: false, industry: 'Industrial AI', signals: ['Expanding EMEA', 'Hiring CMO'], since: '2w ago' },
    { co: 'Ridgeline Software', score: 58, hot: false, industry: 'DevTools', signals: ['Product launch', 'Pricing page update'], since: '2w ago' },
  ];

  return (
    <div style={{
      position: 'relative',
      background: 'var(--pnch-pi-ink)',
      borderRadius: 24,
      border: '1px solid rgba(253,253,252,0.10)',
      overflow: 'hidden',
      boxShadow: '0 24px 60px rgba(0,0,0,0.30), 0 6px 20px rgba(0,0,0,0.20)',
    }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(560px 360px at 0% 0%, rgba(255,102,0,0.18), transparent 55%),' +
          'radial-gradient(560px 360px at 100% 100%, rgba(73,116,255,0.14), transparent 55%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'relative',
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 20px',
        borderBottom: '1px solid rgba(253,253,252,0.08)',
      }}>
        <HotSauceMark size={28} />
        <div style={{ color: 'white', fontWeight: 500, fontSize: 15, letterSpacing: '-0.01em' }}>HotSauce</div>
        <span style={{
          fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'rgba(253,253,252,0.55)',
        }}>Signal intelligence</span>
        <span style={{
          marginLeft: 'auto',
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 12px', borderRadius: 999,
          background: 'rgba(255,102,0,0.14)',
          border: '1px solid rgba(255,102,0,0.32)',
          color: 'var(--pnch-orange-400)',
          fontSize: 12, fontWeight: 500,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: 999,
            background: 'var(--pnch-orange-400)',
            boxShadow: '0 0 0 4px rgba(255,102,0,0.18)',
          }} />
          Live
        </span>
      </div>
      <div style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'minmax(180px, 220px) 1fr',
      }}>
        <aside style={{
          padding: 16,
          borderRight: '1px solid rgba(253,253,252,0.08)',
        }}>
          <div style={{
            fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'rgba(253,253,252,0.5)', marginBottom: 12,
          }}>Signal segments</div>
          <div style={{ display: 'grid', gap: 4 }}>
            {segments.map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 10px', borderRadius: 8,
                background: s.active ? 'rgba(255,102,0,0.12)' : 'transparent',
                border: s.active ? '1px solid rgba(255,102,0,0.28)' : '1px solid transparent',
                color: s.active ? 'var(--pnch-orange-400)' : 'rgba(253,253,252,0.78)',
                fontSize: 12.5,
              }}>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {s.label}
                </span>
                <span style={{
                  fontVariantNumeric: 'tabular-nums',
                  color: s.active ? 'var(--pnch-orange-400)' : 'rgba(253,253,252,0.5)',
                  fontSize: 11.5,
                }}>{s.count}</span>
              </div>
            ))}
          </div>
        </aside>
        <div style={{ padding: 16 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 12,
          }}>
            <div style={{
              color: 'white', fontSize: 14, fontWeight: 500,
              letterSpacing: '-0.005em',
            }}>
              Top in-market accounts
              <span style={{ marginLeft: 8, color: 'rgba(253,253,252,0.55)', fontWeight: 400, fontSize: 12 }}>
                · 142 detected · sorted by score
              </span>
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 11, color: 'rgba(253,253,252,0.55)',
            }}>
              Updated 14s ago
            </div>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1.4fr) 90px 70px 70px',
            padding: '0 12px 8px',
            fontSize: 10.5,
            color: 'rgba(253,253,252,0.5)',
            letterSpacing: '0.10em', textTransform: 'uppercase',
            gap: 12,
          }}>
            <span>Account</span>
            <span>Signal context</span>
            <span style={{ textAlign: 'right' }}>Detected</span>
            <span style={{ textAlign: 'right' }}>Match</span>
            <span style={{ textAlign: 'right' }}>Score</span>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {rows.map((r, i) => (
              <div key={i} style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1.4fr) 90px 70px 70px',
                alignItems: 'center', gap: 12,
                padding: '12px 12px', borderRadius: 10,
                background: r.hot ? 'rgba(255,102,0,0.08)' : 'rgba(253,253,252,0.03)',
                border: r.hot ? '1px solid rgba(255,102,0,0.20)' : '1px solid rgba(253,253,252,0.06)',
              }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: 'white', fontWeight: 500, fontSize: 13.5, marginBottom: 2 }}>{r.co}</div>
                  <div style={{ color: 'rgba(253,253,252,0.5)', fontSize: 11.5 }}>{r.industry}</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, minWidth: 0 }}>
                  {r.signals.slice(0, 2).map((s, j) => (
                    <span key={j} style={{
                      display: 'inline-block',
                      padding: '2px 8px', borderRadius: 999,
                      background: 'rgba(253,253,252,0.06)',
                      border: '1px solid rgba(253,253,252,0.08)',
                      color: 'rgba(253,253,252,0.82)',
                      fontSize: 11, whiteSpace: 'nowrap',
                    }}>{s}</span>
                  ))}
                  {r.signals.length > 2 && (
                    <span style={{
                      padding: '2px 8px', borderRadius: 999,
                      color: 'rgba(253,253,252,0.5)',
                      fontSize: 11,
                    }}>+{r.signals.length - 2}</span>
                  )}
                </div>
                <div style={{
                  textAlign: 'right',
                  color: 'rgba(253,253,252,0.6)',
                  fontSize: 11.5,
                  fontVariantNumeric: 'tabular-nums',
                }}>{r.since}</div>
                <div style={{
                  textAlign: 'right', fontSize: 11.5,
                  color: r.hot ? 'var(--pnch-orange-400)' : 'rgba(253,253,252,0.7)',
                }}>{r.hot ? 'In-market' : 'Warming'}</div>
                <div style={{
                  textAlign: 'right',
                  fontVariantNumeric: 'tabular-nums', fontWeight: 500,
                  color: r.hot ? 'var(--pnch-orange-400)' : 'white',
                  fontSize: 15,
                }}>{r.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- (legacy) 3-step system graphic — kept for reference, no longer rendered in hero ---
function SystemGraphic() {
  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(135deg, #2A2929 0%, #323131 100%)',
      borderRadius: 28, padding: 24,
      border: '1px solid rgba(253,253,252,0.10)',
      overflow: 'hidden',
    }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(420px 280px at 0% 0%, rgba(255,102,0,0.18), transparent 60%),' +
          'radial-gradient(420px 280px at 100% 100%, rgba(73,116,255,0.16), transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 16, gap: 12,
        }}>
          <div style={{
            fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'rgba(253,253,252,0.55)',
          }}>The Punch! pipeline generation system</div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 11, color: 'rgba(253,253,252,0.65)',
            padding: '4px 10px', borderRadius: 999,
            background: 'rgba(253,253,252,0.06)',
            border: '1px solid rgba(253,253,252,0.10)',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--pnch-orange-500)' }} />
            One connected system
          </div>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr',
          alignItems: 'stretch', gap: 6,
        }}>
          <SystemStepCard stepNum="1" stepLabel="Identify" product="HotSauce" mark={<HotSauceMark size={36} />} body="Unique-to-you signals">
            <HotSaucePreview />
          </SystemStepCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 999,
              background: 'rgba(253,253,252,0.08)',
              border: '1px solid rgba(253,253,252,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(253,253,252,0.65)',
            }}>
              <LpChev dir="right" />
            </div>
          </div>
          <SystemStepCard stepNum="2" stepLabel="Engage" product="Agentic GTM" mark={<OrbitMark size={36} />} body="Five-channel activation">
            <OrbitPreview />
          </SystemStepCard>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 999,
              background: 'rgba(253,253,252,0.08)',
              border: '1px solid rgba(253,253,252,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(253,253,252,0.65)',
            }}>
              <LpChev dir="right" />
            </div>
          </div>
          <SystemStepCard stepNum="3" stepLabel="Convert" product="Human SDR" mark={<SdrAvatarMark size={36} />} body="Calls with context">
            <SdrCallPreview />
          </SystemStepCard>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION 1 — HERO
// ============================================================
function LpHero({ onCtaClick, onSeeSystem }) {
  return (
    <section
      className="lp-section lp-section--dark"
      id="top"
      data-screen-label="02 Hero"
      style={{
        paddingTop: 'clamp(2.5rem, 5vw, 4.5rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4.5rem)',
      }}
    >
      <div className="lp-inner">
        <div className="lp-hero-grid">
          <div style={{ maxWidth: 620 }}>
            <LpEyebrow onDark>Pipeline generation</LpEyebrow>
            <h1
              className="lp-h1"
              style={{
                marginTop: 16,
                color: 'white',
                fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                lineHeight: 1.04,
                letterSpacing: '-0.03em',
              }}
            >
              Qualified meetings, built on buying signals your competitors can&rsquo;t access.
            </h1>
            <p
              className="lp-lede lp-lede--on-dark"
              style={{
                marginTop: 18,
                maxWidth: 560,
                fontSize: 'clamp(1rem, 1.15vw, 1.0625rem)',
              }}
            >
              Punch! identifies in-market accounts using unique-to-you signals, activates outreach across five channels, and uses human SDRs to convert the right conversations into qualified meetings.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, marginTop: 24 }}>
              <LpBtn variant="light" onClick={onCtaClick}>Book a 20-min discovery call</LpBtn>
              <a
                href="#system"
                onClick={(e) => { e.preventDefault(); onSeeSystem(); }}
                style={{
                  color: 'rgba(253,253,252,0.78)', textDecoration: 'none',
                  fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 8,
                }}
              >
                See how the system works
                <span style={{ display: 'inline-flex' }}><LpArrowDown /></span>
              </a>
            </div>
          </div>
          <div className="lp-hero-placeholder" aria-label="Placeholder for custom hero visual">
            <div style={{ position: 'relative', maxWidth: 460 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '4px 12px', borderRadius: 999,
                background: 'rgba(253,253,252,0.06)',
                border: '1px solid rgba(253,253,252,0.10)',
                color: 'rgba(253,253,252,0.65)',
                fontSize: 11, letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: 999,
                  background: 'rgba(253,253,252,0.55)',
                }} />
                Placeholder
              </div>
              <div style={{
                color: 'rgba(253,253,252,0.92)',
                fontSize: 'clamp(0.9375rem, 1.1vw, 1.0625rem)',
                lineHeight: 1.45,
                fontWeight: 400,
              }}>
                Custom hero visual: HotSauce + Agentic GTM + Human SDR
                <span style={{ color: 'rgba(253,253,252,0.55)' }}> (designer to create)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 1b — WHAT YOU GET (four bullets row)
// ============================================================
function LpWhatYouGet() {
  const bullets = [
    { label: 'Custom buying signals', body: 'Built around your market, not generic intent data.' },
    { label: 'Five-channel activation', body: 'Email, LinkedIn, microsites, postcards, and 1:1 ads.' },
    { label: 'Human SDR conversion', body: 'Calls made with context, not cold lists.' },
    { label: 'Always-on nurture', body: "High-fit accounts stay warm until they're ready." },
  ];
  return (
    <section
      className="lp-section lp-section--page"
      data-screen-label="02b What you get"
      style={{
        paddingTop: 'clamp(3rem, 5vw, 4.5rem)',
        paddingBottom: 'clamp(3rem, 5vw, 4.5rem)',
      }}
    >
      <div className="lp-inner">
        <ul
          style={{
            listStyle: 'none', padding: 0, margin: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 'clamp(1.5rem, 3vw, 2.75rem)',
          }}
          className="lp-what-you-get__row"
        >
          {bullets.map((b, i) => (
            <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span
                aria-hidden="true"
                style={{
                  flex: '0 0 auto',
                  width: 8, height: 8, borderRadius: 999,
                  background: 'var(--pnch-orange-500)',
                  marginTop: 11,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{
                  color: 'var(--fg-1)', fontWeight: 500,
                  fontSize: 'clamp(1rem, 1.15vw, 1.0625rem)',
                  letterSpacing: '-0.01em', lineHeight: 1.3,
                }}>{b.label}</div>
                <div style={{
                  color: 'var(--fg-2)',
                  fontSize: 'clamp(0.875rem, 1vw, 0.9375rem)',
                  lineHeight: 1.5, marginTop: 6,
                }}>{b.body}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 2 — TRUST STRIP
// ============================================================
function LpTrustStrip() {
  const logos = ['Basware', 'AWS', 'Lumi', 'Sojourn', 'Ephesus', 'Molecular Devices'];
  return (
    <div className="lp-trust" data-screen-label="03 Trust strip">
      <div className="lp-trust__row">
        {logos.map(l => (
          <span key={l} className="lp-trust__logo">{l}</span>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SECTION 3 — THE PROBLEM
// ============================================================
function LpProblem() {
  const cards = [
    { h: 'SDR agencies', b: 'Call lists with no context. High volume, low conversion, brand risk.', icon: 'call' },
    { h: 'AI SDR tools', b: 'Scale generic emails to scale generic results. 50 to 70% churn at 90 days.', icon: 'smart_toy' },
    { h: 'Intent data platforms', b: 'Sell the same in-market accounts to you and your competitors.', icon: 'database' },
    { h: 'Doing it in-house', b: "A capacity problem you can't hire your way out of.", icon: 'group' },
  ];
  return (
    <section className="lp-section lp-section--page" data-screen-label="04 Problem">
      <div className="lp-inner">
        <div style={{ maxWidth: 820, marginBottom: 48 }}>
          <LpEyebrow>The problem</LpEyebrow>
          <h2 className="lp-h2" style={{ marginTop: 18 }}>More outbound isn&rsquo;t the answer.</h2>
          <p className="lp-lede" style={{ marginTop: 18 }}>
            You don&rsquo;t need another SDR team, another AI tool, or another intent feed. You need a system that connects all three, triggered by signals only you can see.
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16,
        }}>
          {cards.map((c, i) => (
            <LpCard key={i} padding={26} style={{ position: 'relative' }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'var(--pnch-neutral-100)',
                color: 'var(--pnch-black-700)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16,
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 22 }}>{c.icon}</span>
              </div>
              <div style={{ fontWeight: 500, fontSize: 17, marginBottom: 8, letterSpacing: '-0.01em' }}>{c.h}</div>
              <div style={{ color: 'var(--fg-2)', fontSize: 14.5, lineHeight: 1.5 }}>{c.b}</div>
              <div style={{
                position: 'absolute', top: 18, right: 18,
                width: 22, height: 22, borderRadius: 999,
                background: 'var(--pnch-error-bg)', color: 'var(--pnch-error)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 500,
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>close</span>
              </div>
            </LpCard>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  LpHeader, LpHero, LpWhatYouGet, LpTrustStrip, LpProblem,
  SystemGraphic, HotSauceHeroVisual, HotSaucePreview, OrbitPreview, SdrCallPreview,
});
