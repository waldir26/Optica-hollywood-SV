import { useEffect, useState } from 'react';
import { Award, CalendarCheck, Video } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './OptometristSection.css';

const DEFAULT_WHATSAPP = '50363114047';

export default function OptometristSection({ whatsappNumber }) {
  const [optometrist, setOptometrist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOptometrist() {
      setLoading(true);
      const { data } = await supabase
        .from('optometrists')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (data) setOptometrist(data);
      setLoading(false);
    }

    loadOptometrist();
  }, []);

  const targetPhone = whatsappNumber || DEFAULT_WHATSAPP;
  const bookingLink = buildWhatsAppLink(
    targetPhone,
    'Hola Hollywood Óptica, me gustaría agendar una cita para examen de la vista con el optometrista.'
  );

  return (
    <section className="section-container">
      <h2 className="section-title">
        Conoce a tu <span className="accent">Optometrista</span>
      </h2>

      {loading ? (
        <div className="empty-catalog-box">Cargando perfil del especialista...</div>
      ) : !optometrist ? (
        <div className="empty-catalog-box">
          Pronto conocerás aquí a nuestro especialista en salud visual.
        </div>
      ) : (
        <div className={`optometrist-layout ${optometrist.video_url ? 'has-video' : ''}`}>
          <article className="optometrist-profile-card">
            <div className="optometrist-header">
              <img
                src={optometrist.photo_url || '/logo.png'}
                alt={optometrist.full_name}
                className="optometrist-avatar"
              />

              <div>
                <span className="optometrist-role-badge">
                  {optometrist.specialty || 'Optometría Clínica'}
                </span>
                <h3 className="optometrist-name">{optometrist.full_name}</h3>
                {optometrist.license_number && (
                  <span className="optometrist-license">
                    <Award size={14} color="var(--gold-primary)" />
                    <span>Junta / Registro: {optometrist.license_number}</span>
                  </span>
                )}
              </div>
            </div>

            {optometrist.bio && (
              <p className="optometrist-bio">{optometrist.bio}</p>
            )}

            <a
              href={bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="optometrist-cta-btn"
            >
              <CalendarCheck size={19} />
              <span>Agendar examen visual por WhatsApp</span>
            </a>
          </article>

          {optometrist.video_url && (
            <div className="optometrist-video-card">
              <div className="video-card-label">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Video size={16} color="var(--gold-primary)" />
                  Mensaje de bienvenida
                </span>
                <span className="video-duration-pill">Video corto</span>
              </div>

              <video
                className="optometrist-video-player"
                src={optometrist.video_url}
                poster={optometrist.photo_url || undefined}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}