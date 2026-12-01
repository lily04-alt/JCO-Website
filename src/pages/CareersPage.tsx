import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IMAGES } from '../data/images';
import { CAREERS_ROLES } from '../data/jcoContent';

export function CareersPage() {
  const [selectedRoleTitle, setSelectedRoleTitle] = useState(CAREERS_ROLES[0]?.title ?? '');
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      setError('Enter your full name and a valid email address to register interest.');
      return;
    }
    setError('');
    setSubmitted(true);
    setApplicantName('');
    setApplicantEmail('');
    setNotes('');
  };

  return (
    <div>
      <PageHero
        image={IMAGES.blackEngineersPpe}
        kicker="Careers & Technical Talent"
        title="Join our engineering, procurement, and inspection teams."
        subtitle="We value safety-conscious procurement specialists, mechanical technicians, coating inspectors, and logistics coordinators committed to dependable execution in Nigeria."
      />

      <section className="bg-blueprint-noon py-20 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                  Role Templates (Nigeria)
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
                  Current &amp; Upcoming Disciplines
                </h2>
              </div>

              {CAREERS_ROLES.map((role) => (
                <article
                  key={role.id}
                  className="rounded-xl border border-[#9AA5B1]/25 bg-[#141B26] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F26B1D]">
                      {role.code} · {role.department}
                    </span>
                    <span className="font-mono text-xs text-[#9AA5B1]">
                      {role.location} · {role.type}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA5B1]">{role.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#9AA5B1]">
                    {role.requirements.map((req) => (
                      <li key={req}>· {req}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRoleTitle(role.title);
                      setSubmitted(false);
                    }}
                    className="mt-5 inline-flex min-h-[38px] items-center rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
                  >
                    Select Role for Application
                  </button>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#9AA5B1]/25 bg-[#141B26] p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                  Candidate Registration
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                  Submit Profile Interest
                </h2>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-md border border-[#4FC3F7]/40 bg-[#0A0F1A] p-4 text-sm text-[#E8ECF0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FC3F7]" aria-hidden="true" />
                    <p>
                      Candidate interest recorded for{' '}
                      <span className="font-semibold">{selectedRoleTitle}</span>.
                    </p>
                  </div>
                )}

                <form onSubmit={handleApply} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="career-role" className="block text-xs font-semibold text-[#E8ECF0]">
                      Target Discipline
                    </label>
                    <select
                      id="career-role"
                      value={selectedRoleTitle}
                      onChange={(e) => setSelectedRoleTitle(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    >
                      {CAREERS_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-name" className="block text-xs font-semibold text-[#E8ECF0]">
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-email" className="block text-xs font-semibold text-[#E8ECF0]">
                      Email Address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-3 text-sm text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-notes" className="block text-xs font-semibold text-[#E8ECF0]">
                      Experience Summary / Certifications
                    </label>
                    <textarea
                      id="career-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Summarize relevant industrial, procurement, or field supervision background..."
                      className="mt-1.5 w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] p-3 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-400">{error}</p>}

                  <button
                    type="submit"
                    className="btn-flare-primary inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-5 py-2.5 text-xs uppercase tracking-wider"
                  >
                    Submit Application Interest
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
