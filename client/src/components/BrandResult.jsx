import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Sparkles, Target } from "lucide-react";
import BentoGrid from "./BentoGrid";
import ExportButton from "./ExportButton";
import PDFBrandGuide from "./PDFBrandGuide";

function formatDate(dateValue) {
  try {
    return new Date(dateValue).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch (error) {
    return "Recently generated";
  }
}

export default function BrandResult({ brand, onBackToForm }) {
  const generationLabel =
    brand.meta?.provider === "demo-fallback"
      ? "Demo fallback mode"
      : brand.meta?.provider
        ? `Generated with ${brand.meta.provider}`
        : null;

  return (
    <motion.section
      className="result-view"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="result-header brutalist-card accent-red">
        <div className="result-header-copy">
          <span className="section-kicker">Brand Guide</span>
          <h1 className="result-title">
            Your identity for
            <span>{brand.businessName}</span>
          </h1>
          <p className="result-note">
            Built to feel intentional across launch pages, social profiles, and
            investor-ready storytelling.
          </p>
        </div>

        <div className="result-actions">
          <button type="button" className="brutalist-btn ghost" onClick={onBackToForm}>
            <ArrowLeft size={18} />
            New Brief
          </button>
          <ExportButton businessName={brand.businessName} />
        </div>
      </div>

      <div className="result-sheet">
        <section className="brutalist-card accent-blue">
          <span className="section-kicker">Generated Brand Guide</span>
          <div className="mini-row">
            <span className="keyword-chip">
              <Sparkles size={16} />
              {brand.industry}
            </span>
            <span className="keyword-chip">
              <Target size={16} />
              {brand.targetAudience}
            </span>
            <span className="keyword-chip">
              <CalendarDays size={16} />
              {formatDate(brand.createdAt)}
            </span>
          </div>
          <div className="keyword-row">
            {brand.keywords.map((keyword) => (
              <span key={keyword} className="keyword-chip">
                {keyword}
              </span>
            ))}
          </div>

          {generationLabel ? (
            <p className={`provider-note ${brand.meta?.fallback ? "fallback" : ""}`}>
              {generationLabel}
              {brand.meta?.fallback
                ? " because the live API quota or key was unavailable."
                : "."}
            </p>
          ) : null}
        </section>

        <section className="result-meta-grid">
          <div className="summary-block brutalist-card accent-purple">
            <span className="mini-label">Heading Font</span>
            <strong>{brand.result.typography.headingFont}</strong>
            <p>{brand.result.brandVoice.adjectives.join(" | ")}</p>
          </div>

          <div className="summary-block brutalist-card accent-green">
            <span className="mini-label">Archetype</span>
            <strong>{brand.result.archetype.name}</strong>
            <p>{brand.result.archetype.explanation}</p>
          </div>

          <div className="summary-block brutalist-card accent-amber">
            <span className="mini-label">Top Tagline</span>
            <strong>{brand.result.taglines[0]}</strong>
            <p>Use this as the starting point for landing-page messaging.</p>
          </div>
        </section>

        <BentoGrid brand={brand} />
      </div>

      <PDFBrandGuide brand={brand} />
    </motion.section>
  );
}
