import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, Users } from 'lucide-react';
import { EDUCATION, LEADERSHIP } from '../data/portfolioData';

const TABS = [
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'cp', label: 'Competitive & Core Proof', icon: Award },
  { id: 'clubs', label: 'Leadership (PORs)', icon: Users },
];

export default function CredibilityStrip() {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="credibility-strip" className="border-b border-[#F8FAFC]/12 bg-[#11131C]/60 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8]">
              1-Click HR Verification
            </span>
            <h2 className="font-editorial text-2xl text-[#F8FAFC] sm:text-3xl">
              Compact Credibility Strip
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                    active
                      ? 'border-[#F8FAFC] bg-[#F8FAFC] text-[#090A0F]'
                      : 'border-[#F8FAFC]/15 bg-[#090A0F] text-[#F8FAFC]/75 hover:border-[#F8FAFC]/40'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="rounded-md border border-[#F8FAFC]/12 bg-[#11131C] p-4 sm:p-5"
          >
            {activeTab === 'education' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {EDUCATION.map((ed) => (
                  <div
                    key={ed.institution}
                    className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 p-3.5"
                  >
                    <div className="font-mono-tech text-[11px] text-[#38BDF8]">{ed.period}</div>
                    <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                      {ed.institution}
                    </div>
                    <div className="mt-0.5 text-xs text-[#F8FAFC]/75">{ed.credential}</div>
                    <div className="mt-2 font-mono-tech text-xs font-semibold text-[#F8FAFC]">
                      {ed.score}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'cp' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 p-3.5">
                  <div className="font-mono-tech text-[11px] text-[#38BDF8]">LEETCODE</div>
                  <div className="mt-1 text-lg font-semibold text-[#F8FAFC]">1685 Rating</div>
                  <div className="mt-0.5 text-xs text-[#F8FAFC]/75">
                    500+ DSA problems solved across graphs, DP, trees, and greedy.
                  </div>
                </div>
                <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 p-3.5">
                  <div className="font-mono-tech text-[11px] text-[#38BDF8]">CODECHEF</div>
                  <div className="mt-1 text-lg font-semibold text-[#F8FAFC]">1443 (Div 3)</div>
                  <div className="mt-0.5 text-xs text-[#F8FAFC]/75">
                    Consistent rated contest participation in Division 3.
                  </div>
                </div>
                <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 p-3.5">
                  <div className="font-mono-tech text-[11px] text-[#38BDF8]">HACKATHON</div>
                  <div className="mt-1 text-lg font-semibold text-[#F8FAFC]">
                    SIH 2025 Qualifier
                  </div>
                  <div className="mt-0.5 text-xs text-[#F8FAFC]/75">
                    Institute-level qualifier at NIT / MANIT Bhopal with Chakraview.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'clubs' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {LEADERSHIP.map((por) => (
                  <div
                    key={por.role}
                    className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 p-3.5"
                  >
                    <div className="font-mono-tech text-[11px] text-[#38BDF8]">{por.period}</div>
                    <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                      {por.role} · {por.org}
                    </div>
                    <div className="mt-1 text-xs text-[#F8FAFC]/75">{por.detail}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
