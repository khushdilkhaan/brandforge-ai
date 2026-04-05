import { ShieldCheck, Sparkles } from "lucide-react";

const archetypeGuide = {
  hero: {
    band: "Leads with momentum and visible conviction.",
    traits: ["Courageous", "Driven", "Protective"]
  },
  sage: {
    band: "Wins trust through wisdom and clarity.",
    traits: ["Insightful", "Credible", "Calm"]
  },
  creator: {
    band: "Builds differentiation through originality.",
    traits: ["Inventive", "Expressive", "Visionary"]
  },
  magician: {
    band: "Transforms complexity into wonder and possibility.",
    traits: ["Transformative", "Imaginative", "Elevated"]
  },
  explorer: {
    band: "Invites discovery, freedom, and movement.",
    traits: ["Curious", "Independent", "Expansive"]
  },
  caregiver: {
    band: "Centers reassurance, service, and support.",
    traits: ["Warm", "Nurturing", "Reliable"]
  },
  ruler: {
    band: "Projects control, status, and confidence.",
    traits: ["Authoritative", "Polished", "Strategic"]
  },
  rebel: {
    band: "Challenges the category with fearless intent.",
    traits: ["Defiant", "Electric", "Provocative"]
  },
  lover: {
    band: "Builds intimacy, beauty, and emotional pull.",
    traits: ["Magnetic", "Sensory", "Romantic"]
  },
  jester: {
    band: "Feels playful, social, and impossible to ignore.",
    traits: ["Playful", "Witty", "Joyful"]
  },
  everyman: {
    band: "Feels approachable, useful, and familiar.",
    traits: ["Honest", "Grounded", "Friendly"]
  },
  innocent: {
    band: "Signals optimism, simplicity, and hope.",
    traits: ["Pure", "Optimistic", "Clear"]
  }
};

export default function ArchetypeCard({ archetype }) {
  const config =
    archetypeGuide[(archetype.name || "").toLowerCase()] || {
      band: "Designed to feel distinct, memorable, and strategically clear.",
      traits: ["Memorable", "Intentional", "Distinct"]
    };

  return (
    <article className="archetype-card brutalist-card accent-green">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Archetype</span>
          <h3 className="card-title">Personality Anchor</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <ShieldCheck size={18} />
        </span>
      </div>

      <p className="archetype-name">{archetype.name}</p>
      <div className="archetype-band">
        <Sparkles size={16} />
        {config.band}
      </div>
      <p className="card-copy">{archetype.explanation}</p>

      <div className="trait-grid">
        {config.traits.map((trait) => (
          <span key={trait} className="trait-pill">
            {trait}
          </span>
        ))}
      </div>
    </article>
  );
}
