import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import Header from './components/Header/Header';
import BottomNav from './components/BottomNav/BottomNav';
import HeroSection from './sections/HeroSection/HeroSection';
import CatalogSection from './sections/CatalogSection/CatalogSection';
import FrameGuideSection from './sections/FrameGuideSection/FrameGuideSection';
import OptometristSection from './sections/OptometristSection/OptometristSection';
import ProductDetailModal from './components/ProductDetailModal/ProductDetailModal';

const THEME_STORAGE_KEY = 'hollywood_optica_theme';

export default function App() {
  const [activeTab, setActiveTab] = useState('catalogo');
  const [businessInfo, setBusinessInfo] = useState(null);
  const [selectedFrameTypeId, setSelectedFrameTypeId] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    async function loadBusinessInfo() {
      const { data, error } = await supabase
        .from('business_info')
        .select('*')
        .limit(1)
        .maybeSingle();
      if (!error && data) setBusinessInfo(data);
    }
    loadBusinessInfo();
  }, []);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleFrameTypeFilterChange(frameTypeId = 'all') {
    setSelectedFrameTypeId(frameTypeId);
  }

  function handleSelectFrameTypeFromGuide(frameTypeId) {
    setSelectedFrameTypeId(frameTypeId);
    setActiveTab('catalogo');
  }

  function scrollToCatalog() {
    const el = document.getElementById('catalogo-secciones');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="app-shell">
      <Header
        businessInfo={businessInfo}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        {activeTab === 'catalogo' && (
          <>
            <HeroSection
              whatsappNumber={businessInfo?.whatsapp_number}
              onExploreCatalog={scrollToCatalog}
            />
            <div id="catalogo-secciones">
              <CatalogSection
                selectedFrameTypeId={selectedFrameTypeId}
                onClearFrameTypeFilter={handleFrameTypeFilterChange}
                onSelectProduct={(product) => setSelectedProduct(product)}
              />
            </div>
          </>
        )}

        {activeTab === 'aros' && (
          <FrameGuideSection
            onSelectFrameTypeForCatalog={handleSelectFrameTypeFromGuide}
          />
        )}

        {activeTab === 'optometrista' && (
          <OptometristSection
            whatsappNumber={businessInfo?.whatsapp_number}
          />
        )}

        {activeTab === 'local' && (
          <div className="page-container">
            <h2 className="section-heading">
              Nuestra <span className="accent">Óptica y Servicios</span>
            </h2>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <ProductDetailModal
        product={selectedProduct}
        whatsappNumber={businessInfo?.whatsapp_number}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}