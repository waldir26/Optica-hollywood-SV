import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/businessHelpers';
import './ProductDetailModal.css';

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

function getGallery(product) {
  if (!product) return ['/hero-optica.png'];
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.filter(Boolean);
  }
  const single = product.image_url || product.photo_url;
  return single ? [single] : ['/hero-optica.png'];
}

function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return null;
  return `$${num.toFixed(2)}`;
}

export default function ProductDetailModal({
  product,
  whatsappNumber,
  onClose,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose && onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const gallery = useMemo(() => getGallery(product), [product]);

  if (!product) return null;

  const currentImg = gallery[activeIndex] || gallery[0] || '/hero-optica.png';
  const priceLabel = formatPrice(product.price);
  const productName = product.name || 'Modelo óptico';

  const waHref = buildWhatsAppLink(
    whatsappNumber || DEFAULT_WHATSAPP,
    `Hola Hollywood Óptica, me interesa este modelo: ${productName}${priceLabel ? ` (${priceLabel})` : ''}.`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={productName}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
        >
          <X size={18} />
        </button>

        <div className="modal-content-grid">
          <div>
            <div className="modal-media-box">
              <img src={currentImg} alt={productName} className="modal-img" />
            </div>

            {gallery.length > 1 && (
              <div className="modal-thumbs">
                {gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    className={`modal-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Ver imagen ${idx + 1}`}
                  >
                    <img src={src} alt={`${productName} vista ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal-details">
            <div className="modal-tags">
              {product.brand && <span className="modal-tag">{product.brand}</span>}
              {product.gender && <span className="modal-tag">{product.gender}</span>}
            </div>

            <h2 className="modal-title">{productName}</h2>

            {priceLabel && <p className="modal-price">{priceLabel}</p>}

            {product.description && (
              <p className="modal-description">{product.description}</p>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-wa-btn"
            >
              <WhatsAppIcon />
              <span>Consultar este modelo por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}