import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, FileDown, Cpu, ShieldCheck, Mail } from 'lucide-react';

export default function CommandPalette({ open, onClose, onNavigate, onDownloadResume }) {
  const [query, setQuery] = useState('');

  const actions = [
    {
      id: 'sys-map',
      label: 'Inspect System Map Hero',
      group: 'Navigation',
      icon: Cpu,
      run: () => onNavigate('system-map'),
    },
    {
      id: 'studymind',
      label: 'StudyMind AI — Citation & MCP Inspector',
      group: 'Case Studies',
      icon: ArrowRight,
      run: () => onNavigate('case-studies'),
    },
    {
      id: 'judge',
      label: 'Dockerized Online Judge — Sandbox Drawer',
      group: 'Case Studies',
      icon: ArrowRight,
      run: () => onNavigate('case-studies'),
    },
    {
      id: 'chakraview',
      label: 'Chakraview (SIH 2025) — Telemetry Snapshot',
      group: 'Case Studies',
      icon: ArrowRight,
      run: () => onNavigate('case-studies'),
    },
    {
      id: 'capability',
      label: 'Capability Filter & Skill Matrix',
      group: 'Navigation',
      icon: Cpu,
      run: () => onNavigate('capability-filter'),
    },
    {
      id: 'credibility',
      label: 'Credibility Strip (Education, Clubs, CP)',
      group: 'Verification',
      icon: ShieldCheck,
      run: () => onNavigate('credibility-strip'),
    },
    {
      id: 'inquiry',
      label: 'Open Recruiter / Collab Dispatch',
      group: 'Contact',
      icon: Mail,
      run: () => onNavigate('inquiry-workbench'),
    },
    {
      id: 'resume',
      label: 'Download / Print Resume PDF',
      group: 'Action',
      icon: FileDown,
      run: () => onDownloadResume(),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#F8FAFC]/40 px-4 pt-24 backdrop-blur-xs no-print"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded-lg border border-[#F8FAFC]/20 bg-[#090A0F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-[#F8FAFC]/12 px-4 py-3">
              <Search className="h-4 w-4 text-[#F8FAFC]/50" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to module, capability, or action..."
                className="w-full bg-transparent font-mono-tech text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:outline-none"
              />
              <kbd className="rounded border border-[#F8FAFC]/15 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#F8FAFC]/60">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-6 text-center font-mono-tech text-xs text-[#F8FAFC]/50">
                  No matching workbench commands.
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded px-3 py-2.5 text-left transition-colors hover:bg-[#38BDF8]/8"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span className="text-sm font-medium text-[#F8FAFC]">{item.label}</span>
                      </div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F8FAFC]/45">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
