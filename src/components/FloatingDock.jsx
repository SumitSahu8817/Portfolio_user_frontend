import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sliders, ShieldCheck, Mail, Command, FileDown } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'system-map', label: '3D Map', icon: Cpu },
  { id: 'case-studies', label: 'Systems', icon: Layers },
  { id: 'capability-filter', label: 'Skills', icon: Sliders },
  { id: 'credibility-strip', label: 'Proof', icon: ShieldCheck },
  { id: 'inquiry-workbench', label: 'Dispatch', icon: Mail },
];

export default function FloatingDock({ onNavigate, onOpenPalette, onDownloadResume }) {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 no-print">
      <motion.nav
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="flex items-center gap-1.5 rounded-2xl border border-[#F8FAFC]/15 bg-[#11131C]/80 px-3 py-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[#F8FAFC]/70 transition-all hover:-translate-y-1 hover:bg-[#38BDF8]/15 hover:text-[#38BDF8]"
            >
              <Icon className="h-4 w-4" />
              <span className="font-mono-tech text-[10px]">{item.label}</span>
            </button>
          );
        })}

        <div className="mx-1 h-6 w-[1px] bg-[#F8FAFC]/15" />

        <button
          type="button"
          onClick={onOpenPalette}
          className="flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[#F8FAFC]/70 transition-all hover:-translate-y-1 hover:bg-[#38BDF8]/15 hover:text-[#38BDF8]"
          title="Command Palette (⌘K)"
        >
          <Command className="h-4 w-4" />
          <span className="font-mono-tech text-[10px]">⌘K</span>
        </button>

        <button
          type="button"
          onClick={onDownloadResume}
          className="flex flex-col items-center gap-0.5 rounded-xl bg-[#38BDF8]/15 px-3 py-1.5 text-[#38BDF8] transition-all hover:-translate-y-1 hover:bg-[#38BDF8] hover:text-[#090A0F]"
          title="Resume PDF"
        >
          <FileDown className="h-4 w-4" />
          <span className="font-mono-tech text-[10px] font-semibold">PDF</span>
        </button>
      </motion.nav>
    </div>
  );
}
