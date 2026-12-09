import { ArrowDown } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './HeroSection.css';

const DEFAULT_WHATSAPP = '50363114047';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
      className="hero-whatsapp-svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.43 1.34-1.97 1.42-.52.08-1.18.12-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.41-5.21-4.61-.15-.21-1.24-1.65-1.24-3.15 0-1.5.79-2.24 1.07-2.55.28-.31.61-.39.81-.39.2 0 .41 0 .59.01.19.01.44-.07.69.52.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.31.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.15.28.1 1.79.84 2.1 1 .31.15.51.23.59.36.08.13.08.76-.17 1.46z" />
    </svg>
  );
}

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
              className="hero-whatsapp-btn"
            >
              <WhatsAppIcon />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>

        {heroImageUrl && (
          <div className="hero-visual-area">
            <img
              src={heroImageUrl}
              alt="Hollywood Óptica"
              className="hero-visual-image"
            />
          </div>
        )}
      </div>
    </section>
  );
}