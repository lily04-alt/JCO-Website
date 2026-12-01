import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ProcurementLiveBackdrop } from '../components/graphics/ProcurementLiveBackdrop';
import { IMAGES } from '../data/images';
import { COMPANY_INFO } from '../data/jcoContent';
import type { PageSlug, RfqFormPayload, RfqLineItem } from '../types/jco';
import { generateRfqReference, validateRfqForm } from '../utils/rfqLogic';

interface RfqPageProps {
  items: RfqLineItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
  onRemoveItem: (itemId: string) => void;
  onAddCustomItem: (item: { itemName: string; partCode: string; unit: string; quantity: number }) => void;
  onClearItems: () => void;
  onNavigate: (page: PageSlug) => void;
}

const INITIAL_FORM: RfqFormPayload = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  deliveryState: '',
  urgency: 'Standard Schedule',
  projectScope: '',
};

export function RfqPage({
  items,
  onUpdateQuantity,
  onUpdateNotes,
  onRemoveItem,
  onAddCustomItem,
  onClearItems,
  onNavigate,
}: RfqPageProps) {
  const [form, setForm] = useState<RfqFormPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [customName, setCustomName] = useState('');
  const [customPartCode, setCustomPartCode] = useState('');
  const [customUnit, setCustomUnit] = useState('Unit');
  const [customQty, setCustomQty] = useState(1);
  const [customError, setCustomError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    refId: string;
    companyName: string;
    itemCount: number;
    deliveryState: string;
  } | null>(null);

  const handleAddCustom = () => {
    if (!customName.trim()) {
      setCustomError('Enter an equipment or service description to add a custom line item.');
      return;
    }
    setCustomError('');
    onAddCustomItem({
      itemName: customName.trim(),
      partCode: customPartCode.trim() || 'CUSTOM-SPEC',
      unit: customUnit.trim() || 'Unit',
      quantity: Math.max(1, Math.floor(customQty) || 1),
    });
    setCustomName('');
    setCustomPartCode('');
    setCustomQty(1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateRfqForm(form, items);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const refId = generateRfqReference();
    setSubmittedRecord({
      refId,
      companyName: form.companyName.trim(),
      itemCount: items.length,
      deliveryState: form.deliveryState.trim(),
    });
    setForm(INITIAL_FORM);
    onClearItems();
  };

  return (
    <div>
      <PageHero
        image={IMAGES.precisionComponents}
        kicker="Industrial Procurement Portal"
        title="Procurement & Project Enquiries (RFQ)"
        subtitle="Submit itemized equipment bills of materials, technical specifications, or maintenance scopes for commercial quotation across Nigeria."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Procurement & Project Enquiries' }]}
        onNavigate={onNavigate}
        compact
      />

      <section className="relative overflow-hidden py-14 text-[#E8ECF0]">
        <ProcurementLiveBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {submittedRecord && (
            <div
              role="status"
              className="mb-10 rounded-lg border border-[#4FC3F7]/35 bg-[#141B26]/95 p-7 shadow-md backdrop-blur-md"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#F5B700] tabular-nums">
                    Reference: {submittedRecord.refId}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                    Quotation Request Logged
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9AA5B1]">
                    Thank you. Your procurement request for{' '}
                    <span className="font-semibold text-[#E8ECF0]">
                      {submittedRecord.companyName}
                    </span>{' '}
                    ({submittedRecord.itemCount}{' '}
                    {submittedRecord.itemCount === 1 ? 'line item' : 'line items'}, delivery target:{' '}
                    <span className="font-medium text-[#E8ECF0]">
                      {submittedRecord.deliveryState}
                    </span>
                    ) has been recorded for review by {COMPANY_INFO.legalName} (RC{' '}
                    {COMPANY_INFO.rcNumber}).
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('home')}
                      className="btn-flare-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-4 py-2 text-xs uppercase tracking-wider"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Back to Home
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="min-h-[40px] rounded-md border border-[#9AA5B1]/30 bg-[#1F3A5F] px-4 py-2 text-xs font-semibold text-[#E8ECF0] hover:bg-[#284B7A]"
                    >
                      Start Another RFQ
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('products')}
                      className="min-h-[40px] rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-4 py-2 text-xs font-semibold text-[#E8ECF0] hover:bg-[#1F3A5F]"
                    >
                      Browse Catalogue
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Line Items Schedule */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]/92 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between gap-4 border-b border-[#9AA5B1]/20 pb-4">
                  <div>
                    <h2 className="font-display text-lg font-bold uppercase text-[#E8ECF0]">
                      Bill of Materials ({items.length})
                    </h2>
                    <p className="mt-0.5 text-xs text-[#9AA5B1]">
                      Items added from Products or Services appear here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="text-xs font-semibold text-[#F5B700] hover:text-[#4FC3F7] whitespace-nowrap"
                  >
                    + Browse Catalogue
                  </button>
                </div>

                {items.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-[#9AA5B1]">
                      No catalogue items queued yet. Add a custom line item below or describe your
                      requirements in the project scope box.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#9AA5B1]/15">
                    {items.map((item) => (
                      <li key={item.itemId} className="py-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-xs text-[#4FC3F7] tabular-nums">
                              {item.partCode}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#E8ECF0]">
                              {item.itemName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.itemId)}
                            aria-label={`Remove ${item.itemName}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded text-[#9AA5B1] hover:bg-[#1F3A5F] hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor={`qty-${item.itemId}`}
                              className="block text-xs text-[#9AA5B1]"
                            >
                              Qty ({item.unit})
                            </label>
                            <input
                              id={`qty-${item.itemId}`}
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                onUpdateQuantity(item.itemId, Number(e.target.value))
                              }
                              className="mt-1 h-9 w-full rounded border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 font-mono text-sm text-[#E8ECF0] tabular-nums focus:border-[#4FC3F7] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label
                              htmlFor={`notes-${item.itemId}`}
                              className="block text-xs text-[#9AA5B1]"
                            >
                              Size / Flange / Pressure Notes
                            </label>
                            <input
                              id={`notes-${item.itemId}`}
                              type="text"
                              value={item.notes}
                              onChange={(e) => onUpdateNotes(item.itemId, e.target.value)}
                              placeholder="e.g. 4-inch, Class 300 RF"
                              className="mt-1 h-9 w-full rounded border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                            />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Add Custom Line Item */}
                <div className="mt-4 border-t border-[#9AA5B1]/20 pt-5">
                  <h3 className="font-display text-sm font-bold uppercase text-[#E8ECF0]">
                    Add Custom Item or Service Line
                  </h3>
                  <div className="mt-3 space-y-3">
                    <div>
                      <label htmlFor="custom-item-name" className="sr-only">
                        Custom item description
                      </label>
                      <input
                        id="custom-item-name"
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="Item or service description *"
                        className="h-10 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        aria-label="Custom part code"
                        value={customPartCode}
                        onChange={(e) => setCustomPartCode(e.target.value)}
                        placeholder="Ref / Code"
                        className="h-10 rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 font-mono text-xs text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                      />
                      <input
                        type="number"
                        aria-label="Custom item quantity"
                        min={1}
                        value={customQty}
                        onChange={(e) => setCustomQty(Number(e.target.value))}
                        className="h-10 rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 font-mono text-sm text-[#E8ECF0] tabular-nums focus:border-[#4FC3F7] focus:outline-none"
                      />
                      <input
                        type="text"
                        aria-label="Custom item unit"
                        value={customUnit}
                        onChange={(e) => setCustomUnit(e.target.value)}
                        placeholder="Unit"
                        className="h-10 rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 text-xs text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                      />
                    </div>
                    {customError && <p className="text-xs text-red-400">{customError}</p>}
                    <button
                      type="button"
                      onClick={handleAddCustom}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-4 py-2 text-xs font-semibold text-[#E8ECF0] hover:bg-[#1F3A5F] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Append to RFQ List
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Commercial & Delivery Form */}
            <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]/92 p-7 shadow-xl backdrop-blur-md sm:p-9 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                Procurement &amp; Delivery Details
              </h2>
              <p className="mt-1.5 text-sm text-[#9AA5B1]">
                Provide corporate contact details and delivery state within Nigeria for quotation
                processing.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-company" className="block text-xs font-semibold text-[#E8ECF0]">
                      Company Name *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-400">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-contact" className="block text-xs font-semibold text-[#E8ECF0]">
                      Buyer / Engineer Name *
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      value={form.contactName}
                      onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-red-400">{errors.contactName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-semibold text-[#E8ECF0]">
                      Corporate Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="rfq-phone" className="block text-xs font-semibold text-[#E8ECF0]">
                      Telephone *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-state" className="block text-xs font-semibold text-[#E8ECF0]">
                      Delivery Location / State (Nigeria) *
                    </label>
                    <input
                      id="rfq-state"
                      type="text"
                      value={form.deliveryState}
                      onChange={(e) => setForm({ ...form, deliveryState: e.target.value })}
                      placeholder="e.g. Lagos, Rivers State, Delta State"
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.deliveryState && (
                      <p className="mt-1 text-xs text-red-400">{errors.deliveryState}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-urgency" className="block text-xs font-semibold text-[#E8ECF0]">
                      Schedule Priority
                    </label>
                    <select
                      id="rfq-urgency"
                      value={form.urgency}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          urgency: e.target.value as RfqFormPayload['urgency'],
                        })
                      }
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    >
                      <option value="Standard Schedule">Standard Schedule</option>
                      <option value="Priority Mobilization">Priority Mobilization</option>
                      <option value="Framework Inquiry">Framework Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-scope" className="block text-xs font-semibold text-[#E8ECF0]">
                    Technical Specifications &amp; Delivery Notes {items.length === 0 ? '*' : ''}
                  </label>
                  <textarea
                    id="rfq-scope"
                    rows={4}
                    value={form.projectScope}
                    onChange={(e) => setForm({ ...form, projectScope: e.target.value })}
                    placeholder="Specify nominal pipe sizes, pressure classes, required standards, or site support requirements..."
                    className="mt-1.5 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] p-3 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                  />
                  {errors.projectScope && (
                    <p className="mt-1 text-xs text-red-400">{errors.projectScope}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#9AA5B1]/20 pt-5">
                  <p className="text-xs text-[#9AA5B1]">
                    Procurement Desk: {COMPANY_INFO.email}
                  </p>
                  <button
                    type="submit"
                    className="btn-flare-primary inline-flex min-h-[44px] items-center justify-center rounded-md px-6 py-3 text-xs uppercase tracking-wider"
                  >
                    Submit Quotation Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
