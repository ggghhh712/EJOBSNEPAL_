// Inline SVG icons (sky-blue, currentColor) for the service cards
const P = {
  data: <><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 9.5c0 1.7 3.6 3 8 3s8-1.3 8-3M4 14c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#fff" strokeWidth="1.4"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/></>,
  phone: <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>,
  users: <><circle cx="9" cy="7.5" r="3.5"/><path d="M2 20v-1.5C2 15.5 5 14 9 14s7 1.5 7 4.5V20z"/><circle cx="17" cy="8.5" r="2.7"/><path d="M17 13.5c3 0 5 1.2 5 3.5V20h-4.5v-2.5c0-1.6-.6-3-1.6-3.8.3-.1.7-.2 1.1-.2z"/></>,
  office: <><path d="M9 3h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v3H2V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v2h6V5z"/><path d="M2 14h8v1.5h4V14h8v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/></>,
  it: <><path d="M4 5h16a1 1 0 0 1 1 1v9H3V6a1 1 0 0 1 1-1zm1.5 1.5v7h13v-7z"/><path d="M1 17h22v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z"/></>,
  finance: <><path d="M3 3h2v16h16v2H3z"/><rect x="7" y="11" width="3" height="7" rx=".6"/><rect x="12" y="7" width="3" height="11" rx=".6"/><rect x="17" y="13" width="3" height="5" rx=".6"/></>,
};
export default function Icon({ name }) {
  if (!P[name]) return null;
  return <svg className="card-icon" viewBox="0 0 24 24" width="56" height="56" fill="currentColor" aria-hidden="true">{P[name]}</svg>;
}
