// Sections 6-10: Proof, Testimonial, FAQ, Final CTA + form, Footer

// ============================================================
// SECTION 6 — PROOF
// ============================================================
function LpProof() {
  const stats = [
    { big: '$1bn+', label: 'in pipeline' },
    { big: '27', label: 'industries' },
    { big: '12x', label: 'average ROI' },
  ];
  const cases = [
    { logo: 'Basware', headline: '£760k pipeline in 3 months', stat: '1077% ROI' },
    { logo: 'AWS', headline: '113 SQLs delivered', stat: 'Enterprise scale' },
    { logo: 'Lumi', headline: '56 SQLs in 4 months', stat: 'Pre-Series B' },
    { logo: 'Sojourn', headline: '$690k breakthrough overseas', stat: 'New market' },
    { logo: 'Ephesus', headline: '38 meetings in 90 days', stat: 'Cold start' },
    { logo: 'Molecular Devices', headline: 'Pipeline x3 in two quarters', stat: 'Existing TAM' },
  ];

  const scrollRef = useRef(null);
  const scrollBy = (dir) => {
    const el = scrollRef.current; if (!el) return;
    const cardWidth = el.firstChild?.getBoundingClientRect().width || 360;
    el.scrollBy({ left: dir * (cardWidth + 16), behavior: 'smooth' });
  };

  return (
    <section className="lp-section lp-section--dark" data-screen-label="07 Proof">
      <div className="lp-inner">
        <div style={{ maxWidth: 820, marginBottom: 36 }}>
          <LpEyebrow onDark>Proof it works</LpEyebrow>
          <h2 className="lp-h2" style={{ marginTop: 18, color: 'white' }}>
            Pipeline you can measure.
          </h2>
        </div>

        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 'clamp(20px, 4vw, 48px)',
          flexWrap: 'wrap',
          padding: '20px 0 28px',
          borderTop: '1px solid rgba(253,253,252,0.12)',
          borderBottom: '1px solid rgba(253,253,252,0.12)',
          marginBottom: 36,
        }}>
          {stats.map((s, i) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 400, letterSpacing: '-0.03em', color: 'white',
                  fontVariantNumeric: 'tabular-nums', lineHeight: 1,
                }}>{s.big}</span>
                <span style={{ color: 'rgba(253,253,252,0.65)', fontSize: 14 }}>{s.label}</span>
              </div>
              {i < stats.length - 1 && (
                <span style={{ color: 'rgba(253,253,252,0.3)' }}>·</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <div style={{ color: 'rgba(253,253,252,0.65)', fontSize: 14 }}>
            Selected client outcomes
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="lp-carousel-arrow"
              onClick={() => scrollBy(-1)}
              aria-label="Previous case study"
              style={{ background: 'rgba(253,253,252,0.10)' }}
            >
              <LpChev dir="left" size={14} />
            </button>
            <button
              type="button"
              className="lp-carousel-arrow"
              onClick={() => scrollBy(1)}
              aria-label="Next case study"
              style={{ background: 'var(--pnch-white)', color: 'var(--pnch-black-900)' }}
            >
              <LpChev dir="right" size={14} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="lp-scroll"
          style={{
            display: 'grid',
            gridAutoFlow: 'column',
            gridAutoColumns: 'minmax(min(380px, 80vw), 1fr)',
            gap: 16,
            paddingBottom: 12,
          }}
        >
          {cases.map((c, i) => (
            <div key={i} style={{
              scrollSnapAlign: 'start',
              background: 'rgba(253,253,252,0.04)',
              border: '1px solid rgba(253,253,252,0.10)',
              borderRadius: 20, padding: 24,
              display: 'flex', flexDirection: 'column', gap: 18,
              minHeight: 240,
            }}>
              <div style={{
                fontSize: 18, fontWeight: 500, color: 'white',
                letterSpacing: '-0.01em',
              }}>{c.logo}</div>
              <div style={{
                fontSize: 'clamp(1.25rem, 1.7vw, 1.5rem)', lineHeight: 1.2,
                letterSpacing: '-0.015em', color: 'white', fontWeight: 400,
                marginTop: 'auto',
              }}>{c.headline}</div>
              <div style={{
                display: 'inline-flex', alignSelf: 'flex-start',
                padding: '6px 12px', borderRadius: 999,
                background: 'rgba(255,102,0,0.15)', color: 'var(--pnch-orange-400)',
                fontSize: 13, fontWeight: 500,
              }}>{c.stat}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 7 — TESTIMONIAL
// ============================================================
function LpTestimonial() {
  return (
    <section className="lp-section lp-section--surface" data-screen-label="08 Testimonial">
      <div className="lp-inner">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.3fr)',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center',
        }}>
          <div style={{
            position: 'relative',
            borderRadius: 24, overflow: 'hidden',
            background: 'var(--pnch-neutral-200)',
            aspectRatio: '4/5',
            border: '1px solid var(--border-1)',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 12, color: 'var(--fg-3)',
              textAlign: 'center', padding: 24,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 56, color: 'var(--pnch-neutral-400)' }}>
                photo_camera
              </span>
              <div style={{
                fontSize: 11, letterSpacing: '0.10em',
                textTransform: 'uppercase', color: 'var(--pnch-neutral-500)',
              }}>Placeholder</div>
              <div style={{ fontSize: 14, lineHeight: 1.45, color: 'var(--fg-2)', maxWidth: 260 }}>
                Customer photo, context of use.
                <br />
                Not a stock headshot. Not a LinkedIn profile pic.
              </div>
            </div>
          </div>

          <div>
            <LpEyebrow>The shift</LpEyebrow>
            <div style={{ marginTop: 18, color: 'var(--fg-3)', fontSize: 13 }}>
              <span style={{
                display: 'inline-block',
                padding: '4px 10px', borderRadius: 999,
                background: 'var(--pnch-neutral-100)',
                color: 'var(--fg-2)', fontSize: 12,
                marginRight: 8,
              }}>
                Named problem
              </span>
              <span style={{
                display: 'inline-block',
                padding: '4px 10px', borderRadius: 999,
                background: 'var(--pnch-orange-100)',
                color: 'var(--pnch-orange-600)', fontSize: 12,
                marginRight: 8,
              }}>
                Quantified outcome
              </span>
              <span style={{
                display: 'inline-block',
                padding: '4px 10px', borderRadius: 999,
                background: 'var(--pnch-blue-50)',
                color: 'var(--pnch-blue-600)', fontSize: 12,
              }}>
                Emotional impact
              </span>
            </div>
            <blockquote style={{
              margin: '24px 0 0', padding: 0,
              fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)',
              lineHeight: 1.2, letterSpacing: '-0.022em',
              fontWeight: 400, color: 'var(--fg-1)',
            }}>
              &ldquo;We needed{' '}
              <mark style={{
                background: 'var(--pnch-neutral-100)', color: 'inherit',
                padding: '0 6px', borderRadius: 6,
              }}>
                [named problem]
              </mark>
              . With Punch!, we{' '}
              <mark style={{
                background: 'var(--pnch-orange-100)', color: 'var(--pnch-orange-600)',
                padding: '0 6px', borderRadius: 6,
              }}>
                [quantified outcome]
              </mark>
              .{' '}
              <mark style={{
                background: 'var(--pnch-blue-50)', color: 'var(--pnch-blue-600)',
                padding: '0 6px', borderRadius: 6,
              }}>
                [emotional impact line]
              </mark>
              .&rdquo;
            </blockquote>
            <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 999,
                background: 'var(--pnch-neutral-200)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--pnch-neutral-500)',
                flex: '0 0 auto',
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 22 }}>person</span>
              </div>
              <div>
                <div style={{ fontWeight: 500, color: 'var(--fg-1)', fontSize: 15 }}>
                  [Name]
                </div>
                <div style={{ color: 'var(--fg-3)', fontSize: 13 }}>
                  [Title] · [Company]
                </div>
              </div>
              <div style={{
                marginLeft: 'auto',
                padding: '8px 14px', borderRadius: 999,
                background: 'var(--pnch-neutral-100)', color: 'var(--fg-2)',
                fontSize: 13, fontWeight: 500,
                border: '1px solid var(--border-1)',
              }}>
                [Company logo]
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 8 — FAQ
// ============================================================
function LpFaqItem({ q, a, isOpen, onToggle }) {
  const innerRef = useRef(null);
  return (
    <div className="lp-faq-item">
      <button
        type="button"
        className="lp-faq-item__btn"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <h3 className="lp-faq-item__q">{q}</h3>
        <span className="lp-faq-item__chev">
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>add</span>
        </span>
      </button>
      <div
        className="lp-faq-item__a"
        style={{ maxHeight: isOpen ? (innerRef.current?.scrollHeight || 400) : 0 }}
      >
        <div ref={innerRef} className="lp-faq-item__a-inner">
          {a}
        </div>
      </div>
    </div>
  );
}

function LpFaq() {
  const [open, setOpen] = useState(0);
  const items = [
    { q: 'How is this different from an SDR agency?', a: '[Answer placeholder] Cover signal-first openers, context briefing per call, the Relationship Revenue framework, and why volume-led agencies underperform here.' },
    { q: 'How is this different from AI SDR tools like 11x or Artisan?', a: '[Answer placeholder] Cover unique-to-you signals vs. generic intent, multi-channel orchestration, human SDRs for the calls that need judgment, low churn.' },
    { q: 'How is HotSauce different from intent data platforms like Bombora or ZoomInfo?', a: '[Answer placeholder] Cover unique-to-you signal modelling, signals competitors can’t access, and how HotSauce stitches non-obvious data points generic tools ignore.' },
    { q: 'Do I need all three products, or can I start with one?', a: '[Answer placeholder] Cover the recommended starting point per pipeline gap, and how the system gets more valuable when the three layers work together.' },
    { q: 'What’s the commitment and how quickly can we get started?', a: '[Answer placeholder] Cover programme length, onboarding time, signal model build time, first-meeting timing benchmark.' },
    { q: 'What size of business is this built for?', a: '[Answer placeholder] Cover ICP fit, enterprise grade, deal-size range, customer types currently served.' },
    { q: 'What results should I expect, and when?', a: '[Answer placeholder] Cover indicative pipeline numbers, time to first SQL, ROI benchmarks across cohorts.' },
  ];
  return (
    <section className="lp-section lp-section--page" data-screen-label="09 FAQ">
      <div className="lp-inner">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.4fr)',
          gap: 'clamp(2rem, 4vw, 5rem)',
        }}>
          <div>
            <h2 className="lp-h2">Questions, answered.</h2>
          </div>
          <div>
            {items.map((it, i) => (
              <LpFaqItem
                key={i}
                q={it.q}
                a={it.a}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 9 — FINAL CTA + FORM
// ============================================================
const COMPANY_SIZES = [
  { value: '', label: 'Select company size' },
  { value: 'under-50', label: 'Under 50' },
  { value: '50-250', label: '50 to 250' },
  { value: '250-1000', label: '250 to 1,000' },
  { value: '1000-plus', label: '1,000+' },
];

const PIPELINE_GAPS = [
  { value: 'identify', label: "We can't reliably identify which accounts are in-market" },
  { value: 'outbound', label: "Our outbound isn't generating enough qualified meetings" },
  { value: 'capacity', label: 'We need more SDR capacity to convert demand we already have' },
  { value: 'operation', label: 'Our GTM operation is slow, manual, or bloated' },
  { value: 'not-sure', label: "Not sure, we just know pipeline isn't where it should be" },
];

function LpFinalCta({ onSubmit, formRef }) {
  const [form, setForm] = useState({
    fullName: '', email: '', company: '', companySize: '', gap: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      e.email = 'Please enter a business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'That doesn’t look like a valid email.';
    }
    if (!form.company.trim()) e.company = 'Please enter your company.';
    if (!form.companySize) e.companySize = 'Please pick a size.';
    if (!form.gap) e.gap = 'Please choose the option that fits best.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onSubmit(form);
    }, 600);
  };

  return (
    <section
      className="lp-section lp-section--dark"
      id="book"
      data-screen-label="10 Final CTA"
      ref={formRef}
    >
      <div className="lp-inner">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.05fr)',
          gap: 'clamp(2rem, 4vw, 5rem)',
          alignItems: 'start',
        }}>
          <div style={{ position: 'sticky', top: 96 }}>
            <LpEyebrow onDark>Start here</LpEyebrow>
            <h2 className="lp-h2" style={{ marginTop: 18, color: 'white' }}>
              See your in-market accounts.
            </h2>
            <p className="lp-lede lp-lede--on-dark" style={{ marginTop: 18 }}>
              Book a discovery call. We&rsquo;ll show you which accounts in your market are already showing buying signals, and exactly how we&rsquo;d help you reach them.
            </p>

            <div style={{
              marginTop: 28,
              padding: '14px 18px',
              borderRadius: 14,
              background: 'rgba(253,253,252,0.05)',
              border: '1px solid rgba(253,253,252,0.10)',
              color: 'rgba(253,253,252,0.85)',
              fontSize: 14.5, lineHeight: 1.5,
            }}>
              Not ready to commit to a programme? The discovery call is a no-pressure 30 minutes. We&rsquo;ll show you which accounts in your market are showing buying signals, whether you work with us or not.
            </div>

            <div style={{
              marginTop: 28, display: 'grid', gap: 16,
              color: 'rgba(253,253,252,0.78)', fontSize: 14,
            }}>
              {[
                { icon: 'schedule', label: '30 minutes, no slides' },
                { icon: 'visibility', label: 'See real accounts in your market' },
                { icon: 'lock', label: 'What you see is yours, whether you work with us or not' },
              ].map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: 'rgba(253,253,252,0.08)',
                    color: 'rgba(253,253,252,0.85)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flex: '0 0 auto',
                  }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{b.icon}</span>
                  </span>
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              background: 'var(--bg-surface)',
              color: 'var(--fg-1)',
              borderRadius: 24,
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              border: '1px solid var(--border-1)',
              display: 'flex', flexDirection: 'column', gap: 18,
            }}
          >
            <div>
              <label className="lp-label" htmlFor="lp-fullname">Full name</label>
              <input
                id="lp-fullname"
                className={'lp-input' + (errors.fullName ? ' is-error' : '')}
                type="text" autoComplete="name"
                value={form.fullName}
                onChange={(e) => setField('fullName', e.target.value)}
                placeholder="Jane Smith"
              />
              {errors.fullName && <div className="lp-field-error">{errors.fullName}</div>}
            </div>

            <div>
              <label className="lp-label" htmlFor="lp-email">Business email</label>
              <input
                id="lp-email"
                className={'lp-input' + (errors.email ? ' is-error' : '')}
                type="email" autoComplete="email"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                placeholder="jane@yourcompany.com"
              />
              {errors.email && <div className="lp-field-error">{errors.email}</div>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
              <div>
                <label className="lp-label" htmlFor="lp-company">Company</label>
                <input
                  id="lp-company"
                  className={'lp-input' + (errors.company ? ' is-error' : '')}
                  type="text" autoComplete="organization"
                  value={form.company}
                  onChange={(e) => setField('company', e.target.value)}
                  placeholder="Your company"
                />
                {errors.company && <div className="lp-field-error">{errors.company}</div>}
              </div>
              <div>
                <label className="lp-label" htmlFor="lp-size">Company size</label>
                <div className="lp-select-wrap">
                  <select
                    id="lp-size"
                    className={'lp-select' + (errors.companySize ? ' is-error' : '')}
                    value={form.companySize}
                    onChange={(e) => setField('companySize', e.target.value)}
                  >
                    {COMPANY_SIZES.map(o => (
                      <option key={o.value} value={o.value} disabled={o.value === ''}>{o.label}</option>
                    ))}
                  </select>
                </div>
                {errors.companySize && <div className="lp-field-error">{errors.companySize}</div>}
              </div>
            </div>

            <div>
              <label className="lp-label">
                What&rsquo;s the biggest gap in your pipeline right now?
                <span className="lp-label__hint"> · Pick one</span>
              </label>
              <div style={{ display: 'grid', gap: 8 }}>
                {PIPELINE_GAPS.map(opt => (
                  <label
                    key={opt.value}
                    className={'lp-radio' + (form.gap === opt.value ? ' is-selected' : '')}
                  >
                    <input
                      type="radio"
                      name="gap"
                      value={opt.value}
                      checked={form.gap === opt.value}
                      onChange={() => setField('gap', opt.value)}
                      style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                    />
                    <span className="lp-radio__bullet" aria-hidden="true" />
                    <span className="lp-radio__label">{opt.label}</span>
                  </label>
                ))}
              </div>
              {errors.gap && <div className="lp-field-error">{errors.gap}</div>}
            </div>

            <button
              type="submit"
              className="pnch-btn"
              disabled={submitting}
              style={{
                marginTop: 6,
                opacity: submitting ? 0.6 : 1,
                cursor: submitting ? 'wait' : 'pointer',
                alignSelf: 'flex-start',
              }}
            >
              {submitting ? 'Booking…' : 'Book a 20-min discovery call'}
              <span className="pnch-btn__icon"><LpArrowRight size={14} /></span>
            </button>

            <div style={{
              marginTop: 10,
              padding: '16px 18px',
              borderRadius: 14,
              background: 'var(--pnch-neutral-100)',
              border: '1px solid var(--border-1)',
              display: 'flex', alignItems: 'flex-start', gap: 14,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--pnch-orange-600)', marginTop: 2 }}>
                format_quote
              </span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--fg-1)', lineHeight: 1.4 }}>
                  &ldquo;We unlocked &pound;760k in pipeline in 3 months.&rdquo;
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--fg-3)', marginTop: 4 }}>
                  [Name], [Title], Basware
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION 10 — MINIMAL FOOTER
// ============================================================
function LpFooter() {
  return (
    <footer
      data-screen-label="11 Footer"
      style={{
        background: 'var(--bg-inverse)', color: 'var(--fg-on-inverse-2)',
        padding: '28px clamp(1.5rem, 4vw, 2.5rem)',
        borderTop: '1px solid rgba(253,253,252,0.10)',
      }}
    >
      <div style={{
        maxWidth: 1240, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <PunchWordmark inverted height={22} />
          <span style={{ fontSize: 13, color: 'rgba(253,253,252,0.55)' }}>
            &copy; 2026 Punch! Ltd. All rights reserved.
          </span>
        </div>
        <div style={{ display: 'flex', gap: 24, fontSize: 13 }}>
          <a href="#" style={{ color: 'rgba(253,253,252,0.7)', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'rgba(253,253,252,0.7)', textDecoration: 'none' }}>Terms</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  LpProof, LpTestimonial, LpFaq, LpFinalCta, LpFooter,
});
