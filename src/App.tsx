import { useMemo, useState } from 'react';
import { PRODUCTS, ProductItem } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductSpecModal } from './components/ProductSpecModal';
import { ManufacturingSection } from './components/ManufacturingSection';
import { CertificationsAndExport } from './components/CertificationsAndExport';
import { ExportQuoteSection } from './components/ExportQuoteSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);

  const selectedProducts = useMemo(
    () => PRODUCTS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const handleToggleQuoteItem = (product: ProductItem) => {
    setSelectedIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#15201A]">
      <Navbar
        quoteCount={selectedIds.length}
        onRequestQuote={() => scrollToSection('quote')}
      />

      <main className="flex-1">
        <Hero
          onExploreCatalog={() => scrollToSection('products')}
          onRequestQuote={() => scrollToSection('quote')}
        />

        <ProductCatalog
          selectedIds={selectedIds}
          onToggleQuoteItem={handleToggleQuoteItem}
          onInspectProduct={(product) => setInspectedProduct(product)}
          onGoToQuote={() => scrollToSection('quote')}
        />

        <ManufacturingSection onRequestQuote={() => scrollToSection('quote')} />

        <CertificationsAndExport />

        <ExportQuoteSection
          selectedProducts={selectedProducts}
          onToggleQuoteItem={handleToggleQuoteItem}
          onClearSelected={() => setSelectedIds([])}
        />
      </main>

      <Footer />

      <ProductSpecModal
        product={inspectedProduct}
        isSelected={inspectedProduct ? selectedIds.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onToggleQuoteItem={handleToggleQuoteItem}
        onProceedToQuote={() => scrollToSection('quote')}
      />
    </div>
  );
}
