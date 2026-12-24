import React from 'react';
import { motion } from 'framer-motion';
import { CAPABILITY_PILLARS, STACK_GROUPS, LEADERSHIP } from '../data/portfolioData';

export default function CapabilityFilter({ activePillar, onChangePillar }) {
  return (
    <section id="capability-filter" className="border-b border-[#F8FAFC]/12 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8]">
              Skill Matrix · Capability Filter
            </span>
            <h2 className="mt-1 font-editorial text-3xl text-[#F8FAFC] sm:text-4xl">
              Filter Systems, Stack &amp; Responsibilities
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CAPABILITY_PILLARS.map((pillar) => {
              const active = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onChangePillar(pillar.id)}
                  className={`relative rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                    active
                      ? 'border-[#38BDF8] text-white'
                      : 'border-[#F8FAFC]/15 bg-[#11131C] text-[#F8FAFC]/75 hover:border-[#F8FAFC]/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="capability-pill-bg"
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 rounded bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10">
                    {pillar.code} · {pillar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((group) => {
            const highlighted = activePillar === 'all' || activePillar === group.pillar;
            return (
              <div
                key={group.title}
                className={`rounded-md border p-4 transition-all duration-200 ${
                  highlighted
                    ? 'border-[#F8FAFC]/20 bg-[#11131C] opacity-100'
                    : 'border-[#F8FAFC]/10 bg-[#090A0F]/50 opacity-40'
                }`}
              >
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {group.pillar}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[#F8FAFC]">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#F8FAFC]/12 bg-[#090A0F] px-2 py-0.5 font-mono-tech text-[11px] text-[#F8FAFC]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Matching Leadership / PORs */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {LEADERSHIP.map((por) => {
            const highlighted = activePillar === 'all' || activePillar === por.pillar;
            return (
              <div
                key={por.role}
                className={`rounded-md border p-4 transition-all duration-200 ${
                  highlighted
                    ? 'border-[#F8FAFC]/20 bg-[#11131C] opacity-100'
                    : 'border-[#F8FAFC]/10 bg-[#090A0F]/50 opacity-40'
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[#38BDF8]">{por.period}</span>
                  <span className="text-[#F8FAFC]/55">{por.pillar}</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  {por.role} — {por.org}
                </div>
                <p className="mt-1 text-xs text-[#F8FAFC]/75">{por.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
