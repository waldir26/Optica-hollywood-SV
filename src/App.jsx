import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import Header from './components/Header/Header';
import BottomNav from './components/BottomNav/BottomNav';
import CatalogSection from './sections/CatalogSection/CatalogSection';
import FrameGuideSection from './sections/FrameGuideSection/FrameGuideSection';
import ProductDetailModal from './components/ProductDetailModal/ProductDetailModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('catalogo');
  const [businessInfo, setBusinessInfo] = useState(null);
  const [selectedFrameTypeId, setSelectedFrameTypeId] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    async function loadBusinessInfo() {
      const { data } = await supabase
        .from('business_info')
        .select('*')
        .limit(1)
        .single();
      if (data) setBusinessInfo(data);
    }
    loadBusinessInfo();
  }, []);

  function handleFrameTypeFilterChange(frameTypeId = 'all') {
    setSelectedFrameTypeId(frameTypeId);
  }

  function handleSelectFrameTypeFromGuide(frameTypeId) {
    setSelectedFrameTypeId(frameTypeId);
    setActiveTab('catalogo');
  }

  return (
    <div className="app-shell">
      <Header
        businessInfo={businessInfo}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      <main>
        {activeTab === 'catalogo' && (
          <CatalogSection
            selectedFrameTypeId={selectedFrameTypeId}
            onClearFrameTypeFilter={handleFrameTypeFilterChange}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}

        {activeTab === 'aros' && (
          <FrameGuideSection
            onSelectFrameTypeForCatalog={handleSelectFrameTypeFromGuide}
          />
        )}

        {activeTab === 'optometrista' && (
          <div className="section-container">
            <h2 className="section-title">
              Conoce a tu <span className="accent">Optometrista</span>
            </h2>
          </div>
        )}

        {activeTab === 'local' && (
          <div className="section-container">
            <h2 className="section-title">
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