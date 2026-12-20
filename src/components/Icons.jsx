/** Small line icons. They inherit the text colour. */
const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const HeartIcon = ({ filled, ...p }) => (
  <svg {...base} {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={filled ? '#B5473A' : 'none'} stroke={filled ? '#B5473A' : 'currentColor'} /></svg>
);
export const BagIcon = (p) => <svg {...base} {...p}><path d="M4 8h16l-1.5 11h-13z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>;
export const PinIcon = (p) => <svg {...base} width={20} height={20} {...p}><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>;
export const SearchIcon = (p) => <svg {...base} width={18} height={18} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
export const CloseIcon = (p) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const InstagramIcon = (p) => <svg {...base} width={18} height={18} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>;
// export const PinterestIcon = (p) => <svg {...base} width={18} height={18} {...p}><circle cx="12" cy="12" r="9" /><path d="M11 8c3-1 6 1 5 4s-4 3-5 1M11 10l-2 10" /></svg>;
export const WhatsAppIcon = (p) => <svg {...base} width={18} height={18} {...p}><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z" /></svg>;

/** The avocado-half logo mark. */
   
/** The avocado-half logo mark. */
export const LogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3c7 0 11 7 13 14s1 20-13 20S5 24 7 17 13 3 20 3z" fill="#2F4419" />
    <path d="M20 7c5 0 8 6 9.5 11.5S29 33 20 33s-11-9-9.5-14.5S15 7 20 7z" fill="#DDE7A6" />
    <circle cx="20" cy="23" r="6.5" fill="#7A4A28" />
    <circle cx="18" cy="21" r="1.8" fill="#B07A4E" />
  </svg>
);