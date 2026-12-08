// Mascot sprite: symbols are drawn once and reused with <use href="#name" />.
// Colours come from --m-* CSS variables so they follow the light and dark themes.
export default function MascotSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>

<g id="face"><circle cx="40" cy="52" r="3.4" fill="var(--m-line)"/><circle cx="60" cy="52" r="3.4" fill="var(--m-line)"/><ellipse cx="32" cy="61" rx="5" ry="3.2" fill="var(--m-cheek)"/><ellipse cx="68" cy="61" rx="5" ry="3.2" fill="var(--m-cheek)"/><path d="M45 60q5 5 10 0" stroke="var(--m-line)" strokeWidth="2.5" fill="none" strokeLinecap="round"/></g>
<symbol id="ghost" viewBox="0 0 100 100"><path d="M18 92V46a32 32 0 0 1 64 0v46l-10.7-8-10.6 8-10.7-8-10.6 8-10.7-8z" fill="var(--m-w)" stroke="var(--m-line)" strokeWidth="3" strokeLinejoin="round"/><use href="#face"/></symbol>
<symbol id="cat" viewBox="0 0 100 68"><path d="M14 46L18 8l24 16q8-2 16 0L82 8l4 38q0 16-36 16T14 46z" fill="var(--m-peach)" stroke="var(--m-line)" strokeWidth="3" strokeLinejoin="round"/><path d="M22 22l1-8 8 5zM78 22l-1-8-8 5z" fill="var(--m-blush)"/><circle cx="38" cy="40" r="3.3" fill="var(--m-line)"/><circle cx="62" cy="40" r="3.3" fill="var(--m-line)"/><ellipse cx="29" cy="48" rx="5" ry="3" fill="var(--m-cheek)"/><ellipse cx="71" cy="48" rx="5" ry="3" fill="var(--m-cheek)"/><path d="M47 46q3 3.5 6 0" stroke="var(--m-line)" strokeWidth="2.4" fill="none" strokeLinecap="round"/><path d="M20 44H9M21 50l-10 3M80 44h11M79 50l10 3" stroke="var(--m-line)" strokeWidth="2" strokeLinecap="round"/><ellipse cx="30" cy="62" rx="10" ry="5.5" fill="var(--m-w)" stroke="var(--m-line)" strokeWidth="3"/><ellipse cx="70" cy="62" rx="10" ry="5.5" fill="var(--m-w)" stroke="var(--m-line)" strokeWidth="3"/></symbol>
<symbol id="dumpling" viewBox="0 0 100 100"><path d="M8 68Q10 30 50 22Q90 30 92 68Q92 88 50 88Q8 88 8 68z" fill="var(--m-w)" stroke="var(--m-line)" strokeWidth="3" strokeLinejoin="round"/><path d="M30 30l3 12M42 25l1 14M58 25l-1 14M70 30l-3 12" stroke="var(--m-pleat)" strokeWidth="2.5" strokeLinecap="round"/><use href="#face" y="12"/></symbol>
<symbol id="book" viewBox="0 0 100 100"><rect x="20" y="12" width="62" height="78" rx="8" fill="var(--m-lilac)" stroke="var(--m-line)" strokeWidth="3"/><path d="M32 12v78" stroke="var(--m-line)" strokeWidth="3"/><path d="M68 12v20l5-4 5 4V12z" fill="var(--m-coral)" stroke="var(--m-line)" strokeWidth="2.5" strokeLinejoin="round"/><use href="#face" x="4" y="2"/></symbol>
<symbol id="cloud" viewBox="0 0 100 100"><g fill="var(--m-w)" stroke="var(--m-line)" strokeWidth="3"><circle cx="32" cy="62" r="17"/><circle cx="52" cy="46" r="22"/><circle cx="72" cy="62" r="17"/><rect x="32" y="62" width="40" height="17"/></g><g fill="var(--m-w)"><circle cx="32" cy="62" r="15.5"/><circle cx="52" cy="46" r="20.5"/><circle cx="72" cy="62" r="15.5"/><rect x="31" y="60" width="42" height="17.5"/></g><use href="#face" y="2"/></symbol>
<symbol id="star" viewBox="0 0 100 100"><polygon points="50,8 61,38 93,38 67,57 77,89 50,69 23,89 33,57 7,38 39,38" fill="var(--m-butter)" stroke="var(--m-line)" strokeWidth="3" strokeLinejoin="round"/><use href="#face" y="-2"/></symbol>

      </defs>
    </svg>
  )
}
