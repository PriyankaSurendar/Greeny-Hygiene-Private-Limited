import { useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { ProductItem } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductSpecModalProps {
  product: ProductItem | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleQuoteItem: (product: ProductItem) => void;
  onProceedToQuote: () => void;
}

export function ProductSpecModal({
  product,
  isSelected,
  onClose,
  onToggleQuoteItem,
  onProceedToQuote,
}: ProductSpecModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#15201A]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#DDE3DE] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-4 bg-white border-b border-[#DDE3DE]">
          <div>
            <div className="flex items-center flex-wrap gap-2 text-xs text-[#5A6A60]">
              <span className="font-medium text-[#0F5132]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{product.hsCode}</span>
            </div>
            <h3
              id="spec-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#15201A]"
            >
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#46544C] hover:text-[#15201A] hover:bg-[#F2F4F2] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] rounded-md overflow-hidden border border-[#DDE3DE] bg-[#F2F4F2]">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                fallbackSubtitle={product.sku}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <p className="text-sm text-[#46544C] leading-relaxed">{product.summary}</p>

              <dl className="grid grid-cols-2 gap-4 pt-3 border-t border-[#EEF2EE] text-xs">
                <div>
                  <dt className="text-[#5A6A60]">Minimum Order (MOQ)</dt>
                  <dd className="font-mono font-medium text-[#15201A] tabular-nums mt-0.5">
                    {product.moq}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5A6A60]">40ft HQ Capacity</dt>
                  <dd className="font-mono font-medium text-[#15201A] tabular-nums mt-0.5">
                    {product.containerLoad}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5A6A60]">Standard Lead Time</dt>
                  <dd className="font-mono font-medium text-[#15201A] tabular-nums mt-0.5">
                    {product.leadTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5A6A60]">Compliance</dt>
                  <dd className="font-medium text-[#15201A] mt-0.5">
                    {product.certifications.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Technical Specification Table */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#15201A] mb-3">
              Technical Specifications
            </h4>
            <div className="border border-[#DDE3DE] rounded-md overflow-hidden">
              <table className="w-full text-left text-sm border-collapse">
                <tbody>
                  {product.specs.map((spec, idx) => (
                    <tr
                      key={spec.label}
                      className={idx !== 0 ? 'border-t border-[#EEF2EE]' : ''}
                    >
                      <th
                        scope="row"
                        className="w-2/5 px-4 py-2.5 text-xs font-medium text-[#5A6A60] bg-[#F8F9F7]"
                      >
                        {spec.label}
                      </th>
                      <td className="px-4 py-2.5 text-xs sm:text-sm text-[#15201A]">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* OEM & Packaging Customization */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#15201A] mb-2">
              Private Label & Export Customization
            </h4>
            <ul className="space-y-1.5 text-sm text-[#46544C]">
              {product.oemOptions.map((option) => (
                <li key={option} className="flex items-start gap-2">
                  <span className="text-[#0F5132] font-mono text-xs mt-1">—</span>
                  <span>{option}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#F8F9F7] border-t border-[#DDE3DE]">
          <button
            type="button"
            onClick={() => onToggleQuoteItem(product)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#E5EFE8] text-[#0F5132] border border-[#0F5132]/40'
                : 'bg-white text-[#15201A] border border-[#CED6D0] hover:border-[#0F5132]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" />
                Added to Export Quote
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add to Export Quote
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isSelected) {
                onToggleQuoteItem(product);
              }
              onClose();
              onProceedToQuote();
            }}
            className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors cursor-pointer"
          >
            Request Proforma & Samples
          </button>
        </div>
      </div>
    </div>
  );
}
