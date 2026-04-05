import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Palette,
  Sparkles,
  Type,
  PenSquare,
  PlaySquare
} from "lucide-react";
import { motion } from "framer-motion";

const outputs = [
  {
    icon: Palette,
    label: "Palette",
    title: "5 colors, named and balanced",
    text: "A ready-to-use primary palette with confident contrast and clean hex references.",
    accent: "accent-red"
  },
  {
    icon: Type,
    label: "Typography",
    title: "Type pairing with a point of view",
    text: "Heading and body fonts chosen to feel intentional, modern, and presentation-ready.",
    accent: "accent-green"
  },
  {
    icon: PenSquare,
    label: "Messaging",
    title: "Voice, taglines, and pitch",
    text: "Brand language that feels cohesive across social bios, decks, launches, and websites.",
    accent: "accent-purple"
  }
];

const demoScenarios = [
  {
    businessName: "Luna Brew",
    industry: "Specialty coffee",
    targetAudience: "Remote workers and design-conscious millennials",
    keyword1: "warm",
    keyword2: "artisanal",
    keyword3: "inviting"
  },
  {
    businessName: "VoltPeak Fitness",
    industry: "Fitness coaching",
    targetAudience: "Busy professionals wanting fast, effective training",
    keyword1: "energetic",
    keyword2: "disciplined",
    keyword3: "premium"
  },
  {
    businessName: "Northstar Legal",
    industry: "Legal services",
    targetAudience: "Small businesses needing reliable legal guidance",
    keyword1: "trustworthy",
    keyword2: "clear",
    keyword3: "professional"
  }
];

const demoFieldOrder = [
  "businessName",
  "industry",
  "targetAudience",
  "keyword1",
  "keyword2",
  "keyword3"
];

