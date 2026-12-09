import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import BrandCarousel from '../../components/BrandCarousel/BrandCarousel';
import ProductCard from '../../components/ProductCard/ProductCard';
import './CatalogSection.css';

const PAGE_SIZE = 8;

const CATEGORIES = [
  { id: 'all', label: 'Todos los modelos' },
  { id: 'aro_oftalmico', label: 'Aros Oftálmicos' },
  { id: 'lente_sol', label: 'Lentes de Sol' },
  { id: 'lente_contacto', label: 'Lentes de Contacto' },
  { id: 'accesorio', label: 'Accesorios' },
];

export default function CatalogSection({
  selectedFrameTypeId,
  onClearFrameTypeFilter,
  onSelectProduct,
}) {
  const [brands, setBrands] = useState([]);
  const [frameTypes, setFrameTypes] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBrandId, setSelectedBrandId] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    async function loadCatalogData() {
      setLoading(true);

      const [brandsRes, frameTypesRes, productsRes] = await Promise.all([
        supabase
          .from('brands')
          .select('*')
          .eq('is_active', true)
          .order('is_featured', { ascending: false })
          .order('name', { ascending: true }),
        supabase
          .from('frame_types')
          .select('*')
          .eq('is_active', true)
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
      if (frameTypesRes.data) setFrameTypes(frameTypesRes.data);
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
  }, [selectedBrandId, selectedCategory, selectedGender, selectedFrameTypeId]);

  const filteredProducts = products.filter((item) => {
    if (selectedBrandId !== 'all' && item.brand_id !== selectedBrandId) return false;
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (selectedGender !== 'all' && item.gender !== selectedGender) return false;
    if (selectedFrameTypeId && selectedFrameTypeId !== 'all' && item.frame_type_id !== selectedFrameTypeId) {
      return false;
    }
    return true;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <section className="section-container">
      <BrandCarousel
        brands={brands}
        selectedBrandId={selectedBrandId}
        onSelectBrand={setSelectedBrandId}
      />

      <div className="filters-panel">
        <div className="horizontal-scroll">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="secondary-filters-row">
          <select
            className="filter-select"
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            aria-label="Filtrar por género"
          >
            <option value="all">Género: Todos</option>
            <option value="hombre">Hombre</option>
            <option value="mujer">Mujer</option>
            <option value="ninos">Niñ@s</option>
            <option value="unisex">Unisex</option>
          </select>

          <select
            className="filter-select"
            value={selectedFrameTypeId || 'all'}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'all') {
                onClearFrameTypeFilter?.();
              } else {
                onClearFrameTypeFilter?.(val);
              }
            }}
            aria-label="Filtrar por tipo de aro"
          >
            <option value="all">Tipo de aro: Todos</option>
            {frameTypes.map((ft) => (
              <option key={ft.id} value={ft.id}>
                {ft.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <h2 className="section-title">
        Catálogo <span className="accent">Disponible</span>
      </h2>

      {loading ? (
        <div className="empty-catalog-box">Cargando catálogo de Hollywood Óptica...</div>
      ) : visibleProducts.length === 0 ? (
        <div className="empty-catalog-box">
          No hay modelos que coincidan con los filtros seleccionados.
        </div>
      ) : (
        <>
          <div className="products-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Ver más modelos ({filteredProducts.length - visibleCount} restantes)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}