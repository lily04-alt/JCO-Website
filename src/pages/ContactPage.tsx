import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IMAGES } from '../data/images';
import { COMPANY_INFO } from '../data/jcoContent';
import type { ContactFormPayload, PageSlug } from '../types/jco';
import { validateContactForm } from '../utils/rfqLogic';

interface ContactPageProps {
  onNavigate: (page: PageSlug) => void;
}

const INITIAL_CONTACT: ContactFormPayload = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  department: 'Procurement & Tenders',
  message: '',
};

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormPayload>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    const stamp = String(Date.now()).slice(-5);
    setSubmittedRef(`JCO-INQ-${stamp}`);
    setForm(INITIAL_CONTACT);
  };

  return (
    <div>
      <PageHero
        image={IMAGES.procurementWarehouse}
        kicker="Corporate & Procurement Contact"
        title="Connect with JCO Oil and Gas Services Limited."
        subtitle="Reach our Bariga, Lagos corporate and technical coordination desk for vendor registration, capability inquiries, or urgent procurement follow-ups."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Contact' }]}
        onNavigate={onNavigate}
        compact
        actions={
          <button
            type="button"
            onClick={() => onNavigate('rfq')}
            className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 text-xs uppercase tracking-wider"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Exact Corporate Details */}
            <div className="space-y-4 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                  Corporate Registration &amp; Office
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
                  Direct desks for procurement and operations.
                </h2>
              </div>

              <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-5">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FC3F7]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase text-[#E8ECF0]">
                      {COMPANY_INFO.legalName}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9AA5B1]">
                      {COMPANY_INFO.companyType}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#E8ECF0]">
                      RC Number: {COMPANY_INFO.rcNumber} · Incorporated: {COMPANY_INFO.incorporatedDate} · Status: {COMPANY_INFO.status}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F26B1D]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase text-[#E8ECF0]">
                      {COMPANY_INFO.officeLabel}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#E8ECF0]">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#4FC3F7]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase text-[#E8ECF0]">
                      Official Email
                    </h3>
                    <p className="mt-1 text-sm">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold text-[#4FC3F7] underline decoration-[#4FC3F7]/40 underline-offset-4 hover:text-[#F5B700]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#4FC3F7]" aria-hidden="true" />
                  <div className="flex-1">
                    <h3 className="font-display text-base font-bold uppercase text-[#E8ECF0]">
                      Phone / WhatsApp &amp; Hours
                    </h3>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#E8ECF0] tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                    <p className="mt-1 text-xs text-[#9AA5B1]">{COMPANY_INFO.hours}</p>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp Coordination
                    </button>
                    {whatsappNotice && (
                      <p className="mt-2.5 rounded border border-[#9AA5B1]/25 bg-[#0A0F1A] p-3 text-xs text-[#9AA5B1]">
                        Placeholder active: replace <span className="font-mono text-[#F5B700]">[PHONE NUMBER]</span>{' '}
                        in <span className="font-mono text-[#E8ECF0]">src/data/jcoContent.ts</span> with your verified
                        phone and WhatsApp Business number.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Validated Corporate Inquiry Form */}
            <div className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-7 sm:p-9 lg:col-span-7">
              <h2 className="font-display text-3xl font-bold uppercase text-[#E8ECF0]">
                Send a Corporate or Technical Inquiry
              </h2>
              <p className="mt-2 text-sm text-[#9AA5B1]">
                Complete the fields below and our Lagos coordination desk will route your message to
                the appropriate team.
              </p>

              {submittedRef && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-md border border-[#4FC3F7]/40 bg-[#0A0F1A] p-4 text-sm text-[#E8ECF0]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FC3F7]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Inquiry Recorded ({submittedRef})</p>
                    <p className="mt-1 text-[#9AA5B1]">
                      Your message has been logged for review by {COMPANY_INFO.legalName} (RC{' '}
                      {COMPANY_INFO.rcNumber}).
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#E8ECF0]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-semibold text-[#E8ECF0]">
                      Company / Organization *
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-red-400">{errors.organization}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#E8ECF0]">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#E8ECF0]">
                      Telephone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-dept" className="block text-xs font-semibold text-[#E8ECF0]">
                    Inquiry Routing Desk
                  </label>
                  <select
                    id="contact-dept"
                    value={form.department}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        department: e.target.value as ContactFormPayload['department'],
                      })
                    }
                    className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                  >
                    <option value="Procurement & Tenders">Procurement &amp; Tenders</option>
                    <option value="Engineering & Maintenance">Engineering &amp; Maintenance</option>
                    <option value="QHSE & Compliance">QHSE &amp; Compliance</option>
                    <option value="General Corporate">General Corporate</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#E8ECF0]">
                    Message / Scope Summary *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] p-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="btn-flare-primary inline-flex min-h-[44px] items-center justify-center rounded-md px-6 py-3 text-xs uppercase tracking-wider"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
