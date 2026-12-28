// Inline outline symbols, optically aligned to the site's text.
const paths={
  globe:'<circle cx="12" cy="12" r="9.3"/><path d="M2.8 12h18.4M12 2.7c5 5 5 13.6 0 18.6-5-5-5-13.6 0-18.6Z"/>',
  mail:'<rect x="2.2" y="4.55" width="19.6" height="14.9" rx="2.2"/><path d="m3 6.1 8.2 6.35c.5.4 1.1.4 1.6 0L21 6.1"/>',
  cap:'<path fill="currentColor" stroke="none" d="M.2 8 12 2.7 23.8 8 12 13.4ZM4.4 11.8 12 15.2l7.6-3.4v5.1Q12 22.5 4.4 16.9Z"/><path d="M22 9v6.9" stroke-width="1.5"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .72a11.52 11.52 0 00-3.64 22.45c.58.1.78-.25.78-.56v-2.23c-3.21.7-3.89-1.37-3.89-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.3-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18A10.9 10.9 0 0112 6.2c.98 0 1.95.13 2.87.39 2.2-1.49 3.16-1.18 3.16-1.18.64 1.58.24 2.74.12 3.04.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.27 5.69.42.36.79 1.07.79 2.15v3.23c0 .31.21.66.79.55A11.52 11.52 0 0012 .72Z"/>',
  orcid:'<circle cx="12" cy="12" r="10.6" fill="currentColor" stroke="none"/><path stroke="var(--black)" stroke-width="1.75" d="M7.4 10v7m3.5 0V7.9h2.4a4.55 4.55 0 0 1 0 9.1z"/><circle cx="7.4" cy="7.1" r="1" fill="var(--black)" stroke="none"/>',
  person:'<circle cx="12" cy="7.3" r="4.1"/><path d="M4 21v-1.5c0-3.4 3.5-5.4 8-5.4s8 2 8 5.4V21"/>',
  news:'<path d="M5.4 19V3.5h15.8V19c0 1.1-.9 2-2 2H4.8c-1.4 0-2.2-1-2.2-2.3V8.2h2.8M9 14.1h8.6M9 17.6h8.6M14.9 7.3h2.7m-2.7 3.2h2.7"/><rect x="8.9" y="7.2" width="3.3" height="3.3" rx=".25"/>',
  book:'<path d="M12 6c-2.2-1.7-6.2-2.4-10-1v14c3.4-1.35 7.1-.75 10 .85 2.9-1.6 6.6-2.2 10-.85V5c-3.8-1.4-7.8-.7-10 1Zm0 0v13.8"/>',
  file:'<path d="M5 2.7h9L19 8v13.3H5zM14 3v5h5M8.5 12.3h7m-7 3.3h7"/>',
  code:'<path d="m7.6 6.9-5.2 5.2 5.2 5.1M16.4 6.9l5.2 5.2-5.2 5.1M14.2 4.1 9.8 20"/>',
  quote:'<path d="M10 6.5a7 7 0 0 0-6.5 7v4.3h6v-6H4m17-5.3a7 7 0 0 0-6.5 7v4.3h6v-6H15"/>',
  search:'<circle cx="10.3" cy="10.3" r="7"/><path d="m15.4 15.4 5.5 5.5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',
  copy:'<rect x="8.5" y="8.5" width="12" height="13" rx="2"/><path d="M15.5 5.5v-1a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
  trophy:'<path d="M6 3h12v4c0 5-3 8-6 8s-6-3-6-8Zm0 2H2v2q0 5 6 5m10-7h4v2q0 5-6 5M12 15v5M7.5 21h9"/>',
  play:'<circle cx="12" cy="12" r="9.3"/><path d="m10 8 6 4-6 4z"/>',
  check:'<path d="m4.5 12 5 5L20 6.6"/>',layers:'<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
  plus:'<path d="M12 4v16M4 12h16"/>', link:'<path d="M9 14.8 15 9m-5.6-1.8 3.4-3.4a5.2 5.2 0 0 1 7.4 7.4l-3.4 3.4M14.6 16.8l-3.4 3.4a5.2 5.2 0 0 1-7.4-7.4l3.4-3.4"/>'
};
function icon(id){return `<svg class="ic i-${id}" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[id]}</svg>`}
const insignia=`<svg class="insignia" viewBox="0 0 94 64" aria-hidden="true">
<defs><linearGradient id="nib" x1=".2" y1=".25" x2=".75" y2="1"><stop stop-color="#7458fa"/><stop offset=".45" stop-color="#a069ed"/><stop offset="1" stop-color="#f18ec5"/></linearGradient><linearGradient id="inkline" x1="0" y1=".8" x2="1" y2=".15"><stop stop-color="var(--ink1)"/><stop offset=".46" stop-color="var(--ink2)"/><stop offset="1" stop-color="var(--ink3)"/></linearGradient></defs>
<g fill="url(#nib)">
<path d="M7 20C2 18 19 12 34 9 52 5 59 5 56 10 55 12 47 17 41 21L15 41C9 46 10 46 20 43Q54 33 80 34C52 37 41 40 15 49C6 52 3 50 6 46Q11 39 46 13Q51 10 45 11Q22 14 7 20Z"/>
<path d="M37 15Q33 16 36 23Q40 34 48 33C56 32 66 21 74 14C60 39 39 63 27 60C22 58 30 49 48 44C31 47 19 58 26 62C37 68 60 48 79 15C86 4 83 2 77 8C66 19 54 31 49 30Q42 30 39 16Q39 13 37 15Z"/>
<path d="M21 31Q41 25 59 25Q39 28 24 33C20 34 18 32 21 31ZM65 42C74 40 84 39 92 40Q77 40 62 45Z"/></g></svg>`;

