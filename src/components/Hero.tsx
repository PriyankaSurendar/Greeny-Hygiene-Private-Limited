import { ArrowRight } from 'lucide-react';
import { ProductImage } from './ProductImage';

interface HeroProps {
  onExploreCatalog: () => void;
  onRequestQuote: () => void;
}

const CAPACITY_METRICS = [
  { label: 'Annual Production Output', value: '1.8B+ Units', note: '14 automated lines' },
  { label: 'Active Export Markets', value: '28+ Countries', note: 'EU, GCC, NA & APAC' },
  { label: 'Standard Container Lead', value: '14–22 Days', note: 'Ex-factory to port' },
  { label: 'Quality Compliance', value: 'ISO 9001 & 13485', note: 'FSC & OEKO-TEX 100' },
];

export function Hero({ onExploreCatalog, onRequestQuote }: HeroProps) {
  return (
    <section className="border-b border-[#DDE3DE] bg-[#F8F9F7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Split Hero with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#0F5132] mb-4">
                Greeny Hygiene Private Limited · Direct OEM & Bulk Export Manufacturer
              </p>

              <h1 className="font-display font-bold tracking-tight text-[#15201A] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] mb-5 max-w-xl">
                Sustainable Hygiene Products Engineered for Global Distribution
              </h1>

              <p className="text-base sm:text-lg text-[#46544C] leading-relaxed max-w-xl mb-8">
                We manufacture biodegradable bamboo sanitary pads, plant-based diapers, spunlace wet
                wipes, tree-free tissues, and clinical underpads in ISO-certified cleanrooms for
                international retail chains, distributors, and healthcare tenders.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                Request Export Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-[#15201A] hover:text-[#0F5132] underline underline-offset-4 decoration-[#9FB0A5] hover:decoration-[#0F5132] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Export Catalog
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[280px] lg:min-h-[420px] rounded-lg overflow-hidden border border-[#DDE3DE] bg-[#E8EDE9]">
              <ProductImage
                src="/src/assets/images/hero_hygiene_facility_1796098189058.jpg"
                alt="Greeny Hygiene Private Limited automated cleanroom hygiene manufacturing facility"
                className="w-full h-full object-cover lg:h-full"
                fallbackTitle="ISO Class 8 Cleanroom Facility"
                fallbackSubtitle="Automated Hygienic Converting & Export Packing"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Manufacturing & Export KPI Strip */}
        <div className="mt-10 pt-8 border-t border-[#DDE3DE] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CAPACITY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="text-xs font-medium text-[#5A6A60]">{metric.label}</div>
              <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#15201A] tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs text-[#46544C]">{metric.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
