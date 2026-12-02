import { CERTIFICATIONS, EXPORT_CORRIDORS } from '../data/catalog';

export function CertificationsAndExport() {
  return (
    <section id="export" className="py-16 lg:py-20 bg-white border-b border-[#DDE3DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Global Export Trade Lanes */}
        <div>
          <div className="pb-6 border-b border-[#DDE3DE]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#15201A]">
              Global Export Footprint & Trade Terms
            </h2>
            <p className="mt-2 text-base text-[#46544C] max-w-2xl">
              Direct FCL and consolidated LCL shipments dispatched from deep-water container
              terminals with full customs, phytosanitary, and origin documentation.
            </p>
          </div>

          <div className="mt-6 border border-[#DDE3DE] rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F8F9F7] border-b border-[#DDE3DE] text-xs font-medium text-[#5A6A60]">
                  <th scope="col" className="px-5 py-3.5">
                    Destination Region
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Primary Gateway Ports
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Supported Incoterms
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Typical Sea Transit
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    High-Demand Lines
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2EE] text-sm">
                {EXPORT_CORRIDORS.map((lane) => (
                  <tr key={lane.region} className="hover:bg-[#F8F9F7]/70 transition-colors">
                    <td className="px-5 py-4 font-medium text-[#15201A] whitespace-nowrap">
                      {lane.region}
                    </td>
                    <td className="px-5 py-4 text-[#46544C]">{lane.keyPorts}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#0F5132] font-medium whitespace-nowrap">
                      {lane.incoterms}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#15201A] tabular-nums whitespace-nowrap">
                      {lane.transitWindow}
                    </td>
                    <td className="px-5 py-4 text-[#46544C]">{lane.primaryLines}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quality & Regulatory Certifications */}
        <div id="certifications" className="scroll-mt-20">
          <div className="pb-6 border-b border-[#DDE3DE]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#15201A]">
              International Quality & Compliance Standards
            </h2>
            <p className="mt-2 text-base text-[#46544C] max-w-2xl">
              Every production batch undergoes inline AQL 2.5 inspection and ships with Certificate
              of Analysis (COA) and raw material traceability.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="border border-[#DDE3DE] rounded-lg p-5 bg-[#F8F9F7] flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-sm font-medium text-[#0F5132]">
                    {cert.code}
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#15201A] leading-snug">
                    {cert.scope}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E2E7E3] text-xs text-[#5A6A60]">
                  {cert.authority}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
