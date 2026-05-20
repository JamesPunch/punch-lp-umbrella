// Confirmation screen — separate "screen" shown after form submission

function LpConfirmation({ onBackToLanding }) {
  return (
    <div className="lp-screen" data-screen-label="12 Confirmation">
      {/* Slim header — logo only, no CTAs */}
      <header style={{
        padding: '18px clamp(1.5rem, 4vw, 2.5rem)',
        borderBottom: '1px solid var(--border-1)',
        background: 'var(--bg-page)',
      }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', alignItems: 'center' }}>
          <PunchWordmark height={24} />
        </div>
      </header>

      {/* Main confirmation */}
      <section className="lp-section lp-section--page" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)' }}>
        <div className="lp-inner" style={{ maxWidth: 880 }}>
          {/* Tick */}
          <div style={{
            width: 64, height: 64, borderRadius: 999,
            background: 'var(--pnch-orange-100)',
            color: 'var(--pnch-orange-600)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 28,
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 32 }}>check</span>
          </div>

          <LpEyebrow>Discovery call booked</LpEyebrow>
          <h1 className="lp-h1" style={{ marginTop: 18 }}>
            You&rsquo;re booked in.
          </h1>
          <p className="lp-lede" style={{ marginTop: 22, maxWidth: 640 }}>
            We&rsquo;ll be in touch within one business day to confirm your discovery call.
          </p>
          <p style={{
            marginTop: 12, color: 'var(--fg-2)', fontSize: 16, lineHeight: 1.5,
            maxWidth: 640,
          }}>
            In the meantime, here&rsquo;s something useful.
          </p>

          {/* Next-step card: 3-minute HotSauce walkthrough */}
          <div style={{
            marginTop: 36,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-1)',
            borderRadius: 24,
            padding: 'clamp(1.25rem, 2vw, 1.75rem)',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)',
            gap: 'clamp(1.25rem, 2.5vw, 2rem)',
            alignItems: 'center',
          }}>
            {/* Mock video thumbnail */}
            <div style={{
              position: 'relative',
              borderRadius: 16, overflow: 'hidden',
              aspectRatio: '16/10',
              background: 'var(--pnch-pi-ink)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              {/* hint of HotSauce dashboard */}
              <div aria-hidden="true" style={{
                position: 'absolute', inset: 0, padding: 12,
                background:
                  'radial-gradient(220px 160px at 80% 100%, rgba(255,102,0,0.20), transparent 60%)',
              }}>
                <div style={{
                  background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 8,
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <div style={{
                    height: 6, borderRadius: 999, background: 'rgba(255,102,0,0.45)',
                    width: '70%', marginBottom: 6,
                  }} />
                  <div style={{
                    height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.15)',
                    width: '55%', marginBottom: 6,
                  }} />
                  <div style={{
                    height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.15)',
                    width: '45%',
                  }} />
                </div>
              </div>
              {/* play button */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 999,
                  background: 'rgba(253,253,252,0.95)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--pnch-black-900)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 28, marginLeft: 4 }}>
                    play_arrow
                  </span>
                </div>
              </div>
              {/* duration pill */}
              <div style={{
                position: 'absolute', bottom: 10, left: 10,
                padding: '4px 10px', borderRadius: 999,
                background: 'rgba(0,0,0,0.55)',
                color: 'white', fontSize: 12, fontWeight: 500,
              }}>3 min</div>
            </div>

            {/* Content */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <HotSauceMark size={28} />
                <span style={{ fontSize: 13, fontWeight: 500 }}>HotSauce walkthrough</span>
              </div>
              <h2 style={{
                margin: 0, fontSize: 'clamp(1.375rem, 2vw, 1.75rem)',
                lineHeight: 1.15, letterSpacing: '-0.018em', fontWeight: 400,
              }}>
                See exactly how we surface buying signals your competitors can&rsquo;t access.
              </h2>
              <p style={{ margin: '12px 0 20px', color: 'var(--fg-2)', fontSize: 15, lineHeight: 1.5 }}>
                A 3-minute video tour of the platform. No sign-in.
              </p>
              <LpBtn>Watch the 3-minute walkthrough</LpBtn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { LpConfirmation });
