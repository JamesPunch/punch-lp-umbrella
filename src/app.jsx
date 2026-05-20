// Root App — orchestrates landing vs. confirmation screens

function App() {
  // Screen state: 'landing' | 'confirmation'
  // Initialise from URL hash so reviewers can deep-link to either screen.
  const [screen, setScreen] = useState(() => {
    return window.location.hash === '#confirmation' ? 'confirmation' : 'landing';
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const newHash = screen === 'confirmation' ? '#confirmation' : '';
    if (window.location.hash !== newHash) {
      history.replaceState(null, '', window.location.pathname + newHash);
    }
  }, [screen]);

  // Listen to hash changes (back/forward, demo toggle)
  useEffect(() => {
    const onHash = () => {
      setScreen(window.location.hash === '#confirmation' ? 'confirmation' : 'landing');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const formRef = useRef(null);

  const scrollToBook = () => {
    const el = document.getElementById('book');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToSystem = () => {
    const el = document.getElementById('system');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (data) => {
    // (real impl would POST data) — just transition.
    setScreen('confirmation');
  };

  if (screen === 'confirmation') {
    return (
      <>
        <LpConfirmation onBackToLanding={() => setScreen('landing')} />
        <ScreenSwitcher screen={screen} setScreen={setScreen} />
      </>
    );
  }

  return (
    <div className="lp-screen">
      <LpHeader onCtaClick={scrollToBook} />
      <LpHero onCtaClick={scrollToBook} onSeeSystem={scrollToSystem} />
      <LpWhatYouGet />
      <LpTrustStrip />
      <LpProblem />
      <LpSystem />
      <LpComparison />
      <LpProof />
      <LpTestimonial />
      <LpFaq />
      <LpFinalCta onSubmit={handleFormSubmit} formRef={formRef} />
      <LpFooter />
      <ScreenSwitcher screen={screen} setScreen={setScreen} />
    </div>
  );
}

// Subtle prototype helper — lets reviewers jump between the two screens
// without filling out the form. Clearly labelled as a prototype affordance,
// not part of the production design.
function ScreenSwitcher({ screen, setScreen }) {
  return (
    <div
      role="group"
      aria-label="Prototype screen switcher"
      style={{
        position: 'fixed', bottom: 20, right: 20, zIndex: 100,
        display: 'flex', alignItems: 'center', gap: 0,
        padding: 4,
        background: 'rgba(50,49,49,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRadius: 999,
        border: '1px solid rgba(253,253,252,0.12)',
        boxShadow: '0 12px 32px rgba(50,49,49,0.20)',
        fontSize: 12,
      }}
    >
      <span style={{
        padding: '0 12px 0 14px',
        color: 'rgba(253,253,252,0.55)',
        letterSpacing: '0.08em', textTransform: 'uppercase',
        fontSize: 10,
      }}>Prototype</span>
      {[
        { id: 'landing', label: 'Landing' },
        { id: 'confirmation', label: 'Confirmation' },
      ].map(b => (
        <button
          key={b.id}
          type="button"
          onClick={() => setScreen(b.id)}
          style={{
            padding: '6px 14px', borderRadius: 999,
            border: 0,
            background: screen === b.id ? 'var(--pnch-white)' : 'transparent',
            color: screen === b.id ? 'var(--pnch-black-900)' : 'rgba(253,253,252,0.85)',
            fontWeight: 500, fontSize: 12,
            cursor: 'pointer',
            transition: 'background 140ms, color 140ms',
          }}
        >
          {b.label}
        </button>
      ))}
    </div>
  );
}

window.ScreenSwitcher = ScreenSwitcher;

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
