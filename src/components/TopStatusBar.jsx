import React from 'react';
import { Command, FileDown, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function TopStatusBar({
  apiStatus,
  scrollProgress,
  onOpenPalette,
  onDownloadResume,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F8FAFC]/12 bg-[#090A0F]/90 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs font-medium tracking-tight">
            <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="font-semibold text-[#F8FAFC]">{PROFILE.domain}</span>
            <span className="hidden text-[#F8FAFC]/40 sm:inline">/</span>
            <span className="hidden text-[#F8FAFC]/65 sm:inline">DEV-OS v1.0</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#F8FAFC]/12 bg-[#11131C]/60 px-2.5 py-0.5 font-mono-tech text-[11px]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiStatus === 'ok'
                  ? 'bg-emerald-600 animate-pulse'
                  : apiStatus === 'checking'
                  ? 'bg-amber-500'
                  : 'bg-[#38BDF8]'
              }`}
            />
            <span className="text-[#F8FAFC]/75">
              {apiStatus === 'ok'
                ? 'API: ONLINE'
                : apiStatus === 'checking'
                ? 'API: SYNC'
                : 'LOCAL MODE'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2 rounded border border-[#F8FAFC]/15 bg-[#11131C]/70 px-2.5 py-1 font-mono-tech text-xs text-[#F8FAFC]/80 transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            aria-label="Open Command Palette"
          >
            <Command className="h-3 w-3" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="rounded bg-[#F8FAFC]/8 px-1.5 py-0.5 text-[10px] font-semibold">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onDownloadResume}
            className="flex items-center gap-1.5 rounded bg-[#F8FAFC] px-3 py-1 font-mono-tech text-xs font-medium text-[#090A0F] transition-colors hover:bg-[#38BDF8]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume PDF</span>
          </button>
        </div>
      </div>

      {/* Subtle scroll-depth ruler */}
      <div className="h-[2px] w-full bg-[#F8FAFC]/6">
        <div
          className="h-full bg-[#38BDF8] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>
    </header>
  );
}
