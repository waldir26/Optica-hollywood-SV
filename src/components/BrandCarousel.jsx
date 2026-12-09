import './BrandCarousel.css';

export default function BrandCarousel({ brands, selectedBrandId, onSelectBrand }) {
  if (!brands || brands.length === 0) return null;

  return (
    <div className="brand-carousel-section">
      <h3 className="section-title">
        Marcas <span className="accent">Destacadas</span>
      </h3>

      <div className="horizontal-scroll">
        <button
          type="button"
          className={`brand-card ${selectedBrandId === 'all' ? 'active' : ''}`}
          onClick={() => onSelectBrand('all')}
        >
          <span className="brand-name">Todas</span>
        </button>

        {brands.map((brand) => {
          const isSelected = selectedBrandId === brand.id;
          return (
            <button
              key={brand.id}
              type="button"
              className={`brand-card ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectBrand(isSelected ? 'all' : brand.id)}
            >
              {brand.logo_url && (
                <img src={brand.logo_url} alt={brand.name} className="brand-logo" />
              )}
              <span className="brand-name">{brand.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}