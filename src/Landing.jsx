function Landing({ property, onSignIn }) {
  return (
    <div className="land">
      <nav className="land-nav">
        <div className="brand">
          <span className="brand-mark">⌖</span>
          <span className="brand-name">Ledgerstone</span>
          <span className="brand-suffix">Estates</span>
        </div>
        <button className="connect" onClick={onSignIn}>
          Sign In
        </button>
      </nav>

      <header className="land-hero">
        <div className="hero-copy">
          <span className="eyebrow">Parcel No. 0001 — Recorded On-Chain</span>
          <h1>
            Every deed,
            <br />
            <em>surveyed in code.</em>
          </h1>
          <p className="lede">
            Ledgerstone Estates lists real property the way a registry
            should: ownership written to the chain, transfers settled
            instantly, and a paper trail nobody can quietly redraw.
          </p>
          <div className="hero-actions">
            <button className="mint" onClick={onSignIn}>
              Browse the Registry
            </button>
            <a className="ghost-link" href="#parcel">
              View current listing ↓
            </a>
          </div>
          <dl className="stat-row">
            <div>
              <dt>1</dt>
              <dd>Title live on registry</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>Transfers on-chain</dd>
            </div>
            <div>
              <dt>0</dt>
              <dd>Hidden intermediaries</dd>
            </div>
          </dl>
        </div>

        <div className="seal" aria-hidden="true">
          <svg viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="74" />
            <circle cx="80" cy="80" r="64" />
            <path id="sealArc" d="M 20,80 A 60,60 0 1,1 140,80" fill="none" />
            <text>
              <textPath href="#sealArc" startOffset="2">
                · VERIFIED ON CHAIN · LEDGERSTONE ·
              </textPath>
            </text>
            <text x="80" y="76" textAnchor="middle" className="seal-glyph">
              ⌖
            </text>
            <text x="80" y="98" textAnchor="middle" className="seal-sub">
              EST. PARCEL 0001
            </text>
          </svg>
        </div>
      </header>

      <section id="parcel" className="land-parcel">
        <div className="section-label">
          <span className="num">01</span>
          <h2>Current Listing</h2>
          <span className="rule" />
        </div>

        <div className="parcel-grid">
          <img src={property.image} alt={property.name} />
          <div className="parcel-info">
            <span className="parcel-tag">Token ID #{property.id}</span>
            <h3>{property.name}</h3>
            <p>
              A single tokenized title, minted once and transferred by
              contract — no notary queue, no wire delays. Sign in to connect
              a wallet and inspect the deed.
            </p>
            <div className="parcel-price">
              <span>{property.price} ETH</span>
              <button className="mint" onClick={onSignIn}>
                Sign In to Transact
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="land-footer">
        <span>Ledgerstone Estates — a property registry on Ethereum</span>
        <span>Filed under TerraNode Registry</span>
      </footer>
    </div>
  );
}

export default Landing;
