import { ArrowDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './HeroSection.css';

const DEFAULT_WHATSAPP = '50363114047';

export default function HeroSection({
  whatsappNumber,
  heroImageUrl,
  onExploreCatalog,
}) {
  const waHref = buildWhatsAppLink(
    whatsappNumber || DEFAULT_WHATSAPP,
    'Hola Hollywood Óptica, me gustaría consultar por aros, lentes o agendar evaluación visual.'
  );

  return (
    <section className="hero-band" aria-label="Presentación de Hollywood Óptica">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="hero-kicker">Hollywood Óptica</span>

          <h1 className="hero-headline">
            Mirada clara, <em>estilo</em> con carácter
          </h1>

          <p className="hero-lead">
            Aros oftálmicos, lentes de sol, lentes de contacto y atención optométrica
            cuidada en cada detalle para tu día a día.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="hero-primary-btn"
              onClick={onExploreCatalog}
            >
              <span>Explorar catálogo</span>
              <ArrowDown size={16} />
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-secondary-link"
            >
              <MessageCircle size={16} />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="hero-visual-area">
          {heroImageUrl && (
            <img
              src={heroImageUrl}
              alt="Hollywood Óptica"
              className="hero-visual-image"
            />
          )}
        </div>
      </div>
    </section>
  );
}