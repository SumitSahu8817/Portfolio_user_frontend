const API_BASE = import.meta.env.VITE_API_URL || '';

function getSessionId() {
  let sid = localStorage.getItem('dev_os_session_id');
  if (!sid) {
    sid = `sess_${Math.random().toString(36).slice(2, 12)}_${Date.now()}`;
    localStorage.setItem('dev_os_session_id', sid);
  }
  return sid;
}

export async function fetchMeta() {
  const res = await fetch(`${API_BASE}/api/meta`);
  if (!res.ok) throw new Error('API unreachable');
  return res.json();
}

export async function fetchEndorsements() {
  const res = await fetch(`${API_BASE}/api/endorse`);
  if (!res.ok) throw new Error('Failed to load endorsements');
  return res.json();
}

export async function endorseModule(moduleId) {
  const res = await fetch(`${API_BASE}/api/endorse/${moduleId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': getSessionId(),
    },
  });
  return res.json();
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_BASE}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(
      data.error || 'Backend API is offline (port 4000). Please run npm run dev.'
    );
  }
  return data;
}
