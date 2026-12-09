import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import BrandCarousel from '../../components/BrandCarousel/BrandCarousel';
import ProductCard from '../../components/ProductCard/ProductCard';
import './CatalogSection.css';

const PAGE_SIZE = 8;

const GENDERS = [
  { id: 'all', label: 'Todos' },
  { id: 'hombre', label: 'Hombre' },
  { id: 'mujer', label: 'Mujer' },
  { id: 'ninos', label: 'Niñ@s' },
  { id: 'unisex', label: 'Unisex' },
];

const CATALOG_SECTIONS = [
  { id: 'all', label: 'Todo el Catálogo' },
  { id: 'aro_oftalmico', label: 'Aros Oftálmicos' },
  { id: 'lente_sol', label: 'Lentes de Sol' },
  { id: 'lente_contacto', label: 'Lentes de Contacto' },
  { id: 'accesorio', label: 'Accesorios' },
];

const CATEGORY_GROUPS = [
  { id: 'aro_oftalmico', title: 'Aros', accent: 'Oftálmicos' },
  { id: 'lente_sol', title: 'Lentes', accent: 'de Sol' },
  { id: 'lente_contacto', title: 'Lentes', accent: 'de Contacto' },
  { id: 'accesorio', title: 'Accesorios', accent: 'Ópticos' },
];

export default function CatalogSection({
  selectedFrameTypeId,
  onClearFrameTypeFilter,
  onSelectProduct,
}) {
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBrandId, setSelectedBrandId] = useState('all');
  const [activeSection, setActiveSection] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    async function loadCatalogData() {
      setLoading(true);

      const [brandsRes, productsRes] = await Promise.all([
        supabase
          .from('brands')
          .select('*')
          .eq('is_active', true)
          .order('is_featured', { ascending: false })
          .order('name', { ascending: true }),
        supabase
          .from('products')
          .select(`
            *,
            brand:brands(id, name, logo_url),
            frame_type:frame_types(id, name),
            images:product_images(id, image_url, view_angle, sort_order)
          `)
          .eq('is_active', true)
          .order('created_at', { ascending: false }),
      ]);

      if (brandsRes.data) setBrands(brandsRes.data);
      if (productsRes.data) {
        const sortedProducts = productsRes.data.map((item) => ({
          ...item,
          images: [...(item.images || [])].sort(
            (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
          ),
        }));
        setProducts(sortedProducts);
      }

      setLoading(false);
    }

    loadCatalogData();
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedBrandId, activeSection, selectedGender, selectedFrameTypeId]);

  const baseFilteredProducts = products.filter((item) => {
    if (selectedBrandId !== 'all' && item.brand_id !== selectedBrandId) return false;
    if (selectedGender !== 'all' && item.gender !== selectedGender) return false;
    if (
      selectedFrameTypeId &&
      selectedFrameTypeId !== 'all' &&
      item.frame_type_id !== selectedFrameTypeId
    ) {
      return false;
    }
    return true;
  });

  const singleSectionProducts =
    activeSection === 'all'
      ? baseFilteredProducts
      : baseFilteredProducts.filter((item) => item.category === activeSection);

  const visibleSingleProducts = singleSectionProducts.slice(0, visibleCount);
  const hasMoreSingle = visibleCount < singleSectionProducts.length;

  return (
    <section className="section-container">
      {/* Navegación por secciones del catálogo */}
      <div className="section-tabs-bar" role="tablist" aria-label="Secciones del catálogo">
        {CATALOG_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`section-pill-btn ${activeSection === sec.id ? 'active' : ''}`}
            onClick={() => {
              setActiveSection(sec.id);
              if (sec.id !== 'aro_oftalmico' && selectedFrameTypeId !== 'all') {
                onClearFrameTypeFilter?.('all');
              }
            }}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Carrusel de marcas */}
      <BrandCarousel
        brands={brands}
        selectedBrandId={selectedBrandId}
        onSelectBrand={setSelectedBrandId}
      />

      {/* Sección dedicada de Géneros */}
      <div className="gender-section">
        <h3 className="section-title">
          Sección por <span className="accent">Género</span>
        </h3>
        <div className="gender-grid">
          {GENDERS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`gender-card-btn ${selectedGender === g.id ? 'active' : ''}`}
              onClick={() => setSelectedGender(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="empty-catalog-box">Cargando catálogo de Hollywood Óptica...</div>
      ) : activeSection === 'all' ? (
        /* Vista dividida por secciones: Aros Oftálmicos, Lentes de Sol, Lentes de Contacto, Accesorios */
        <div>
          {CATEGORY_GROUPS.map((group) => {
            const itemsInGroup = baseFilteredProducts.filter(
              (item) => item.category === group.id
            );

            return (
              <div key={group.id} className="category-group-section">
                <div className="category-group-header">
                  <h2 className="section-title" style={{ marginBottom: 0 }}>
                    {group.title} <span className="accent">{group.accent}</span>
                  </h2>
                  <span className="category-group-count">
                    {itemsInGroup.length} {itemsInGroup.length === 1 ? 'modelo' : 'modelos'}
                  </span>
                </div>

                {itemsInGroup.length === 0 ? (
                  <div className="empty-catalog-box">
                    Sin modelos registrados en {group.title} {group.accent}.
                  </div>
                ) : (
                  <div className="products-grid">
                    {itemsInGroup.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelectProduct={onSelectProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Vista enfocada en una sola sección (Aros Oftálmicos, Lentes de Sol, Lentes de Contacto o Accesorios) */
        <div>
          <div className="category-group-header">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              {CATALOG_SECTIONS.find((s) => s.id === activeSection)?.label}
            </h2>
            <span className="category-group-count">
              {singleSectionProducts.length} modelos
            </span>
          </div>

          {visibleSingleProducts.length === 0 ? (
            <div className="empty-catalog-box">
              No hay modelos disponibles en esta sección con la selección actual.
            </div>
          ) : (
            <>
              <div className="products-grid">
                {visibleSingleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={onSelectProduct}
                  />
                ))}
              </div>

              {hasMoreSingle && (
                <div className="load-more-wrap">
                  <button
                    type="button"
                    className="load-more-btn"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Ver más ({singleSectionProducts.length - visibleCount} restantes)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}