paths.sun='<circle cx="12" cy="12" r="4.25"/><path d="M12 1.6V4m0 16v2.4M1.6 12H4m16 0h2.4M4.65 4.65l1.7 1.7m11.3 11.3 1.7 1.7M4.65 19.35l1.7-1.7m11.3-11.3 1.7-1.7"/>';
paths.moon='<path d="M20.9 13.5A9.25 9.25 0 1 1 10.5 3.1a7.55 7.55 0 0 0 10.4 10.4Z"/>';

paths.arrow='<path d="M4 12h15m-6-6 6 6-6 6"/>';
paths.expand='<path d="M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5"/>';
paths.pause='<path d="M8 5v14m8-14v14" stroke-width="3"/>';
paths.restart='<path d="M4 10a8.2 8.2 0 1 1 1.7 7M4 4v6h6"/>';
paths.curve='<path d="M3 3v18h18M6 16C7 10 10 6 21 4"/>';
paths.branch='<path d="M4 13h4a4 4 0 0 0 4-4 4 4 0 0 1 4-4h1M8 13a4 4 0 0 1 4 3 4 4 0 0 0 4 3h1"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/>';
paths.scholar='<g stroke="none"><path fill="#4285f4" d="M12 1 0 10l12 9z"/><path fill="#2261cf" d="m12 1 12 9-12 9z"/><circle cx="12" cy="16" r="7" fill="#96bdfb"/><path d="M5 16a7 7 0 0 1 14 0" fill="#75a6f7"/></g>';

// Two ruled surfaces behind the portrait. Each strand interpolates between the boundary curves.
function silk(){
 const threads=(a,b,n)=>Array.from({length:n},(_,i)=>{
   const d='M'+a.map((v,k)=>typeof v==='string'?v:Math.round(v+(b[k]-v)*i/(n-1))).join(' ');
   return `<path d="${d}"/>`;
 }).join('');
 return `<svg class="silk" viewBox="0 0 1500 430" preserveAspectRatio="none" fill="none" aria-hidden="true">
  <defs>
   <linearGradient id="waveA" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1500" y2="0">
   <stop stop-color="var(--strand1)"/><stop offset=".27" stop-color="var(--strand1)" stop-opacity=".04"/><stop offset=".45" stop-color="var(--strand2)"/>
   <stop offset=".67" stop-color="var(--strand1)"/><stop offset=".88" stop-color="var(--strand2)"/><stop offset="1" stop-color="var(--strand1)"/></linearGradient>
   <linearGradient id="waveB" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1500" y2="0">
   <stop stop-color="var(--strand1)"/><stop offset=".3" stop-color="var(--strand2)" stop-opacity=".1"/><stop offset=".5" stop-color="var(--strand3)"/><stop offset=".7" stop-color="var(--ribbon)"/><stop offset="1" stop-color="var(--strand3)"/></linearGradient>
  </defs>
  <g stroke="url(#waveB)" opacity=".68" stroke-width="1.05">${threads([-50,302,'C',340,555,577,260,816,231,'S',1231,557,1550,16],[-50,335,'C',324,488,601,439,824,180,'S',1225,510,1550,157],38)}</g>
  <g stroke="url(#waveA)" opacity=".61" stroke-width=".86">${threads([-50,337,'C',191,228,519,626,805,233,'S',1163,446,1550,47],[-50,240,'C',139,426,572,518,806,345,'S',1204,-40,1550,253],53)}</g>
 </svg>`;
}
Object.assign(paths,{
 home:'<path d="M3 10.3 12 3l9 7.3v9.1a1.6 1.6 0 0 1-1.6 1.6H15v-7H9v7H4.6A1.6 1.6 0 0 1 3 19.4Z"/>',
 people:'<circle cx="9" cy="8" r="3.7"/><path d="M2 20v-1c0-3 3-5 7-5s7 2 7 5v1M16 4.5a3.6 3.6 0 0 1 0 7M18 14.2a5.5 5.5 0 0 1 4 5.8"/>',
 research:'<ellipse cx="12" cy="12" rx="11" ry="4.6" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.6" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
 talk:'<path d="M2 3h20M4 3v13h16V3M12 16v2l-5 3m5-3 5 3M8 12l3-4 2 2 3-3"/>',
 sparkle:'<path d="M11 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9Z" fill="currentColor" stroke="none"/><path d="M19 3v5m-2.5-2.5h5"/>'
});