export default function InputForm({
  formValues,
  onChange,
  onSubmit,
  loading,
  error
}) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [fieldIndex, setFieldIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const keywordPreview = [formValues.keyword1, formValues.keyword2, formValues.keyword3]
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const activeScenario = demoScenarios[scenarioIndex];

  useEffect(() => {
    const currentField = demoFieldOrder[fieldIndex];
    const currentValue = activeScenario[currentField];

    const timeout = window.setTimeout(() => {
      if (typedLength < currentValue.length) {
        setTypedLength((current) => current + 1);
        return;
      }

      if (fieldIndex < demoFieldOrder.length - 1) {
        setFieldIndex((current) => current + 1);
        setTypedLength(0);
        return;
      }

      setScenarioIndex((current) => (current + 1) % demoScenarios.length);
      setFieldIndex(0);
      setTypedLength(0);
    }, typedLength < currentValue.length ? 42 : fieldIndex < demoFieldOrder.length - 1 ? 260 : 1400);

    return () => window.clearTimeout(timeout);
  }, [activeScenario, fieldIndex, typedLength]);

  const demoValues = useMemo(() => {
    return demoFieldOrder.reduce((accumulator, key, index) => {
      if (index < fieldIndex) {
        accumulator[key] = activeScenario[key];
      } else if (index === fieldIndex) {
        accumulator[key] = activeScenario[key].slice(0, typedLength);
      } else {
        accumulator[key] = "";
      }

      return accumulator;
    }, {});
  }, [activeScenario, fieldIndex, typedLength]);

  const demoReady =
    fieldIndex === demoFieldOrder.length - 1 &&
    typedLength === activeScenario[demoFieldOrder[demoFieldOrder.length - 1]].length;

  return (
    <div className="form-view">
      <motion.section
        className="form-hero brutalist-card accent-blue"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="form-hero-content">
          <div className="hero-stage">
            <div className="hero-copy-column">
              <div className="hero-kicker">
                <Sparkles size={16} />
                BrandForge AI
              </div>

              <h1>
                Turn a short brief into a
                <span className="hero-highlight">brand identity system.</span>
              </h1>

              <p>
                Feed in a business name, audience, and three sharp keywords. The
                generator builds a brand guide that feels presentation-ready
                instead of template-generic.
              </p>

              <div className="hero-pill-row">
                <span className="hero-pill">AI color strategy</span>
                <span className="hero-pill">Messaging system</span>
                <span className="hero-pill">PDF-ready export</span>
              </div>
            </div>

            <div className="hero-demo-panel brutalist-card accent-green">
              <div className="demo-header">
                <div>
                  <span className="section-kicker">
                    <PlaySquare size={15} />
                    Live Brief Demo
                  </span>
                  <p className="card-copy">
                    A quick fictional client fill helps visitors understand the
                    exact level of detail your generator expects.
                  </p>
                </div>
                <span className="demo-status">
                  {demoReady ? "Ready to generate" : "Typing prompt..."}
                </span>
              </div>

              <div className="demo-shell">
                <div className="demo-shell-bar">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="demo-shell-grid">
                  <div className="demo-field demo-field-span-2">
                    <label>Business Name</label>
                    <div className="demo-input">
                      {demoValues.businessName}
                      {fieldIndex === 0 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>

                  <div className="demo-field">
                    <label>Industry</label>
                    <div className="demo-input">
                      {demoValues.industry}
                      {fieldIndex === 1 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>

                  <div className="demo-field">
                    <label>Target Audience</label>
                    <div className="demo-input">
                      {demoValues.targetAudience}
                      {fieldIndex === 2 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>

                  <div className="demo-field">
                    <label>Keyword 01</label>
                    <div className="demo-input">
                      {demoValues.keyword1}
                      {fieldIndex === 3 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>

                  <div className="demo-field">
                    <label>Keyword 02</label>
                    <div className="demo-input">
                      {demoValues.keyword2}
                      {fieldIndex === 4 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>

                  <div className="demo-field demo-field-span-2">
                    <label>Keyword 03</label>
                    <div className="demo-input">
                      {demoValues.keyword3}
                      {fieldIndex === 5 ? <span className="typing-cursor" /> : null}
                    </div>
                  </div>
                </div>

                <div className="demo-footer">
                  <button
                    type="button"
                    className={`brutalist-btn demo-submit ${demoReady ? "demo-submit-ready" : ""}`}
                    tabIndex={-1}
                  >
                    <Sparkles size={16} />
                    Generate Brand Identity
                  </button>

                  <div className="demo-progress">
                    {demoScenarios.map((scenario, index) => (
                      <span
                        key={scenario.businessName}
                        className={index === scenarioIndex ? "active" : ""}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-proof-row">
            {outputs.map(({ icon: Icon, label, title, text, accent }) => (
              <div key={label} className={`hero-proof-card brutalist-card ${accent}`}>
                <div className="hero-proof-head">
                  <Icon size={18} />
                  <span className="mini-label">{label}</span>
                </div>
                <strong>{title}</strong>
                <p className="card-copy">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="form-panel brutalist-card accent-red"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        <div className="form-panel-header">
          <span className="section-kicker">Brand Brief</span>
          <h2 className="form-panel-title">Tell the AI what this brand needs to feel like.</h2>
          <p className="section-intro">
            Keep the inputs concise and directional. Great keywords usually mix
            one emotional cue, one market cue, and one visual cue.
          </p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="field-group field-span-2">
              <label htmlFor="businessName">Business Name</label>
              <input
                id="businessName"
                name="businessName"
                className="brutalist-input"
                placeholder="BrandForge AI"
                value={formValues.businessName}
                onChange={onChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="industry">Industry</label>
              <input
                id="industry"
                name="industry"
                className="brutalist-input"
                placeholder="AI tools"
                value={formValues.industry}
                onChange={onChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="targetAudience">Target Audience</label>
              <input
                id="targetAudience"
                name="targetAudience"
                className="brutalist-input"
                placeholder="Founders and marketers"
                value={formValues.targetAudience}
                onChange={onChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="keyword1">Keyword 01</label>
              <input
                id="keyword1"
                name="keyword1"
                className="brutalist-input"
                placeholder="Bold"
                value={formValues.keyword1}
                onChange={onChange}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="keyword2">Keyword 02</label>
              <input
                id="keyword2"
                name="keyword2"
                className="brutalist-input"
                placeholder="Modern"
                value={formValues.keyword2}
                onChange={onChange}
                required
              />
            </div>

            <div className="field-group field-span-2">
              <label htmlFor="keyword3">Keyword 03</label>
              <input
                id="keyword3"
                name="keyword3"
                className="brutalist-input"
                placeholder="Magnetic"
                value={formValues.keyword3}
                onChange={onChange}
                required
              />
            </div>
          </div>

          <div className="form-submit-row">
            <button className="brutalist-btn" type="submit" disabled={loading}>
              <Sparkles size={18} />
              {loading ? "Crafting your brand..." : "Generate Brand Identity"}
              {!loading ? <ArrowRight size={18} /> : null}
            </button>

            <span className="helper-text">Exact 3 keywords required for the strongest output.</span>
          </div>

          {keywordPreview.length ? (
            <div className="keyword-row">
              {keywordPreview.map((keyword) => (
                <span key={keyword} className="keyword-chip">
                  {keyword}
                </span>
              ))}
            </div>
          ) : null}

          {error ? <p className="error-text">{error}</p> : null}
        </form>
      </motion.section>
    </div>
  );
}
