import './FrameGuideSection.css';

const FRAME_SILHOUETTES = [
  {
    id: 'redondo',
    name: 'Redondo',
    desc: 'Clásico y equilibrado, ideal para rostros angulosos.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <circle cx="17" cy="13" r="9.5" />
        <circle cx="47" cy="13" r="9.5" />
        <path d="M26.5 12.5c2-1.8 9-1.8 11 0" strokeLinecap="round" />
        <path d="M3 11.5h4.5M56.5 11.5H61" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'cuadrado',
    name: 'Cuadrado',
    desc: 'Estructura firme con carácter editorial definido.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <rect x="7" y="4.5" width="20" height="17" rx="3" />
        <rect x="37" y="4.5" width="20" height="17" rx="3" />
        <path d="M27 11h10" strokeLinecap="round" />
        <path d="M3 9.5h4M57 9.5h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'aviador',
    name: 'Aviador',
    desc: 'Doble puente y caída suave con aire atemporal.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <path d="M7.5 6.5h19.5l-2.2 13.5c-.4 2.2-3.5 3.2-7.5 3.2s-7.1-1-7.5-3.2L7.5 6.5z" />
        <path d="M37 6.5h19.5l-2.3 13.5c-.4 2.2-3.5 3.2-7.5 3.2s-7.1-1-7.5-3.2L37 6.5z" />
        <path d="M27 8.5h10M27 11.5h10" strokeLinecap="round" />
        <path d="M3 8l4.5-.8M56.5 7.2L61 8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'cat-eye',
    name: 'Cat-Eye',
    desc: 'Borde superior elevado que realza la expresión.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <path d="M6.5 6.5l20.5 3.5-2.5 10.5c-2.5 2-9 2-12.5 0-3-1.7-5-7.5-5.5-14z" />
        <path d="M57.5 6.5L37 10l2.5 10.5c2.5 2 9 2 12.5 0 3-1.7 5-7.5 5.5-14z" />
        <path d="M27 11.5h10" strokeLinecap="round" />
        <path d="M2.5 5.5l4 1M57.5 6.5l4-1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'rectangular',
    name: 'Rectangular',
    desc: 'Línea limpia, ligera y versátil para uso diario.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <rect x="7" y="6.5" width="20.5" height="13" rx="2.5" />
        <rect x="36.5" y="6.5" width="20.5" height="13" rx="2.5" />
        <path d="M27.5 11.5h9" strokeLinecap="round" />
        <path d="M3 10h4M57 10h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'ovalado',
    name: 'Ovalado',
    desc: 'Contorno suave y discreto de ajuste cómodo.',
    renderSvg: () => (
      <svg viewBox="0 0 64 26" fill="none" stroke="currentColor" strokeWidth="2.1" className="frame-silhouette-svg" aria-hidden="true">
        <ellipse cx="17" cy="13" rx="10" ry="7.5" />
        <ellipse cx="47" cy="13" rx="10" ry="7.5" />
        <path d="M27 12.5h10" strokeLinecap="round" />
        <path d="M3 11.5h4M57 11.5h4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function FrameGuideSection({
  selectedFrameTypeId = 'all',
  onSelectFrameType,
}) {
  function handleClick(id) {
    if (!onSelectFrameType) return;
    if (String(selectedFrameTypeId) === String(id)) {
      onSelectFrameType('all');
    } else {
      onSelectFrameType(id);
    }
  }

  return (
    <section
      id="tipos-de-aro"
      className="frame-guide-section"
      aria-label="Guía de tipos de aro"
    >
      <div className="frame-guide-inner">
        <div className="frame-guide-header">
          <span className="frame-guide-kicker">Guía de Siluetas</span>
          <h2 className="section-heading">
            Tipos de <span className="accent">Aro</span>
          </h2>
          <p className="frame-guide-subtitle">
            Elige una silueta para filtrar los modelos del catálogo según tu estilo y forma de rostro.
          </p>
        </div>

        <div className="frame-types-grid">
          {FRAME_SILHOUETTES.map((frame) => {
            const isActive = String(selectedFrameTypeId) === String(frame.id);
            return (
              <button
                key={frame.id}
                type="button"
                className={`frame-type-card ${isActive ? 'active' : ''}`}
                onClick={() => handleClick(frame.id)}
                aria-pressed={isActive}
              >
                {frame.renderSvg()}
                <span className="frame-type-name">{frame.name}</span>
                <span className="frame-type-desc">{frame.desc}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}