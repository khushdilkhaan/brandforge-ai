import { Palette } from "lucide-react";

export default function ColorPaletteCard({ palette = [] }) {
  const colors = palette.slice(0, 5);

  return (
    <article className="palette-card brutalist-card accent-green">
      <div className="card-header">
        <div className="card-title-block">
          <span className="section-kicker">Palette</span>
          <h3 className="card-title">Primary Color System</h3>
        </div>

        <span className="card-icon" aria-hidden="true">
          <Palette size={18} />
        </span>
      </div>

      <div className="palette-bar" aria-hidden="true">
        {colors.map((color) => (
          <span
            key={`bar-${color.hex}`}
            style={{ backgroundColor: color.hex }}
          />
        ))}
      </div>

      <div className="swatch-grid">
        {colors.map((color, index) => (
          <div key={`${color.name}-${color.hex}`} className="swatch-item">
            <div
              className="swatch-block"
              style={{ backgroundColor: color.hex }}
              aria-label={`${color.name} ${color.hex}`}
            />
            <div className="swatch-info">
              <span className="mini-label">Tone 0{index + 1}</span>
              <strong>{color.name}</strong>
              <span>{color.hex}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
