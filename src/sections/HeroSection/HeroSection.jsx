import { ImagePlus, MessageCircle, ArrowDown } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './HeroSection.css';

const DEFAULT_WHATSAPP = '50363114047';

export default function HeroSection({ whatsappNumber, onExploreCatalog }) {
  const waHref = buildWhatsAppLink(
    whatsappNumber || DEFAULT_WHATSAPP,
    'Hola Hollywood Óptica, me gustaría consultar por aros, lentes o agendar evaluación visual.'
  );

  return (
    <section className="hero-section" aria-label="Presentación de Hollywood Óptica">
      <div className="hero-grid">
        <div className="hero-content">
          <span className="hero-eyebrow">Hollywood Óptica</span>

          <h1 className="hero-title">
            Precisión visual y estilo <span className="accent">a tu medida</span>
          </h1>

          <p className="hero-description">
            Aros oftálmicos, lentes de sol, lentes de contacto y atención optométrica
            pensada para acompañarte todos los días.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={onExploreCatalog}
            >
              <span>Ver catálogo</span>
              <ArrowDown size={16} />
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-secondary"
            >
              <MessageCircle size={16} />
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="hero-media-slot" aria-label="Espacio reservado para imagen principal">
          <ImagePlus size={28} color="var(--gold-primary)" />
          <strong>Espacio reservado para imagen del Hero</strong>
          <span>Aquí colocaremos tu fotografía principal de Hollywood Óptica</span>
        </div>
      </div>
    </section>
  );
}