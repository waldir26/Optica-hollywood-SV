import './ProductCard.css';

const GENDER_LABELS = {
  hombre: 'Hombre',
  mujer: 'Mujer',
  ninos: 'Niñ@s',
  unisex: 'Unisex',
};

const STOCK_LABELS = {
  en_stock: 'Disponible',
  ultimas_unidades: 'Últimas piezas',
  agotado: 'Agotado',
};

export default function ProductCard({ product, onSelectProduct }) {
  const mainImage =
    product.images?.find((img) => img.view_angle === 'frontal')?.image_url ||
    product.images?.[0]?.image_url ||
    '/logo.png';

  const stockKey = product.stock_status || 'en_stock';

  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onSelectProduct(product)}
    >
      <div className="product-img-box">
        <span className={`product-stock-pill stock-${stockKey}`}>
          {STOCK_LABELS[stockKey] || 'Disponible'}
        </span>
        <img src={mainImage} alt={product.name} loading="lazy" />
      </div>

      <div className="product-card-body">
        <span className="product-brand-label">
          {product.brand?.name || 'Hollywood Óptica'}
        </span>

        <h4 className="product-name">{product.name}</h4>

        <div className="product-meta-row">
          {product.frame_type?.name && (
            <span className="product-meta-tag">{product.frame_type.name}</span>
          )}
          {product.gender && (
            <span className="product-meta-tag">
              {GENDER_LABELS[product.gender] || product.gender}
            </span>
          )}
          {product.measurements && (
            <span className="product-meta-tag">{product.measurements}</span>
          )}
        </div>

        {product.description && (
          <p className="product-short-desc">{product.description}</p>
        )}

        <div className="product-card-footer">
          <span>
            {product.show_price && product.price != null
              ? `$${Number(product.price).toFixed(2)}`
              : 'Consultar precio'}
          </span>
          <span className="product-detail-hint">Ver vistas →</span>
        </div>
      </div>
    </button>
  );
}