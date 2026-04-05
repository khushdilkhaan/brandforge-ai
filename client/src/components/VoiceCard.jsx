import { Instagram, Linkedin, Mic2 } from "lucide-react";

export default function VoiceCard({ brandVoice, socialBio }) {
  return (
    <article className="voice-card brutalist-card accent-purple">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Voice</span>
          <h3 className="card-title">Brand Voice + Bios</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <Mic2 size={18} />
        </span>
      </div>

      <div className="voice-section">
        <div className="voice-pill-row">
          {brandVoice.adjectives.map((adjective) => (
            <span key={adjective} className="voice-pill">
              {adjective}
            </span>
          ))}
        </div>

        <p className="card-copy">{brandVoice.explanation}</p>

        <div className="bio-grid">
          <div className="bio-block">
            <p className="bio-title">
              <Instagram size={14} /> Instagram Bio
            </p>
            <p className="bio-text">{socialBio.instagram}</p>
          </div>

          <div className="bio-block">
            <p className="bio-title">
              <Linkedin size={14} /> LinkedIn Bio
            </p>
            <p className="bio-text">{socialBio.linkedin}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
