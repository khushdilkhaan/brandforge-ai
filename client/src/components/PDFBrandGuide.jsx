function formatDate(dateValue) {
  try {
    return new Date(dateValue).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch (error) {
    return "Generated recently";
  }
}

function formatList(items = []) {
  return items.join(" • ");
}

export default function PDFBrandGuide({ brand }) {
  const { result } = brand;

  return (
    <div id="brand-result-export" className="pdf-staging" aria-hidden="true">
      <section className="pdf-page pdf-page-cover">
        <div className="pdf-topline">
          <span className="pdf-kicker">BrandForge AI</span>
          <span className="pdf-date">Generated {formatDate(brand.createdAt)}</span>
        </div>

        <div className="pdf-cover-hero">
          <div className="pdf-cover-copy">
            <p className="pdf-cover-label">AI Brand Identity Guide</p>
            <h1 className="pdf-cover-title">{brand.businessName}</h1>
            <p className="pdf-cover-description">
              Built for {brand.industry.toLowerCase()} with messaging shaped for{" "}
              {brand.targetAudience.toLowerCase()}.
            </p>

            <div className="pdf-chip-row">
              {brand.keywords.map((keyword) => (
                <span key={keyword} className="pdf-chip">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="pdf-cover-aside">
            <div className="pdf-mini-card">
              <span className="pdf-mini-label">Archetype</span>
              <strong>{result.archetype.name}</strong>
              <p>{result.archetype.explanation}</p>
            </div>

            <div className="pdf-mini-card">
              <span className="pdf-mini-label">Voice</span>
              <strong>{formatList(result.brandVoice.adjectives)}</strong>
              <p>{result.brandVoice.explanation}</p>
            </div>
          </div>
        </div>

        <div className="pdf-palette-ribbon">
          {result.colorPalette.map((color) => (
            <div key={color.hex} className="pdf-palette-swatch" style={{ backgroundColor: color.hex }}>
              <span>{color.name}</span>
              <strong>{color.hex}</strong>
            </div>
          ))}
        </div>

        <div className="pdf-cover-grid">
          <div className="pdf-panel">
            <span className="pdf-panel-label">Top Tagline</span>
            <h2 className="pdf-panel-title">{result.taglines[0]}</h2>
            <p>
              A strong lead message for the website hero, pitch deck cover, or
              campaign headline.
            </p>
          </div>

          <div className="pdf-panel">
            <span className="pdf-panel-label">Elevator Pitch</span>
            <p className="pdf-quote">{result.elevatorPitch}</p>
          </div>
        </div>
      </section>

      <section className="pdf-page">
        <div className="pdf-section-head">
          <div>
            <span className="pdf-kicker">Core System</span>
            <h2>Visual and verbal identity</h2>
          </div>
          <p>
            This page captures the essential design and tone decisions behind the
            brand system.
          </p>
        </div>

        <div className="pdf-layout pdf-layout-primary">
          <article className="pdf-panel pdf-panel-large">
            <span className="pdf-panel-label">Primary Color Palette</span>
            <div className="pdf-swatch-grid">
              {result.colorPalette.map((color) => (
                <div key={color.hex} className="pdf-swatch-card">
                  <div className="pdf-swatch-block" style={{ backgroundColor: color.hex }} />
                  <strong>{color.name}</strong>
                  <span>{color.hex}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Typography Pairing</span>
            <div className="pdf-type-pair">
              <div className="pdf-type-card">
                <span>Heading</span>
                <strong>{result.typography.headingFont}</strong>
              </div>
              <div className="pdf-type-card">
                <span>Body</span>
                <strong>{result.typography.bodyFont}</strong>
              </div>
            </div>
            <p>{result.typography.reasoning}</p>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Brand Voice</span>
            <div className="pdf-pill-row">
              {result.brandVoice.adjectives.map((adjective) => (
                <span key={adjective} className="pdf-pill">
                  {adjective}
                </span>
              ))}
            </div>
            <p>{result.brandVoice.explanation}</p>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Social Bios</span>
            <div className="pdf-bio-block">
              <strong>Instagram</strong>
              <p>{result.socialBio.instagram}</p>
            </div>
            <div className="pdf-bio-block">
              <strong>LinkedIn</strong>
              <p>{result.socialBio.linkedin}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="pdf-page">
        <div className="pdf-section-head">
          <div>
            <span className="pdf-kicker">Messaging</span>
            <h2>Campaign-ready language</h2>
          </div>
          <p>
            These blocks are designed to travel well across landing pages, ads,
            decks, and brand presentations.
          </p>
        </div>

        <div className="pdf-layout pdf-layout-secondary">
          <article className="pdf-panel pdf-panel-wide">
            <span className="pdf-panel-label">Tagline Options</span>
            <div className="pdf-tagline-list">
              {result.taglines.map((tagline, index) => (
                <div key={tagline} className="pdf-tagline-item">
                  <span>{index + 1}</span>
                  <p>{tagline}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Archetype Summary</span>
            <h3 className="pdf-strong-head">{result.archetype.name}</h3>
            <p>{result.archetype.explanation}</p>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Signature Pitch</span>
            <p className="pdf-quote">{result.elevatorPitch}</p>
          </article>

          <article className="pdf-panel">
            <span className="pdf-panel-label">Application Notes</span>
            <ul className="pdf-note-list">
              <li>Lead with the strongest tagline in headers and campaign hooks.</li>
              <li>Use the voice adjectives to keep copy consistent across channels.</li>
              <li>Anchor premium moments with the full palette and typography pairing.</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
