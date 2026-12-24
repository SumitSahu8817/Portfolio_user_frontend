import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ThumbsUp,
  Terminal,
  FileSearch,
  Activity,
  Play,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';

const SANDBOX_LANGS = {
  cpp: {
    label: 'C++17 (g++)',
    cpu: '0.5 vCPU',
    memory: '256 MB',
    timeout: '2000 ms',
    cmd: 'g++ -O2 main.cpp -o main && ./main < input.txt',
    logs: [
      '[socket.io] container=judge-cpp-8f2a spawned (--network=none)',
      '[compile] g++ -O2 main.cpp -o main (exit 0 in 184ms)',
      '[exec] memory_peak=14.2MB | cpu_time=42ms | wall_time=58ms',
      '[verdict] ACCEPTED · All 12/12 testcases passed',
    ],
  },
  java: {
    label: 'Java 17 (OpenJDK)',
    cpu: '0.5 vCPU',
    memory: '256 MB',
    timeout: '3000 ms',
    cmd: 'javac Main.java && java -Xmx256m Main < input.txt',
    logs: [
      '[socket.io] container=judge-jvm-3c91 spawned (--network=none)',
      '[compile] javac Main.java (exit 0 in 412ms)',
      '[exec] memory_peak=68.4MB | cpu_time=115ms | wall_time=140ms',
      '[verdict] ACCEPTED · All 12/12 testcases passed',
    ],
  },
  python: {
    label: 'Python 3.11',
    cpu: '0.5 vCPU',
    memory: '256 MB',
    timeout: '4000 ms',
    cmd: 'python3 main.py < input.txt',
    logs: [
      '[socket.io] container=judge-py-1a04 spawned (--network=none)',
      '[exec] memory_peak=22.1MB | cpu_time=89ms | wall_time=102ms',
      '[verdict] ACCEPTED · All 12/12 testcases passed',
    ],
  },
};

function EndorseButton({ moduleId, count, endorsed, onEndorse }) {
  return (
    <button
      type="button"
      onClick={() => onEndorse(moduleId)}
      disabled={endorsed}
      className={`flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
        endorsed
          ? 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
          : 'border-[#F8FAFC]/15 bg-[#090A0F] text-[#F8FAFC] hover:border-[#38BDF8] hover:text-[#38BDF8]'
      }`}
    >
      <ThumbsUp className="h-3.5 w-3.5" />
      <span>{endorsed ? 'Architecture Endorsed' : 'Endorse Architecture'}</span>
      <span className="ml-1 rounded bg-[#F8FAFC]/8 px-1.5 py-0.5 text-[11px] font-semibold">
        {count ?? 0}
      </span>
    </button>
  );
}

