export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#15201A] text-[#DDE3DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#28382F]">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold tracking-tight text-white">
              Greeny Hygiene Private Limited
            </div>
            <p className="text-sm text-[#A5B5AB] leading-relaxed max-w-sm">
              ISO 9001:2015 and ISO 13485:2016 certified manufacturer and international exporter of
              sustainable personal care, bamboo tissue, and clinical hygiene products.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-display font-semibold text-white">Sections</div>
            <ul className="space-y-2 text-[#A5B5AB]">
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Export Product Catalog
                </a>
              </li>
              <li>
                <a href="#manufacturing" className="hover:text-white transition-colors">
                  Manufacturing & OEM
                </a>
              </li>
              <li>
                <a href="#export" className="hover:text-white transition-colors">
                  Global Trade Lanes
                </a>
              </li>
              <li>
                <a href="#certifications" className="hover:text-white transition-colors">
                  Certifications
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="font-display font-semibold text-white">Export Desk & Head Office</div>
            <div className="space-y-1.5 text-[#A5B5AB]">
              <p>Greeny Hygiene Private Limited — Industrial Export Division</p>
              <p>Email: exports@greenyhygiene.com</p>
              <p>Incoterms: FOB · CIF · CFR · EXW · DDP</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D9E93]">
          <div>
            © {currentYear} Greeny Hygiene Private Limited. All rights reserved.
          </div>
          <div>Direct Manufacturer · OEM & Bulk Container Supply</div>
        </div>
      </div>
    </footer>
  );
}
