import { Type } from "lucide-react";

export default function TypographyCard({ typography }) {
  const { headingFont, bodyFont, reasoning } = typography;

  return (
    <article className="typography-card brutalist-card accent-blue">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Typography</span>
          <h3 className="card-title">Font Pairing Preview</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <Type size={18} />
        </span>
      </div>

      <div className="typography-stack">
        <div className="preview-block typography-preview">
          <span className="mini-label">Heading Font</span>
          <strong>{headingFont}</strong>
          <p
            className="preview-heading"
            style={{
              fontFamily: `"${headingFont}", "Space Grotesk", sans-serif`
            }}
          >
            Craft with clarity.
          </p>
        </div>

        <div className="preview-block typography-preview">
          <span className="mini-label">Body Font</span>
          <strong>{bodyFont}</strong>
          <p
            className="preview-body"
            style={{
              fontFamily: `"${bodyFont}", "Inter", "Space Grotesk", sans-serif`
            }}
          >
            Smart brand systems feel confident, readable, and unmistakably
            intentional across decks, web pages, and social captions.
          </p>
        </div>
      </div>

      <p className="card-copy">{reasoning}</p>
    </article>
  );
}
