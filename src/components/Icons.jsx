// Иконки-контур в стиле Heroicons (SVG, не эмодзи — по гайдлайну Trust & Authority).
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const IconHome = (p) => (
  <svg {...base} {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></svg>
)
export const IconUsers = (p) => (
  <svg {...base} {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0" /><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1" /><path d="M17.5 14.4A5.5 5.5 0 0 1 20.5 20" /></svg>
)
export const IconPassport = (p) => (
  <svg {...base} {...p}><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10" r="2.6" /><path d="M9 16h6" /></svg>
)
export const IconCheck = (p) => (
  <svg {...base} {...p}><path d="m5 12.5 4.2 4.2L19 7" /></svg>
)
export const IconShield = (p) => (
  <svg {...base} {...p}><path d="M12 3 5 6v6c0 4.4 3 7.4 7 9 4-1.6 7-4.6 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
)
export const IconStar = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none"><path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.3l6-.8L12 3Z" /></svg>
)
export const IconPhone = (p) => (
  <svg {...base} {...p}><path d="M6 3h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L20 15v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 6.2 2 2 0 0 1 6 4V3Z" /></svg>
)
export const IconSun = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
export const IconEuro = (p) => (
  <svg {...base} {...p}><path d="M17 6.5A6 6 0 0 0 7 11m10 6.5A6 6 0 0 1 7 13" /><path d="M4 10.5h8M4 13.5h8" /></svg>
)
export const IconDoc = (p) => (
  <svg {...base} {...p}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /><path d="M10 12h5M10 15h5" /></svg>
)
export const IconClock = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>
)
export const IconChat = (p) => (
  <svg {...base} {...p}><path d="M4 5h16v11H8l-4 3V5Z" /><path d="M8 9h8M8 12h5" /></svg>
)
export const IconArrow = (p) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const IconMap = (p) => (
  <svg {...base} {...p}><path d="M12 21c4-4.5 6-8 6-11a6 6 0 1 0-12 0c0 3 2 6.5 6 11Z" /><circle cx="12" cy="10" r="2.2" /></svg>
)
export const IconGlobe = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.6 2.5 15 0 18-2.5-3-2.5-15.4 0-18Z" /></svg>
)
export const IconBuilding = (p) => (
  <svg {...base} {...p}><path d="M4 21V7l7-4 7 4v14" /><path d="M2 21h20" /><path d="M8.5 10h2M13.5 10h2M8.5 14h2M13.5 14h2" /><path d="M10 21v-3.5h4V21" /></svg>
)
export const IconArea = (p) => (
  <svg {...base} {...p}><rect x="4" y="4" width="16" height="16" rx="1.5" /><path d="M8 4v4H4M16 20v-4h4" /></svg>
)
export const IconCalendar = (p) => (
  <svg {...base} {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
)
export const IconLayers = (p) => (
  <svg {...base} {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3.5 12.5 8.5 4.7 8.5-4.7" /></svg>
)
