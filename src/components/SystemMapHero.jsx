import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Layers } from 'lucide-react';
import { PROFILE, SYSTEM_NODES } from '../data/portfolioData';
import System3DCanvas from './System3DCanvas';

export default function SystemMapHero({ activePillar, onSelectNode }) {
  const [selectedId, setSelectedId] = useState(SYSTEM_NODES[0].id);
  const activeNode = SYSTEM_NODES.find((n) => n.id === selectedId) || SYSTEM_NODES[0];

  return (
    <section
      id="system-map"
      className="border-b border-[#F8FAFC]/12 bg-blueprint-grid py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top identity header */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#F8FAFC]/12 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span>Engineering Workbench · {PROFILE.institution}</span>
            </div>
            <h1 className="font-editorial text-4xl tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#F8FAFC]/75 sm:text-base">
              {PROFILE.role} · {PROFILE.degree} · CGPA {PROFILE.cgpa}. Building deterministic
              sandboxes, multimodal RAG pipelines, and full-stack telemetry systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-1.5 rounded border border-[#F8FAFC]/15 bg-[#090A0F] px-3 py-1.5 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-1.5 rounded border border-[#F8FAFC]/15 bg-[#090A0F] px-3 py-1.5 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 rounded border border-[#F8FAFC]/15 bg-[#090A0F] px-2.5 py-1.5 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 rounded border border-[#F8FAFC]/15 bg-[#090A0F] px-2.5 py-1.5 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Split-Pane System Map */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive System Nodes */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-[#F8FAFC]/55">
              <span>Interactive System Map (Hover / Click)</span>
              <span>4 Active Nodes</span>
            </div>
            <div className="space-y-2.5">
              {SYSTEM_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                const isDimmed =
                  activePillar !== 'all' && node.pillar !== activePillar;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setSelectedId(node.id)}
                    onClick={() => {
                      setSelectedId(node.id);
                      if (onSelectNode) onSelectNode(node.id);
                    }}
                    className={`relative w-full rounded-md border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#38BDF8] bg-[#11131C] shadow-sm'
                        : 'border-[#F8FAFC]/12 bg-[#090A0F]/85 hover:border-[#F8FAFC]/35'
                    } ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="system-map-active-bar"
                        transition={{ duration: 0.2 }}
                        className="absolute inset-y-2 left-0 w-1 rounded-r bg-[#38BDF8]"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                        {node.code}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#F8FAFC]/55">
                        {node.pillar}
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <h2 className="text-base font-semibold text-[#F8FAFC]">{node.label}</h2>
                      <span className="font-mono-tech text-xs text-[#F8FAFC]/65">
                        {node.sublabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Architectural Preview Inspector */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-md border border-[#F8FAFC]/15 bg-[#11131C]/90 p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(18,19,22,0.12)]">
              <div className="mb-3 flex items-center justify-between border-b border-[#F8FAFC]/10 pb-3">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F8FAFC]/70">
                  <Layers className="h-4 w-4 text-[#38BDF8]" />
                  <span>3D TOPOLOGY &amp; LIVE INSPECTOR</span>
                </div>
                <span className="rounded bg-[#38BDF8]/10 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[#38BDF8]">
                  {activeNode.code} · {activeNode.label}
                </span>
              </div>

              <div className="mb-4 overflow-hidden rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70">
                <System3DCanvas
                  nodes={SYSTEM_NODES}
                  selectedId={activeNode.id}
                  onSelect={(id) => setSelectedId(id)}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="text-sm leading-relaxed text-[#F8FAFC]/80">
                    {activeNode.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeNode.metrics.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-[#F8FAFC]/12 bg-[#090A0F] px-2.5 py-1 font-mono-tech text-xs text-[#F8FAFC]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F8FAFC]/50">
                      Pipeline & Execution Flow
                    </div>
                    {activeNode.architecture.map((step, idx) => (
                      <div
                        key={step.stage}
                        className="flex items-start gap-3 rounded border border-[#F8FAFC]/10 bg-[#090A0F]/60 px-3.5 py-2.5"
                      >
                        <span className="mt-0.5 font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                          0{idx + 1}
                        </span>
                        <div className="flex-1">
                          <span className="font-mono-tech text-xs font-semibold text-[#F8FAFC]">
                            {step.stage}:{' '}
                          </span>
                          <span className="text-xs text-[#F8FAFC]/75">{step.detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
