import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import './FrameGuideSection.css';

export default function FrameGuideSection({ onSelectFrameTypeForCatalog }) {
  const [frameTypes, setFrameTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFrameTypes() {
      setLoading(true);
      const { data } = await supabase
        .from('frame_types')
        .select('*')
        .eq('is_active', true)
        .order('name', { ascending: true });

      if (data) setFrameTypes(data);
      setLoading(false);
    }

    loadFrameTypes();
  }, []);

  return (
    <section className="section-container">
      <h2 className="section-title">
        Guía de <span className="accent">Tipos de Aros</span>
      </h2>

      {loading ? (
        <div className="empty-catalog-box">Cargando guía de tipos de aros...</div>
      ) : frameTypes.length === 0 ? (
        <div className="empty-catalog-box">
          Aún no hay tipos de aro publicados en la guía.
        </div>
      ) : (
        <div className="frame-guide-grid">
          {frameTypes.map((frame) => (
            <article key={frame.id} className="frame-guide-card">
              <div className="frame-guide-img-box">
                <img
                  src={frame.example_image_url || '/logo.png'}
                  alt={frame.name}
                  loading="lazy"
                />
              </div>

              <div className="frame-guide-body">
                <h3 className="frame-guide-title">{frame.name}</h3>

                {frame.description && (
                  <p className="frame-guide-desc">{frame.description}</p>
                )}

                <div className="frame-guide-meta">
                  {frame.ideal_for && (
                    <div className="frame-meta-line">
                      <strong>Ventajas / Uso ideal:</strong> {frame.ideal_for}
                    </div>
                  )}
                  {frame.recommended_face && (
                    <div className="frame-meta-line">
                      <strong>Rostro recomendado:</strong> {frame.recommended_face}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="frame-filter-cta"
                  onClick={() => onSelectFrameTypeForCatalog(frame.id)}
                >
                  <span>Ver modelos con este aro</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}