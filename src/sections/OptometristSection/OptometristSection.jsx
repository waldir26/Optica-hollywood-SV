import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './OptometristSection.css';

const DEFAULT_WHATSAPP = '50363114047';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.43 1.34-1.97 1.42-.52.08-1.18.12-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.41-5.21-4.61-.15-.21-1.24-1.65-1.24-3.15 0-1.5.79-2.24 1.07-2.55.28-.31.61-.39.81-.39.2 0 .41 0 .59.01.19.01.44-.07.69.52.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.31.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.15.28.1 1.79.84 2.1 1 .31.15.51.23.59.36.08.13.08.76-.17 1.46z" />
    </svg>
  );
}

export default function OptometristSection({ whatsappNumber }) {
  const [specialist, setSpecialist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadOptometrist() {
      setLoading(true);

      const { data, error } = await supabase
        .from('optometrists')
        .select('*')
        .eq('is_active', true)
        .limit(1)
        .maybeSingle();

      if (!active) return;

      if (!error && data) {
        setSpecialist(data);
      } else {
        setSpecialist(null);
      }

      setLoading(false);
    }

    loadOptometrist();
    return () => {
      active = false;
    };
  }, []);

  const fullName = specialist?.full_name || 'Especialista en Optometría';
  const specialty = specialist?.specialty || 'Atención Optométrica';
  const licenseNumber = specialist?.license_number || '';
  const bio =
    specialist?.bio ||
    'Evaluación visual enfocada en nitidez, confort y adaptación precisa de cristales y aros según tu estilo de vida.';
  const photoUrl = specialist?.photo_url || '/hero-optica.png';
  const videoUrl = specialist?.video_url || '';

  const waHref = buildWhatsAppLink(
    whatsappNumber || DEFAULT_WHATSAPP,
    `Hola Hollywood Óptica, me gustaría agendar o consultar evaluación visual con ${fullName}.`
  );

  return (
    <section
      id="especialista"
      className="optometrist-section"
      aria-label="Especialista en optometría de Hollywood Óptica"
    >
      <div className="optometrist-inner">
        <div className="optometrist-info">
          <span className="optometrist-kicker">{specialty}</span>

          <h2 className="section-heading">
            {loading ? (
              <>
                Cargando <span className="accent">especialista</span>
              </>
            ) : (
              <>
                {fullName}
              </>
            )}
          </h2>

          {licenseNumber && (
            <p className="optometrist-license">Registro / Licencia: {licenseNumber}</p>
          )}

          <p className="optometrist-bio">{bio}</p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="optometrist-wa-btn"
          >
            <WhatsAppIcon />
            <span>Agendar consulta por WhatsApp</span>
          </a>
        </div>

        <div className="optometrist-media-col">
          {videoUrl ? (
            <div className="optometrist-video-wrap">
              <video
                src={videoUrl}
                poster={photoUrl}
                controls
                playsInline
                preload="metadata"
                className="optometrist-video"
              />
            </div>
          ) : (
            <div className="optometrist-photo-wrap">
              <img
                src={photoUrl}
                alt={fullName}
                className="optometrist-photo"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}