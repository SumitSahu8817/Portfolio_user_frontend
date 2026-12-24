export const PROFILE = {
  name: 'Sumit Sahu',
  role: 'Full-Stack Systems Engineer & CSE Undergrad',
  institution: 'NIT / MANIT Bhopal',
  degree: 'B.Tech CSE (2024–2028)',
  cgpa: '8.48 / 10',
  email: 'sumitsahu1684@gmail.com',
  phone: '+91-8817301627',
  domain: 'Sumit Sahu.in',
  github: 'https://github.com/sumitsahu1684',
  linkedin: 'https://linkedin.com/in/sumitsahu1684',
  location: 'Bhopal, India',
};

export const SYSTEM_NODES = [
  {
    id: 'studymind',
    code: 'SYS-01',
    label: 'StudyMind AI',
    sublabel: 'Multimodal RAG + MCP',
    pillar: 'RAG & Agents',
    metrics: ['150+ active users', 'Brevo OTP Auth', 'Vector Search'],
    summary:
      'Multimodal academic intelligence pipeline combining Tesseract.js OCR, MongoDB Atlas Vector Search, and Groq inference with verifiable citation grounding.',
    architecture: [
      { stage: 'Ingest', detail: 'PDF / Image → Tesseract.js OCR → Chunked Embeddings' },
      { stage: 'Retrieve', detail: 'MongoDB Atlas Vector Search (top-k cosine similarity)' },
      { stage: 'Reason', detail: 'Groq API + MCP tool context → Grounded Citation Response' },
      { stage: 'Auth', detail: 'Brevo OTP verification + Express session guard' },
    ],
  },
  {
    id: 'judge',
    code: 'SYS-02',
    label: 'Online Judge',
    sublabel: 'Dockerized Sandbox',
    pillar: 'Systems & Judge',
    metrics: ['C++ / Java / Python', 'Socket.io Stream', 'Resource Limits'],
    summary:
      'Isolated code execution engine running untrusted submissions inside ephemeral Docker containers with strict CPU, memory, and wall-clock cgroups.',
    architecture: [
      { stage: 'Queue', detail: 'Submission payload → Job dispatcher → Container pool' },
      { stage: 'Isolate', detail: 'Docker --cpus=0.5 --memory=256m --network=none' },
      { stage: 'Execute', detail: 'Compile & run (g++ / javac / python3) with SIGKILL timeout' },
      { stage: 'Stream', detail: 'Socket.io real-time stdout/stderr & verdict telemetry' },
    ],
  },
  {
    id: 'chakraview',
    code: 'SYS-03',
    label: 'Chakraview',
    sublabel: 'SIH 2025 Qualifier',
    pillar: 'Full-Stack & DB',
    metrics: ['SIH 2025 Qualifier', 'Redux Toolkit', 'Live Analytics'],
    summary:
      'Institute-level Smart India Hackathon 2025 qualifying platform engineered for real-time attendance telemetry and automated screening workflows.',
    architecture: [
      { stage: 'Client', detail: 'React.js + Redux Toolkit deterministic state store' },
      { stage: 'API', detail: 'Node.js + Express.js REST endpoints with role guards' },
      { stage: 'Store', detail: 'MongoDB indexed attendance & cohort aggregation' },
      { stage: 'Proof', detail: 'Cleared MANIT Bhopal SIH 2025 institute-level screening' },
    ],
  },
  {
    id: 'core',
    code: 'SYS-04',
    label: 'CS Core & CP',
    sublabel: '1685 LC · 500+ DSA',
    pillar: 'CS Core & CP',
    metrics: ['LeetCode 1685', 'CodeChef 1443 (Div 3)', 'OS / DBMS / CN'],
    summary:
      'Algorithmic problem-solving backed by 500+ DSA problems and foundational systems mastery across OS, DBMS, Computer Networks, and OOP.',
    architecture: [
      { stage: 'LeetCode', detail: '1685 Contest Rating · 500+ problems solved' },
      { stage: 'CodeChef', detail: '1443 Rating (Division 3)' },
      { stage: 'Systems', detail: 'OS, DBMS, Computer Networks, OOP, DSA' },
      { stage: 'Languages', detail: 'C, C++, Python, JavaScript' },
    ],
  },
];

export const CAPABILITY_PILLARS = [
  { id: 'all', label: 'All Systems', code: '00' },
  { id: 'Systems & Judge', label: 'Systems & Judge', code: '01' },
  { id: 'RAG & Agents', label: 'RAG & Agents', code: '02' },
  { id: 'Full-Stack & DB', label: 'Full-Stack & DB', code: '03' },
  { id: 'CS Core & CP', label: 'CS Core & CP', code: '04' },
];

export const EDUCATION = [
  {
    period: '2024 – 2028',
    institution: 'NIT / MANIT Bhopal',
    credential: 'B.Tech in Computer Science & Engineering',
    score: 'CGPA: 8.48 / 10',
  },
  {
    period: '2024',
    institution: 'Rampion Public School, Dabra',
    credential: 'Class XII (Senior Secondary)',
    score: '86%',
  },
  {
    period: '2022',
    institution: 'RASS JB Public School, Dabra',
    credential: 'Class X (Secondary)',
    score: '91%',
  },
];

export const LEADERSHIP = [
  {
    period: '2025 – Present',
    role: 'Administrative Head',
    org: 'AAROHA Club, MANIT Bhopal',
    pillar: 'CS Core & CP',
    detail: 'Leading operations, event logistics, and cross-team coordination.',
  },
  {
    period: '2026 – Present',
    role: 'Technical Executive',
    org: 'Zenith Club, MANIT Bhopal',
    pillar: 'Systems & Judge',
    detail: 'Driving technical workshops, coding initiatives, and engineering mentorship.',
  },
];

export const STACK_GROUPS = [
  {
    pillar: 'CS Core & CP',
    title: 'Languages & CS Core',
    items: ['C', 'C++', 'Python', 'JavaScript', 'OS', 'DBMS', 'CN', 'OOP', 'DSA'],
  },
  {
    pillar: 'Full-Stack & DB',
    title: 'Full-Stack & Databases',
    items: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB Atlas'],
  },
  {
    pillar: 'RAG & Agents',
    title: 'AI, RAG & OCR',
    items: ['MCP', 'RAG', 'Vector Search', 'Tesseract.js', 'Groq API'],
  },
  {
    pillar: 'Systems & Judge',
    title: 'Systems & Real-Time',
    items: ['Docker', 'Socket.io', 'cgroups / Sandbox', 'Rate Limiting'],
  },
];
