import { MessageSquareQuote } from "lucide-react";

export default function PitchCard({ elevatorPitch }) {
  const wordCount = elevatorPitch.split(/\s+/).filter(Boolean).length;
  const sentenceCount = elevatorPitch
    .split(/[.!?]+/)
    .map((item) => item.trim())
    .filter(Boolean).length;

  return (
    <article className="pitch-card brutalist-card accent-amber">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Pitch</span>
          <h3 className="card-title">30-Second Elevator Pitch</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <MessageSquareQuote size={18} />
        </span>
      </div>

      <div className="quote-card">
        <span className="quote-mark">"</span>
        <p className="quote-text">{elevatorPitch}</p>
      </div>

      <div className="pitch-footnotes">
        <div className="summary-block brutalist-card accent-blue">
          <span className="mini-label">Rhythm</span>
          <strong>{sentenceCount} sentence flow</strong>
          <p>Compact enough for live intros, demos, and investor warmups.</p>
        </div>

        <div className="summary-block brutalist-card accent-green">
          <span className="mini-label">Length</span>
          <strong>{wordCount} words</strong>
          <p>Optimized for quick delivery while still sounding intentional.</p>
        </div>
      </div>
    </article>
  );
}
