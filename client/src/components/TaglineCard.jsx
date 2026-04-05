import { useEffect, useState } from "react";
import { Check, Copy, Quote } from "lucide-react";

export default function TaglineCard({ taglines = [] }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    if (copiedIndex === null) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setCopiedIndex(null);
    }, 1600);

    return () => window.clearTimeout(timeout);
  }, [copiedIndex]);

  const handleCopy = async (tagline, index) => {
    if (!navigator.clipboard?.writeText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(tagline);
      setCopiedIndex(index);
    } catch (error) {
      console.error("Failed to copy tagline:", error);
    }
  };

  return (
    <article className="tagline-card brutalist-card accent-red">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Messaging</span>
          <h3 className="card-title">Tagline Options</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <Quote size={18} />
        </span>
      </div>

      <div className="tagline-stack">
        {taglines.map((tagline, index) => (
          <div key={tagline} className="tagline-item">
            <span className="tagline-index">{index + 1}</span>
            <div className="tagline-text">{tagline}</div>
            <button
              type="button"
              className={`brutalist-btn ghost mini tagline-copy ${
                copiedIndex === index ? "copied" : ""
              }`}
              onClick={() => handleCopy(tagline, index)}
            >
              {copiedIndex === index ? <Check size={16} /> : <Copy size={16} />}
              {copiedIndex === index ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>

      <p className="copy-feedback support-line">
        Tap any option to copy it into a deck, hero section, or social caption draft.
      </p>
    </article>
  );
}
