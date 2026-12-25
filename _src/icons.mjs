const shapes={
 search:'<circle cx="10.8" cy="10.8" r="7.6"/><path d="m16.6 16.6 4.6 4.6"/>',
 moon:'<path d="M21.1 13.4A9.3 9.3 0 0 1 10.6 2.9 9.2 9.2 0 1 0 21.1 13.4Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 go:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 back:'<path d="M19 12H5l6-6m-6 6 6 6"/>',
 out:'<path d="M6 18 18 6M7 6h11v11"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .8A11.5 11.5 0 0 0 8.4 23.2c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.7-1.4-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.7.3 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.5-2.8 5.5-5.5 5.8.5.4.8 1.1.8 2.2v3.2c0 .4.2.7.9.6A11.5 11.5 0 0 0 12 .8Z"/>',
 folder:'<path d="M2 18V6a2 2 0 0 1 2-2h5l2 3h8a2 2 0 0 1 2 2v1M2 18l3-7h18l-3.2 9H4a2 2 0 0 1-2-2Z"/>',
 write:'<path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M10 11l8-8a2 2 0 0 1 3 3l-8 8-4 1Z"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
}
export const ico=k=>'<svg class="ico '+k+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+shapes[k]+'</svg>'
