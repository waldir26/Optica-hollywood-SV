import { useEffect, useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './ProductDetailModal.css';

const ANGLE_LABELS = {
  frontal: 'Vista Frontal',
  derecha: 'Lateral Derecho',
  izquierda: 'Lateral Izquierdo',
  trasera: 'Vista Trasera',
  detalle: 'Detalle',
};

const GENDER_LABELS = {
  hombre: 'Hombre',
  mujer: 'Mujer',
  ninos: 'Niñ@s',
  unisex: 'Unisex',
};

const STOCK_LABELS = {
  en_stock: 'Disponible en tienda',
  ultimas_unidades: 'Últimas unidades',
  agotado: 'Agotado temporalmente',
};

export default function ProductDetailModal({ product, whatsappNumber, onClose }) {
  const images =
    product?.images && product.images.length > 0
      ? product.images
      : [{ id: 'fallback', image_url: '/logo.png', view_angle: 'frontal' }];

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [product?.id]);

  if (!product) return null;

  const currentImage = images[selectedIndex] || images[0];

  const whatsappMessage = `Hola Hollywood Óptica, me interesa consultar sobre el modelo "${product.name}"${
    product.sku ? ` (Código: ${product.sku})` : ''
  }${product.brand?.name ? ` de la marca ${product.brand.name}` : ''} que vi en su catálogo web.`;

  const whatsappHref = buildWhatsAppLink(whatsappNumber, whatsappMessage);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <span className="modal-brand-title">
            {product.brand?.name || 'Hollywood Óptica'}
          </span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Cerrar ficha"
          >
            <X size={18} />
          </button>
        </div>

        {/* Galería Multi-Ángulo */}
        <div className="gallery-stage">
          <div className="gallery-main-frame">
            <img src={currentImage.image_url} alt={`${product.name} - ${currentImage.view_angle}`} />
          </div>

          <span className="gallery-angle-badge">
            {ANGLE_LABELS[currentImage.view_angle] || 'Vista del producto'}
          </span>

          {images.length > 1 && (
            <div className="gallery-thumbs">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  type="button"
                  className={`thumb-btn ${idx === selectedIndex ? 'active' : ''}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <img src={img.image_url} alt={ANGLE_LABELS[img.view_angle] || 'Vista'} />
                  <span>{ANGLE_LABELS[img.view_angle]?.replace('Vista ', '') || `Vista ${idx + 1}`}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ficha Técnica */}
        <div className="modal-details-body">
          <div>
            <h3 className="modal-product-title">{product.name}</h3>
            {product.sku && <span className="modal-sku">Código: {product.sku}</span>}
          </div>

          <div className="modal-price-tag">
            {product.show_price && product.price != null
              ? `$${Number(product.price).toFixed(2)}`
              : 'Precio: Consultar por WhatsApp'}
          </div>

          {product.description && (
            <p className="modal-description">{product.description}</p>
          )}

          <div className="specs-grid">
            <div className="spec-box">
              <span className="spec-label">Tipo de Aro</span>
              <span className="spec-value">
                {product.frame_type?.name || 'Estándar'}
              </span>
            </div>

            <div className="spec-box">
              <span className="spec-label">Público</span>
              <span className="spec-value">
                {GENDER_LABELS[product.gender] || product.gender}
              </span>
            </div>

            <div className="spec-box">
              <span className="spec-label">Material</span>
              <span className="spec-value">{product.material || 'No especificado'}</span>
            </div>

            <div className="spec-box">
              <span className="spec-label">Disponibilidad</span>
              <span className="spec-value">
                {STOCK_LABELS[product.stock_status] || 'Disponible'}
              </span>
            </div>

            {product.measurements && (
              <div className="spec-box" style={{ gridColumn: '1 / -1' }}>
                <span className="spec-label">Medidas Ópticas</span>
                <span className="spec-value">{product.measurements} mm</span>
              </div>
            )}
          </div>

          {product.measurements && (
            <p className="measures-hint">
              Guía de medidas: Ancho del lente - Ancho del puente - Largo de la varilla (en milímetros).
            </p>
          )}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-cta-btn"
          >
            <MessageCircle size={20} />
            <span>Consultar este modelo por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}