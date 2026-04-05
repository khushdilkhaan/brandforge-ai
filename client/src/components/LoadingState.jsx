import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const words = [
  { label: "PALETTE", color: "var(--accent-green)" },
  { label: "VOICE", color: "var(--accent-purple)" },
  { label: "TYPE", color: "var(--accent-blue)" },
  { label: "TAGLINE", color: "var(--accent-red)" },
  { label: "ARCHETYPE", color: "var(--accent-amber)" }
];

export default function LoadingState() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % words.length);
    }, 900);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="loading-shell">
      <div className="loading-card brutalist-card accent-purple">
        <div className="loading-header">
          <span className="section-kicker">
            <Sparkles size={16} />
            Generation In Progress
          </span>
          <span className="status-pill brutalist-card accent-blue">Gemini 2.0 Flash</span>
        </div>

        <h2 className="loading-title">Crafting your brand...</h2>

        <div className="loading-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={words[activeIndex].label}
              className="loading-word"
              style={{ color: words[activeIndex].color }}
              initial={{ opacity: 0, y: 42, rotate: -4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, y: -42, rotate: 4, scale: 1.04 }}
              transition={{ duration: 0.42, ease: "easeOut" }}
            >
              {words[activeIndex].label}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="loading-loop">
          <div className="loading-loop-track">
            <span>Crafting voice</span>
            <span>Balancing palette</span>
            <span>Mapping archetype</span>
            <span>Sharpening tagline</span>
            <span>Building pitch</span>
            <span>Crafting voice</span>
            <span>Balancing palette</span>
            <span>Mapping archetype</span>
            <span>Sharpening tagline</span>
            <span>Building pitch</span>
          </div>
        </div>

        <p className="loading-caption support-line">
          The generator is structuring a full brand guide so the result view can
          render cleanly and export to PDF without messy AI formatting.
        </p>
      </div>
    </section>
  );
}
