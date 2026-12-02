import { useMemo, useState } from 'react';
import { Check, FileText, Plus, Search } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
  SUPPLY_GRADES,
  SupplyGrade,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductCatalogProps {
  selectedIds: string[];
  onToggleQuoteItem: (product: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
  onGoToQuote: () => void;
}

export function ProductCatalog({
  selectedIds,
  onToggleQuoteItem,
  onInspectProduct,
  onGoToQuote,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All Products');
  const [activeGrade, setActiveGrade] = useState<SupplyGrade>('All Grades');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Products' || product.category === activeCategory;
      const matchesGrade =
        activeGrade === 'All Grades' || product.grades.includes(activeGrade);
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.hsCode.toLowerCase().includes(q);
      return matchesCategory && matchesGrade && matchesSearch;
    });
  }, [activeCategory, activeGrade, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('All Products');
    setActiveGrade('All Grades');
    setSearchQuery('');
  };

  return (
    <section id="products" className="py-16 lg:py-20 bg-white border-b border-[#DDE3DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDE3DE]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#15201A]">
              International Export Product Catalog
            </h2>
            <p className="mt-2 text-base text-[#46544C] max-w-2xl">
              Container-ready product lines available under Greeny Hygiene branding, custom OEM
              private label, or institutional tender supply.
            </p>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-4 bg-[#F2F6F3] border border-[#CFE0D4] rounded-md px-4 py-2.5 shrink-0">
              <span className="text-sm font-medium text-[#15201A] tabular-nums">
                {selectedIds.length} {selectedIds.length === 1 ? 'line' : 'lines'} queued for quote
              </span>
              <button
                type="button"
                onClick={onGoToQuote}
                className="text-sm font-semibold text-[#0F5132] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Proceed to RFQ
              </button>
            </div>
          )}
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F4F2] border border-[#DDE3DE] rounded-md"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#15201A] shadow-xs'
                        : 'text-[#46544C] hover:text-[#15201A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#5A6A60] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, HS code, or product..."
                aria-label="Search export products"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CED6D0] rounded-md text-[#15201A] placeholder:text-[#6B7A71] focus:outline-none focus:border-[#0F5132]"
              />
            </div>
          </div>

          {/* Supply Grade Filter + Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#5A6A60] font-medium mr-1">Supply Mode:</span>
              {SUPPLY_GRADES.map((grade) => {
                const active = activeGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => setActiveGrade(grade)}
                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#0F5132] bg-[#0F5132] text-white'
                        : 'border-[#DDE3DE] bg-white text-[#46544C] hover:border-[#9FB0A5]'
                    }`}
                  >
                    {grade}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#5A6A60] tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} export lines
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 p-12 border border-[#DDE3DE] rounded-lg bg-[#F8F9F7] text-center">
            <p className="font-display font-semibold text-base text-[#15201A]">
              No matching export lines found
            </p>
            <p className="mt-1 text-sm text-[#46544C]">
              Try clearing your search query or switching to All Products.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const isSelected = selectedIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="flex flex-col border border-[#DDE3DE] rounded-lg bg-white overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 Image Container */}
                  <div className="aspect-[4/3] w-full bg-[#F2F4F2] border-b border-[#DDE3DE] overflow-hidden">
                    <ProductImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      fallbackSubtitle={`${product.category} · ${product.sku}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
                    <div>
                      {/* Zero-pill unboxed metadata with typographic separators */}
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#5A6A60]">
                        <span className="font-medium text-[#0F5132]">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{product.sku}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{product.hsCode}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#15201A] leading-snug">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#46544C] leading-relaxed">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EEF2EE] space-y-4">
                      {/* Export Logistics Specs */}
                      <dl className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <dt className="text-[#5A6A60]">Export MOQ</dt>
                          <dd className="font-mono font-medium text-[#15201A] tabular-nums mt-0.5">
                            {product.moq}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#5A6A60]">Container Capacity</dt>
                          <dd className="font-mono font-medium text-[#15201A] tabular-nums mt-0.5 truncate">
                            {product.containerLoad}
                          </dd>
                        </div>
                      </dl>

                      {/* Action Row */}
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#15201A] bg-white border border-[#CED6D0] hover:border-[#0F5132] hover:text-[#0F5132] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Specifications
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleQuoteItem(product)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-[#E5EFE8] text-[#0F5132] border border-[#0F5132]/40'
                              : 'bg-[#0F5132] text-white hover:bg-[#0B3D26]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              In Quote List
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Add to Quote
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
