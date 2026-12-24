import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitInquiry } from '../utils/api';

export default function InquiryWorkbench() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    intent: 'recruiter',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', text: '' });
    try {
      const res = await submitInquiry(form);
      setStatus({
        state: 'success',
        text: `Dispatched (ID: ${res.id}). Thank you — Sumit will respond shortly.`,
      });
      setForm({ name: '', email: '', organization: '', intent: 'recruiter', message: '' });
    } catch (err) {
      setStatus({ state: 'error', text: err.message });
    }
  };

  return (
    <section id="inquiry-workbench" className="py-12 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8]">
              POST /api/inquiries
            </span>
            <h2 className="mt-1 font-editorial text-3xl text-[#F8FAFC] sm:text-4xl">
              Recruiter &amp; Collaboration Dispatch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/75">
              Validated, rate-limited Express endpoint backed by MongoDB Atlas (with local JSON
              fallback in dev) and optional Brevo email alerts.
            </p>
            <div className="mt-5 space-y-2 rounded border border-[#F8FAFC]/12 bg-[#11131C] p-4 font-mono-tech text-xs text-[#F8FAFC]/75">
              <div>• Rate Limit: 8 requests / 15 min per IP</div>
              <div>• Validation: Schema + length + email format</div>
              <div>• Direct: sumitsahu1684@gmail.com</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-md border border-[#F8FAFC]/15 bg-[#11131C] p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#F8FAFC]/65">
                    Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full rounded border border-[#F8FAFC]/15 bg-[#090A0F]/60 px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#F8FAFC]/65">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full rounded border border-[#F8FAFC]/15 bg-[#090A0F]/60 px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#F8FAFC]/65">
                    Organization
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Company / Lab / Club"
                    className="w-full rounded border border-[#F8FAFC]/15 bg-[#090A0F]/60 px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#F8FAFC]/65">
                    Intent
                  </label>
                  <select
                    value={form.intent}
                    onChange={(e) => setForm({ ...form, intent: e.target.value })}
                    className="w-full rounded border border-[#F8FAFC]/15 bg-[#090A0F]/60 px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                  >
                    <option value="recruiter">Recruiter / Internship / FTE</option>
                    <option value="collaboration">Engineering Collaboration</option>
                    <option value="engineering">System Architecture Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block font-mono-tech text-[11px] uppercase text-[#F8FAFC]/65">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, project scope, or timeline..."
                  className="w-full rounded border border-[#F8FAFC]/15 bg-[#090A0F]/60 px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              {status.state === 'success' && (
                <div className="mt-4 flex items-center gap-2 rounded border border-emerald-600/30 bg-emerald-50 px-3 py-2 font-mono-tech text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div className="mt-4 flex items-center gap-2 rounded border border-red-600/30 bg-red-50 px-3 py-2 font-mono-tech text-xs text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="flex items-center gap-2 rounded bg-[#F8FAFC] px-4 py-2 font-mono-tech text-xs font-medium text-[#090A0F] transition-colors hover:bg-[#38BDF8] disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {status.state === 'submitting' ? 'Dispatching...' : 'Send Dispatch'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
