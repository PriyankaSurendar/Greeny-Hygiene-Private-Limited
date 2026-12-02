import { FormEvent, useState } from 'react';
import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/catalog';

interface ExportQuoteSectionProps {
  selectedProducts: ProductItem[];
  onToggleQuoteItem: (product: ProductItem) => void;
  onClearSelected: () => void;
}

interface QuoteFormState {
  companyName: string;
  contactName: string;
  businessEmail: string;
  phone: string;
  countryPort: string;
  incoterm: string;
  supplyType: string;
  volumeEstimate: string;
  notes: string;
}

const INITIAL_FORM: QuoteFormState = {
  companyName: '',
  contactName: '',
  businessEmail: '',
  phone: '',
  countryPort: '',
  incoterm: 'FOB',
  supplyType: 'OEM / Private Label',
  volumeEstimate: '1 x 40ft High Cube Container',
  notes: '',
};

export function ExportQuoteSection({
  selectedProducts,
  onToggleQuoteItem,
  onClearSelected,
}: ExportQuoteSectionProps) {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_FORM);
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    companyName: string;
    email: string;
    countryPort: string;
    incoterm: string;
    itemCount: number;
  } | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Company or importer name is required.';
    }
    if (!form.contactName.trim()) {
      nextErrors.contactName = 'Contact person name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Enter a valid business email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number with country code.';
    }
    if (!form.countryPort.trim()) {
      nextErrors.countryPort = 'Enter your destination country or sea port.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `GH-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    setSubmittedRef({
      referenceId: code,
      companyName: form.companyName.trim(),
      email: form.businessEmail.trim(),
      countryPort: form.countryPort.trim(),
      incoterm: form.incoterm,
      itemCount: selectedProducts.length,
    });
  };

  const handleStartNew = () => {
    setSubmittedRef(null);
    setForm(INITIAL_FORM);
    setQuantities({});
    setErrors({});
    onClearSelected();
  };

  return (
    <section id="quote" className="py-16 lg:py-20 bg-[#F8F9F7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Export Desk Info & Selected Quote Cart */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#15201A]">
                Request Export Quotation & Samples
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#46544C] leading-relaxed">
                Share your target destination port, container volume, and branding requirements. Our
                export desk issues Proforma Invoices and courier sample dispatches within 24
                business hours.
              </p>
            </div>

            {/* Queued Products Box */}
            <div className="border border-[#DDE3DE] rounded-lg bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#EEF2EE] pb-3">
                <h3 className="font-display text-sm font-semibold text-[#15201A]">
                  Selected Product Lines ({selectedProducts.length})
                </h3>
                {selectedProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSelected}
                    className="text-xs text-[#5A6A60] hover:text-[#15201A] underline underline-offset-2 cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {selectedProducts.length === 0 ? (
                <div className="space-y-3">
                  <p className="text-xs text-[#5A6A60]">
                    No specific SKU queued yet. Quick-add lines below or submit a general inquiry:
                  </p>
                  <div className="space-y-2">
                    {PRODUCTS.slice(0, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onToggleQuoteItem(p)}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs border border-[#E2E7E3] hover:border-[#0F5132] rounded bg-[#F8F9F7] transition-colors cursor-pointer"
                      >
                        <span className="font-medium text-[#15201A] truncate">{p.name}</span>
                        <span className="inline-flex items-center gap-1 text-[#0F5132] font-medium shrink-0">
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[#EEF2EE]">
                  {selectedProducts.map((item) => (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-medium text-[#15201A]">{item.name}</div>
                          <div className="text-xs font-mono text-[#5A6A60]">
                            {item.sku} · MOQ {item.moq}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleQuoteItem(item)}
                          aria-label={`Remove ${item.name} from quote list`}
                          className="p-1.5 text-[#5A6A60] hover:text-red-700 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={quantities[item.id] ?? ''}
                        onChange={(e) =>
                          setQuantities((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        placeholder={`Target qty (e.g. ${item.moq})`}
                        aria-label={`Target quantity for ${item.name}`}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#DDE3DE] rounded bg-[#F8F9F7] text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="text-xs text-[#5A6A60] space-y-1.5 pt-2">
              <div className="font-medium text-[#15201A]">Direct International Trade Desk</div>
              <div>Email: exports@greenyhygiene.com</div>
              <div>Trade Hours: Monday – Saturday · 09:00 – 18:30 IST</div>
            </div>
          </div>

          {/* Right Column: Validated Export RFQ Form */}
          <div className="lg:col-span-7 border border-[#DDE3DE] rounded-lg bg-white p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-[#0F5132] font-medium text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Export Inquiry Logged</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#15201A]">
                  Reference {submittedRef.referenceId} Confirmed
                </h3>

                <p className="text-sm sm:text-base text-[#46544C] leading-relaxed">
                  Thank you, <span className="font-medium text-[#15201A]">{submittedRef.companyName}</span>.
                  Our international export team has received your{' '}
                  <span className="font-mono">{submittedRef.incoterm}</span> quotation request for{' '}
                  <span className="font-medium text-[#15201A]">{submittedRef.countryPort}</span>
                  {submittedRef.itemCount > 0
                    ? ` covering ${submittedRef.itemCount} selected product ${
                        submittedRef.itemCount === 1 ? 'line' : 'lines'
                      }`
                    : ''}
                  . A formal Proforma Quotation and sample dispatch schedule will be sent to{' '}
                  <span className="font-medium text-[#15201A]">{submittedRef.email}</span>.
                </p>

                <div className="pt-4 border-t border-[#EEF2EE]">
                  <button
                    type="button"
                    onClick={handleStartNew}
                    className="px-4 py-2 text-sm font-medium text-[#0F5132] border border-[#0F5132] rounded-md hover:bg-[#F2F6F3] transition-colors cursor-pointer"
                  >
                    Submit Another Export Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Company / Importer Name *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="e.g. Nordic Care Distribution AB"
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-contact"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Buyer / Procurement Contact *
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      value={form.contactName}
                      onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-red-700">{errors.contactName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={form.businessEmail}
                      onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                      placeholder="procurement@company.com"
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    />
                    {errors.businessEmail && (
                      <p className="mt-1 text-xs text-red-700">{errors.businessEmail}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Phone / WhatsApp (with Country Code) *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 20 7946 0958"
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="rfq-port"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Destination Country / Port *
                    </label>
                    <input
                      id="rfq-port"
                      type="text"
                      value={form.countryPort}
                      onChange={(e) => setForm({ ...form, countryPort: e.target.value })}
                      placeholder="e.g. Rotterdam, NL"
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    />
                    {errors.countryPort && (
                      <p className="mt-1 text-xs text-red-700">{errors.countryPort}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-incoterm"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Preferred Incoterm
                    </label>
                    <select
                      id="rfq-incoterm"
                      value={form.incoterm}
                      onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md bg-white text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    >
                      <option value="FOB">FOB (Free On Board)</option>
                      <option value="CIF">CIF (Cost, Insurance & Freight)</option>
                      <option value="CFR">CFR (Cost & Freight)</option>
                      <option value="EXW">EXW (Ex Works Factory)</option>
                      <option value="DDP">DDP (Delivered Duty Paid)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-supply"
                      className="block text-xs font-medium text-[#15201A] mb-1.5"
                    >
                      Supply Model
                    </label>
                    <select
                      id="rfq-supply"
                      value={form.supplyType}
                      onChange={(e) => setForm({ ...form, supplyType: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md bg-white text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                    >
                      <option value="OEM / Private Label">OEM / Private Label</option>
                      <option value="Greeny Hygiene Branded">Greeny Hygiene Branded</option>
                      <option value="Institutional / Hospital Tender">
                        Institutional / Tender
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-volume"
                    className="block text-xs font-medium text-[#15201A] mb-1.5"
                  >
                    Estimated Initial Order Volume
                  </label>
                  <select
                    id="rfq-volume"
                    value={form.volumeEstimate}
                    onChange={(e) => setForm({ ...form, volumeEstimate: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md bg-white text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                  >
                    <option value="Trial LCL / Sample Evaluation">
                      Trial LCL Pallet / Courier Sample Kit
                    </option>
                    <option value="1 x 20ft FCL Container">1 × 20ft FCL Container</option>
                    <option value="1 x 40ft High Cube Container">
                      1 × 40ft High Cube Container
                    </option>
                    <option value="Recurring Monthly Containers (3+ / mo)">
                      Recurring Monthly Containers (3+ Containers / Month)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-notes"
                    className="block text-xs font-medium text-[#15201A] mb-1.5"
                  >
                    Packaging, GSM, or Compliance Requirements
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Specify custom GSM, pack counts, language artwork, or required certificates (e.g., SGS, FSC, CE)..."
                    className="w-full px-3 py-2.5 text-sm border border-[#CED6D0] rounded-md text-[#15201A] focus:outline-none focus:border-[#0F5132]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#5A6A60]">
                    Response SLA: 24 business hours with FOB/CIF sheet.
                  </span>

                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    Submit Export RFQ
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
