import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';
import './CatalogSection.css';

const GENDER_OPTIONS = [
  { id: 'all', label: 'Todos' },
  { id: 'hombre', label: 'Hombre' },
  { id: 'mujer', label: 'Mujer' },
  { id: 'ninos', label: 'Niñ@s' },
  { id: 'unisex', label: 'Unisex' },
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesGender(product, selectedGender) {
  if (selectedGender === 'all') return true;
  const g = normalizeText(product.gender || product.genero || '');
  if (!g) return selectedGender === 'unisex';

  if (selectedGender === 'hombre') return g.includes('hombre') || g.includes('masculino') || g === 'm';
  if (selectedGender === 'mujer') return g.includes('mujer') || g.includes('femenino') || g === 'f';
  if (selectedGender === 'ninos') return g.includes('nino') || g.includes('nina') || g.includes('infantil') || g.includes('kid');
  if (selectedGender === 'unisex') return g.includes('unisex');
  return true;
}

function getProductImage(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images[0];
  }
  return product.image_url || product.photo_url || '/hero-optica.png';
}

function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return null;
  return `$${num.toFixed(2)}`;
}

export default function CatalogSection({
  selectedFrameTypeId = 'all',
  onClearFrameTypeFilter,
  onSelectProduct,
}) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      setLoading(true);

      const [{ data: catsData }, { data: prodsData, error }] = await Promise.all([
        supabase.from('categories').select('*').order('created_at', { ascending: true }),
        supabase.from('products').select('*').order('created_at', { ascending: false }),
      ]);

      if (!active) return;

      if (Array.isArray(catsData)) {
        setCategories(catsData);
      } else {
        setCategories([]);
      }

      if (!error && Array.isArray(prodsData)) {
        setProducts(prodsData);
      } else {
        setProducts([]);
      }

      setLoading(false);
    }

    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  const categoryMap = useMemo(() => {
    const map = {};
    for (const cat of categories) {
      map[String(cat.id)] = cat.name || 'Categoría';
    }
    return map;
  }, [categories]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (item.is_available === false) return false;

      if (selectedFrameTypeId && selectedFrameTypeId !== 'all') {
        const matchesFrame =
          String(item.frame_type_id || '') === String(selectedFrameTypeId) ||
          normalizeText(item.frame_type || '') === normalizeText(selectedFrameTypeId);
        if (!matchesFrame) return false;
      }

      if (!matchesGender(item, selectedGender)) return false;

      if (selectedCategoryId !== 'all') {
        if (String(item.category_id || '') !== String(selectedCategoryId)) return false;
      }

      return true;
    });
  }, [products, selectedFrameTypeId, selectedGender, selectedCategoryId]);

  const sectionsToRender = useMemo(() => {
    if (selectedCategoryId !== 'all') {
      const catName = categoryMap[String(selectedCategoryId)] || 'Categoría';
      return filteredProducts.length > 0
        ? [{ id: selectedCategoryId, label: catName, items: filteredProducts }]
        : [];
    }

    const grouped = [];

    for (const cat of categories) {
      const items = filteredProducts.filter((p) => String(p.category_id || '') === String(cat.id));
      if (items.length > 0) {
        grouped.push({
          id: String(cat.id),
          label: cat.name || 'Categoría',
          items,
        });
      }
    }

    const uncategorizedOrOther = filteredProducts.filter(
      (p) => !p.category_id || !categoryMap[String(p.category_id)]
    );
    if (uncategorizedOrOther.length > 0) {
      grouped.push({
        id: 'general',
        label: 'Modelos Destacados',
        items: uncategorizedOrOther,
      });
    }

    return grouped;
  }, [selectedCategoryId, categoryMap, filteredProducts, categories]);

  return (
    <section className="catalog-wrap" aria-label="Catálogo de productos">
      <div className="catalog-toolbar">
        <div className="catalog-tabs" role="tablist" aria-label="Categorías del catálogo">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            className={`catalog-tab-btn ${selectedCategoryId === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategoryId('all')}
          >
            Todo el Catálogo
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={String(selectedCategoryId) === String(cat.id)}
              className={`catalog-tab-btn ${String(selectedCategoryId) === String(cat.id) ? 'active' : ''}`}
              onClick={() => setSelectedCategoryId(String(cat.id))}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="gender-filter-group" role="group" aria-label="Filtrar por género">
          <span className="gender-label">Género</span>
          {GENDER_OPTIONS.map((gender) => (
            <button
              key={gender.id}
              type="button"
              className={`gender-pill ${selectedGender === gender.id ? 'active' : ''}`}
              onClick={() => setSelectedGender(gender.id)}
            >
              {gender.label}
            </button>
          ))}
        </div>
      </div>

      {selectedFrameTypeId && selectedFrameTypeId !== 'all' && (
        <div className="active-filter-bar">
          <span>Filtro activo por tipo de aro</span>
          <button
            type="button"
            className="clear-filter-btn"
            onClick={() => onClearFrameTypeFilter && onClearFrameTypeFilter('all')}
          >
            Limpiar filtro
          </button>
        </div>
      )}

      {loading ? (
        <div className="catalog-grid">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="catalog-skeleton-card" />
          ))}
        </div>
      ) : sectionsToRender.length === 0 ? (
        <div className="catalog-empty">
          <p>No hay modelos disponibles con este filtro por el momento.</p>
          {(selectedCategoryId !== 'all' ||
            selectedGender !== 'all' ||
            (selectedFrameTypeId && selectedFrameTypeId !== 'all')) && (
            <button
              type="button"
              className="reset-all-btn"
              onClick={() => {
                setSelectedCategoryId('all');
                setSelectedGender('all');
                if (onClearFrameTypeFilter) onClearFrameTypeFilter('all');
              }}
            >
              Ver todo el catálogo
            </button>
          )}
        </div>
      ) : (
        <div className="catalog-sections-stack">
          {sectionsToRender.map((sec) => (
            <div key={sec.id} className="catalog-category-block">
              <div className="catalog-category-header">
                <h2 className="section-heading">
                  {sec.label} <span className="accent">({sec.items.length})</span>
                </h2>
              </div>

              <div className="catalog-grid">
                {sec.items.map((product) => {
                  const priceLabel = formatPrice(product.price);
                  const imgSrc = getProductImage(product);

                  return (
                    <article
                      key={product.id}
                      className="product-card"
                      onClick={() => onSelectProduct && onSelectProduct(product)}
                    >
                      <div className="product-media">
                        <img
                          src={imgSrc}
                          alt={product.name || 'Modelo óptico'}
                          className="product-img"
                          loading="lazy"
                        />
                      </div>

                      <div className="product-body">
                        <div className="product-meta">
                          {product.brand && <span className="product-brand">{product.brand}</span>}
                          {product.gender && <span className="product-gender">{product.gender}</span>}
                        </div>

                        <h3 className="product-title">{product.name || 'Modelo sin nombre'}</h3>

                        {priceLabel && <p className="product-price">{priceLabel}</p>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}