export default function CaseStudyModules({
  activePillar,
  endorsements,
  endorsedMap,
  onEndorse,
}) {
  const [studyMode, setStudyMode] = useState('citation');
  const [sandboxLang, setSandboxLang] = useState('cpp');
  const [simulating, setSimulating] = useState(false);

  const isVisible = (pillar) => activePillar === 'all' || activePillar === pillar;

  const runSimulation = () => {
    setSimulating(true);
    setTimeout(() => setSimulating(false), 380);
  };

  return (
    <section id="case-studies" className="border-b border-[#F8FAFC]/12 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8]">
              Interactive Case-Study Modules
            </span>
            <h2 className="mt-1 font-editorial text-3xl text-[#F8FAFC] sm:text-4xl">
              Architecture Proofs &amp; Live Inspectors
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[#F8FAFC]/60">
            Click endorsements to persist via POST /api/endorse/:moduleId
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. StudyMind AI */}
          <Tilt3DCard>
          <motion.article
            layout
            className={`rounded-md border border-[#F8FAFC]/15 bg-[#11131C] p-5 sm:p-6 shadow-[0_10px_28px_-10px_rgba(18,19,22,0.1)] transition-opacity ${
              isVisible('RAG & Agents') ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#F8FAFC]/10 pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#38BDF8]">
                  <FileSearch className="h-3.5 w-3.5" />
                  <span>MODULE 01 · RAG &amp; AGENTS</span>
                </div>
                <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                  StudyMind AI — Multimodal RAG &amp; MCP Workbench
                </h3>
                <p className="mt-1 text-sm text-[#F8FAFC]/75">
                  Serving 150+ users with React, Node.js, MongoDB Atlas Vector Search, Groq API,
                  Tesseract.js OCR, and Brevo OTP authentication.
                </p>
              </div>
              <EndorseButton
                moduleId="studymind"
                count={endorsements.studymind}
                endorsed={!!endorsedMap.studymind}
                onEndorse={onEndorse}
              />
            </div>

            <div className="mt-4">
              <div className="mb-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStudyMode('citation')}
                  className={`rounded px-3 py-1 font-mono-tech text-xs transition-colors ${
                    studyMode === 'citation'
                      ? 'bg-[#F8FAFC] text-[#090A0F]'
                      : 'bg-[#090A0F] text-[#F8FAFC]/70 hover:text-[#F8FAFC]'
                  }`}
                >
                  Citation Inspector
                </button>
                <button
                  type="button"
                  onClick={() => setStudyMode('mcp')}
                  className={`rounded px-3 py-1 font-mono-tech text-xs transition-colors ${
                    studyMode === 'mcp'
                      ? 'bg-[#F8FAFC] text-[#090A0F]'
                      : 'bg-[#090A0F] text-[#F8FAFC]/70 hover:text-[#F8FAFC]'
                  }`}
                >
                  MCP Tool Trace
                </button>
              </div>

              {studyMode === 'citation' ? (
                <div className="grid grid-cols-1 gap-3 rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70 p-4 md:grid-cols-3">
                  <div className="rounded border border-[#F8FAFC]/10 bg-[#11131C] p-3">
                    <div className="font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                      01. OCR &amp; CHUNKING
                    </div>
                    <p className="mt-1 text-xs text-[#F8FAFC]/75">
                      Tesseract.js extracts text from handwritten/scanned notes into 512-token
                      overlapping chunks.
                    </p>
                  </div>
                  <div className="rounded border border-[#F8FAFC]/10 bg-[#11131C] p-3">
                    <div className="font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                      02. ATLAS VECTOR SEARCH
                    </div>
                    <p className="mt-1 text-xs text-[#F8FAFC]/75">
                      Top-k cosine similarity retrieval returns exact page &amp; chunk IDs before
                      prompt assembly.
                    </p>
                  </div>
                  <div className="rounded border border-[#F8FAFC]/10 bg-[#11131C] p-3">
                    <div className="font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                      03. BREVO OTP + GROQ
                    </div>
                    <p className="mt-1 text-xs text-[#F8FAFC]/75">
                      Brevo OTP gates 150+ user sessions; Groq API synthesizes answers with inline
                      [chunk_id] citations.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded border border-[#F8FAFC]/12 bg-[#F8FAFC] p-4 font-mono-tech text-xs text-[#090A0F]">
                  <div className="text-[#93C5FD]">
                    $ mcp.call(&quot;vector_search&quot;, &#123; query: &quot;OS deadlock
                    prevention&quot;, topK: 4 &#125;)
                  </div>
                  <div className="mt-1.5 text-[#090A0F]/80">
                    → matched: [doc_os_unit3#p14 (0.91), doc_os_unit3#p15 (0.88)]
                  </div>
                  <div className="mt-1 text-emerald-400">
                    → groq.complete() grounded with 2 verified citations · 0 hallucinations
                  </div>
                </div>
              )}
            </div>
          </motion.article>
          </Tilt3DCard>

          {/* 2. Dockerized Online Judge */}
          <Tilt3DCard>
          <motion.article
            layout
            className={`rounded-md border border-[#F8FAFC]/15 bg-[#11131C] p-5 sm:p-6 shadow-[0_10px_28px_-10px_rgba(18,19,22,0.1)] transition-opacity ${
              isVisible('Systems & Judge') ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#F8FAFC]/10 pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#38BDF8]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>MODULE 02 · SYSTEMS &amp; JUDGE</span>
                </div>
                <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                  Dockerized Online Judge &amp; Code Engine
                </h3>
                <p className="mt-1 text-sm text-[#F8FAFC]/75">
                  Isolated C++, Java, and Python execution with cgroup CPU/memory/time limits and
                  Socket.io live output streaming.
                </p>
              </div>
              <EndorseButton
                moduleId="judge"
                count={endorsements.judge}
                endorsed={!!endorsedMap.judge}
                onEndorse={onEndorse}
              />
            </div>

            <div className="mt-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {Object.entries(SANDBOX_LANGS).map(([key, cfg]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSandboxLang(key)}
                      className={`rounded px-3 py-1 font-mono-tech text-xs transition-colors ${
                        sandboxLang === key
                          ? 'bg-[#F8FAFC] text-[#090A0F]'
                          : 'bg-[#090A0F] text-[#F8FAFC]/70 hover:text-[#F8FAFC]'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={runSimulation}
                  className="flex items-center gap-1.5 rounded border border-[#38BDF8] px-2.5 py-1 font-mono-tech text-xs text-[#38BDF8] hover:bg-[#38BDF8] hover:text-white transition-colors"
                >
                  <Play className="h-3 w-3" />
                  <span>{simulating ? 'Streaming...' : 'Simulate Sandbox'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                <div className="grid grid-cols-3 gap-2 rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70 p-3 lg:col-span-5">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#F8FAFC]/55">CPU QUOTA</div>
                    <div className="mt-0.5 font-mono-tech text-xs font-semibold text-[#F8FAFC]">
                      {SANDBOX_LANGS[sandboxLang].cpu}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#F8FAFC]/55">MEM LIMIT</div>
                    <div className="mt-0.5 font-mono-tech text-xs font-semibold text-[#F8FAFC]">
                      {SANDBOX_LANGS[sandboxLang].memory}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#F8FAFC]/55">WALL TIMEOUT</div>
                    <div className="mt-0.5 font-mono-tech text-xs font-semibold text-[#F8FAFC]">
                      {SANDBOX_LANGS[sandboxLang].timeout}
                    </div>
                  </div>
                  <div className="col-span-3 mt-2 border-t border-[#F8FAFC]/10 pt-2 font-mono-tech text-[11px] text-[#F8FAFC]/75">
                    $ {SANDBOX_LANGS[sandboxLang].cmd}
                  </div>
                </div>

                <div className="rounded border border-[#F8FAFC]/12 bg-[#F8FAFC] p-3.5 font-mono-tech text-xs text-[#090A0F] lg:col-span-7">
                  {SANDBOX_LANGS[sandboxLang].logs.map((line, i) => (
                    <div
                      key={line}
                      className={`${
                        i === SANDBOX_LANGS[sandboxLang].logs.length - 1
                          ? 'text-emerald-400'
                          : 'text-[#090A0F]/80'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
          </Tilt3DCard>

          {/* 3. Chakraview (SIH 2025) */}
          <Tilt3DCard>
          <motion.article
            layout
            className={`rounded-md border border-[#F8FAFC]/15 bg-[#11131C] p-5 sm:p-6 shadow-[0_10px_28px_-10px_rgba(18,19,22,0.1)] transition-opacity ${
              isVisible('Full-Stack & DB') ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#F8FAFC]/10 pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#38BDF8]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>MODULE 03 · FULL-STACK &amp; DB</span>
                </div>
                <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                  Chakraview (SIH 2025) — Real-Time Attendance Telemetry
                </h3>
                <p className="mt-1 text-sm text-[#F8FAFC]/75">
                  Built with React.js, Redux Toolkit, Node.js, Express.js, and MongoDB. Qualified
                  at the SIH 2025 institute-level screening at MANIT Bhopal.
                </p>
              </div>
              <EndorseButton
                moduleId="chakraview"
                count={endorsements.chakraview}
                endorsed={!!endorsedMap.chakraview}
                onEndorse={onEndorse}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70 p-3.5">
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>SIH 2025 QUALIFIER</span>
                </div>
                <p className="mt-1 text-xs text-[#F8FAFC]/75">
                  Cleared institute-level Smart India Hackathon 2025 evaluation at MANIT Bhopal.
                </p>
              </div>
              <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70 p-3.5">
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>REDUX TOOLKIT STATE</span>
                </div>
                <p className="mt-1 text-xs text-[#F8FAFC]/75">
                  Normalized attendance slices &amp; optimistic UI updates for cohort dashboards.
                </p>
              </div>
              <div className="rounded border border-[#F8FAFC]/10 bg-[#090A0F]/70 p-3.5">
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#38BDF8]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>MONGODB AGGREGATION</span>
                </div>
                <p className="mt-1 text-xs text-[#F8FAFC]/75">
                  Indexed Express + MongoDB pipelines computing real-time attendance analytics.
                </p>
              </div>
            </div>
          </motion.article>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
