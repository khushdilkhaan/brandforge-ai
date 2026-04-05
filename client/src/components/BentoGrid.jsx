import { motion } from "framer-motion";
import ColorPaletteCard from "./ColorPaletteCard";
import TypographyCard from "./TypographyCard";
import VoiceCard from "./VoiceCard";
import TaglineCard from "./TaglineCard";
import PitchCard from "./PitchCard";
import ArchetypeCard from "./ArchetypeCard";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: "easeOut" }
  }
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export default function BentoGrid({ brand }) {
  const { result } = brand;

  return (
    <div className="screen-guide-shell brutalist-card accent-purple">
      <div className="guide-intro brutalist-card accent-red">
        <div>
          <span className="section-kicker">Identity Breakdown</span>
          <h2 className="guide-title">{brand.businessName}</h2>
          <p className="card-copy">
            A refined brand system for {brand.industry.toLowerCase()}, shaped to
            resonate with {brand.targetAudience.toLowerCase()}.
          </p>
        </div>

        <div className="guide-chip-group">
          {brand.keywords.map((keyword) => (
            <span key={keyword} className="keyword-chip">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        className="guide-stat-grid"
        variants={staggerGroup}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="guide-stat-card" variants={fadeUp}>
          <span className="mini-label">Brand Voice</span>
          <strong>{result.brandVoice.adjectives.join(" · ")}</strong>
          <p className="card-copy">A quick read on the emotional tone behind the system.</p>
        </motion.div>

        <motion.div className="guide-stat-card" variants={fadeUp}>
          <span className="mini-label">Lead Message</span>
          <strong>{result.taglines[0]}</strong>
          <p className="card-copy">The strongest starting line for pages, decks, and campaigns.</p>
        </motion.div>

        <motion.div className="guide-stat-card" variants={fadeUp}>
          <span className="mini-label">Archetype</span>
          <strong>{result.archetype.name}</strong>
          <p className="card-copy">The personality anchor that keeps tone and visuals aligned.</p>
        </motion.div>
      </motion.div>

      <div className="bento-grid">
        <motion.section
          className="guide-section"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
        >
          <div className="guide-section-head">
            <div>
              <span className="section-kicker">01 Visual System</span>
              <h3 className="guide-section-title">Build the first impression</h3>
            </div>
            <p className="guide-section-copy">
              Start with the visual system so the palette and typography create a
              coherent look before messaging gets layered on top.
            </p>
          </div>

          <div className="guide-board guide-board-visual">
            <motion.div className="guide-board-wide" variants={fadeUp}>
              <ColorPaletteCard palette={result.colorPalette} />
            </motion.div>

            <motion.div className="guide-board-item" variants={fadeUp}>
              <TypographyCard typography={result.typography} />
            </motion.div>

            <motion.div className="guide-board-item" variants={fadeUp}>
              <VoiceCard brandVoice={result.brandVoice} socialBio={result.socialBio} />
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          className="guide-section"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
        >
          <div className="guide-section-head">
            <div>
              <span className="section-kicker">02 Messaging System</span>
              <h3 className="guide-section-title">Turn strategy into words people remember</h3>
            </div>
            <p className="guide-section-copy">
              This section translates the brand direction into pitch language,
              reusable taglines, and a clear personality anchor.
            </p>
          </div>

          <div className="guide-board guide-board-story">
            <motion.div className="guide-board-wide" variants={fadeUp}>
              <PitchCard elevatorPitch={result.elevatorPitch} />
            </motion.div>

            <motion.div className="guide-board-item" variants={fadeUp}>
              <TaglineCard taglines={result.taglines} />
            </motion.div>

            <motion.div className="guide-board-item" variants={fadeUp}>
              <ArchetypeCard archetype={result.archetype} />
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
