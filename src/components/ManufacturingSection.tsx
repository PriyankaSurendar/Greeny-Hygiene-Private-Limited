import { MANUFACTURING_CAPABILITIES } from '../data/catalog';

interface ManufacturingSectionProps {
  onRequestQuote: () => void;
}

export function ManufacturingSection({ onRequestQuote }: ManufacturingSectionProps) {
  return (
    <section id="manufacturing" className="py-16 lg:py-20 bg-[#F8F9F7] border-b border-[#DDE3DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DDE3DE]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#15201A]">
              Manufacturing & OEM Capabilities
            </h2>
            <p className="mt-2 text-base text-[#46544C] max-w-2xl">
              Integrated converting, quality assurance, and export consolidation engineered to scale
              with international retailers and regional hygiene brands.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="self-start md:self-auto px-4 py-2 text-sm font-medium text-[#0F5132] bg-white border border-[#CED6D0] hover:border-[#0F5132] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Schedule Factory Audit
          </button>
        </div>

        {/* Asymmetric 3-Column Bento Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MANUFACTURING_CAPABILITIES.map((item) => {
            const isWide = item.span === 'wide';
            return (
              <div
                key={item.index}
                className={`${
                  isWide ? 'lg:col-span-2 bg-white' : 'lg:col-span-1 bg-[#FFFFFF]'
                } border border-[#DDE3DE] rounded-lg p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#EEF2EE]">
                    <span className="font-mono text-sm font-medium text-[#0F5132] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-medium text-[#15201A] tabular-nums">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#15201A]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-[#46544C] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 pt-4 border-t border-[#EEF2EE] space-y-2 text-xs sm:text-sm text-[#46544C]">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#0F5132] mt-0.5">—</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
