// Flat poster drawings for the lessons: exercise icons, the Aosta scenes and the passport stamp.
const I = {
  pane: '<path class="is" fill="#D7A05A" d="M7 41c0-12 11-21 25-21s25 9 25 21c0 4-3 6-7 6H14c-4 0-7-2-7-6z"/><path class="ik" d="M20 29l5 9M30 26l5 10M41 28l4 8"/>',
  cornetto: '<path class="is" fill="#D7A05A" d="M6 40c4-10 14-17 26-17s22 7 26 17c-6 4-14 2-17-2-3 4-15 4-18 0-3 4-11 6-17 2z"/><path class="ik" d="M22 26l2 12M32 24v14M42 26l-2 12"/>',
  zaino: '<path class="is" fill="#8E6B45" d="M17 22c0-7 6-12 15-12s15 5 15 12v26c0 3-2 5-5 5H22c-3 0-5-2-5-5z"/><path class="is" fill="#A88257" d="M17 25c4 4 26 4 30 0v9c-4 3-26 3-30 0z"/><rect class="is" fill="#C9A26B" x="26" y="38" width="12" height="9" rx="2"/><path class="ik" d="M25 10c0-4 14-4 14 0"/>',
  chiave: '<circle class="is" fill="#C49A45" cx="18" cy="32" r="11"/><circle class="is" fill="#F3E6C6" cx="18" cy="32" r="5"/><path class="is" fill="#C49A45" d="M28 29h28v6h-4v6h-5v-6h-3v5h-5v-5H28z"/>',
  arco: '<path class="is" fill="#E6D8B8" d="M10 56V20h44v36H40V40a8 8 0 0 0-16 0v16z"/><rect class="is" fill="#EDE2C7" x="7" y="13" width="50" height="8"/><path class="ik" d="M14 28h6M44 28h6M14 36h6M44 36h6"/>',
  fontana: '<path class="is" fill="#E6D8B8" d="M8 44h48l-4 10H12z"/><rect class="is" fill="#E6D8B8" x="28" y="20" width="8" height="24"/><path class="is" fill="#E6D8B8" d="M22 18h20l-3 5H25z"/><path d="M36 26q10 2 10 16" fill="none" stroke="#5F8E9B" stroke-width="2.4" stroke-linecap="round"/><path d="M14 46h36" stroke="#7FA7B0" stroke-width="3"/>',
  gatto: '<path fill="#2F2622" d="M20 54c-6 0-8-6-6-12 2-7 5-12 5-18l-2-12 7 6c3-1 7-1 10 0l7-6-2 12c0 6 4 11 5 17 1 7-1 13-7 13z"/><path d="M47 52c8 0 10-6 6-12" fill="none" stroke="#2F2622" stroke-width="4" stroke-linecap="round"/><ellipse cx="25" cy="22" rx="2" ry="1.2" fill="#F0C75E"/><ellipse cx="35" cy="22" rx="2" ry="1.2" fill="#F0C75E"/>',
  acqua: '<path class="is" fill="#F6EFE0" d="M18 12h28l-4 42H22z"/><path fill="#9FC0C8" d="M20 28h24l-2.6 24H22.6z"/><path class="ik" d="M18 12h28l-4 42H22z"/>',
  sole: '<circle class="is" fill="#E7B84A" cx="32" cy="32" r="12"/><path class="ik" d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6"/>',
  neve: '<path class="ik w3" d="M32 8v48M11 20l42 24M53 20L11 44"/><path class="ik" d="M26 12l6 5 6-5M26 52l6-5 6 5M10 27l8 1-1-8M54 37l-8-1 1 8M54 27l-8 1 1-8M10 37l8-1-1 8"/>',
  zucchero: '<path class="is" fill="#FBF8F0" d="M10 34l12-6 12 6v12l-12 6-12-6z"/><path class="ik" d="M10 34l12 6 12-6M22 40v12"/><path class="is" fill="#FBF8F0" d="M30 26l12-6 12 6v12l-12 6-12-6z"/><path class="ik" d="M30 26l12 6 12-6M42 32v12"/>',
  caffe: '<path class="is" fill="#F6EFE0" d="M14 30h30v8c0 8-6 13-15 13S14 46 14 38z"/><path class="ik" d="M44 32c7 0 7 9 0 9"/><ellipse class="is" fill="#F6EFE0" cx="29" cy="53" rx="20" ry="4"/><ellipse cx="29" cy="31" rx="13" ry="2.4" fill="#5A3A22"/><path class="ik" d="M24 24q-3-5 0-10M33 24q3-5 0-10"/>',
  macchina: '<rect class="is" fill="#2B57D6" x="8" y="20" width="48" height="32" rx="5"/><path class="is" fill="#2B57D6" d="M22 20l4-7h12l4 7z"/><circle class="is" fill="#F1F4FF" cx="32" cy="36" r="10"/><circle cx="32" cy="36" r="4.5" fill="#141414"/><rect x="45" y="25" width="6" height="3" fill="#F3C22F"/>',
  montagna: '<path class="is" fill="#C9CDB8" d="M4 54l20-34 10 14 8-10 18 30z"/><path fill="#FBF8F0" d="M24 20l-6 10 6-2 4 4 3-4zM42 24l-4 6 4-1 3 3 2-3z"/>',
  chiesa: '<rect class="is" fill="#E6D8B8" x="24" y="20" width="16" height="36"/><path class="is" fill="#B06A45" d="M22 20l10-14 10 14z"/><path class="ik" d="M29 28h6v8h-6zM29 44h6v12h-6z"/>',
};

export function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 64 64" aria-hidden="true">${I[name] || ''}</svg>`;
}


// Palette of the Aosta scenes: flat shapes, no outlines, like a 1960s travel poster.
const C = { sky: '#DDE6FB', cobalt: '#2B57D6', deep: '#1B3A9E', snow: '#FFFFFF', stone: '#E8DFCB', stone2: '#D6C9AE', ink: '#141414', red: '#E2402A', sun: '#F3C22F', green: '#8FB49A', wood: '#6B4428', bread: '#D99A4E' };

/* ---------- the explorable square of Aosta ---------- */
export function piazzaScene() {
  return `<svg class="scene" viewBox="0 0 960 540" role="img" aria-label="La piazza di Aosta all’alba">
  <rect width="960" height="540" fill="${C.sky}"/>
  <g class="spot" data-spot="sole" tabindex="0"><circle cx="812" cy="92" r="46" fill="${C.sun}"/><circle cx="812" cy="92" r="64" fill="none" stroke="${C.sun}" stroke-width="3" stroke-dasharray="2 10"/></g>
  <g class="spot" data-spot="montagna" tabindex="0">
    <path fill="${C.cobalt}" d="M0,300L110,150L170,210L270,80L360,190L430,140L520,230L610,100L700,210L780,160L870,230L960,170V330H0Z"/>
    <path fill="${C.deep}" d="M270,80L360,190L300,330H220ZM610,100L700,210L650,330H560Z" opacity=".55"/>
  </g>
  <g class="spot" data-spot="neve" tabindex="0">
    <path fill="${C.snow}" d="M270,80L236,126L256,118L272,134L290,116L312,128ZM610,100L578,142L598,134L612,148L628,132L646,142ZM110,150L88,182L102,176L114,188L126,174L136,182Z"/>
  </g>
  <path fill="${C.green}" d="M0,320Q240,268 480,300T960,290V380H0Z"/>
  <rect x="0" y="372" width="960" height="168" fill="${C.stone}"/>
  <path d="M0,372H960" stroke="${C.ink}" stroke-width="2"/>
  <g fill="${C.stone2}"><path d="M0,250h120v122H0z"/><path d="M470,270h110v102H470z"/></g>
  <g fill="${C.red}"><path d="M-6,252L60,212L126,252Z"/><path d="M464,272L525,236L586,272Z"/></g>
  <g class="spot" data-spot="chiesa" tabindex="0">
    <rect fill="#F3EEE2" x="598" y="150" width="50" height="222"/>
    <path fill="${C.ink}" d="M592,150L623,70L654,150Z"/>
    <path fill="${C.cobalt}" d="M612,170h22v26h-22zM612,232h22v30h-22z"/>
    <path d="M623,70v-16M617,60h12" stroke="${C.ink}" stroke-width="3"/>
  </g>
  <g class="spot" data-spot="arco" tabindex="0">
    <path fill="${C.stone2}" d="M222,440V196H438V440H372V318A42,42 0 0 0 288,318V440Z"/>
    <rect fill="${C.stone}" x="208" y="174" width="244" height="26"/>
    <rect fill="${C.ink}" x="208" y="200" width="244" height="4"/>
    <path fill="#C2B392" d="M236,214h14v226h-14zM410,214h14v226h-14z"/>
    <path fill="${C.cobalt}" d="M288,440V318A42,42 0 0 1 372,318V440Z" opacity=".35"/>
  </g>
  <g class="inscription" hidden>
    <rect fill="${C.ink}" x="246" y="232" width="168" height="34"/>
    <text x="330" y="255" text-anchor="middle" class="carve">VI · XIII · XVIII · XIII</text>
  </g>
  <g class="spot" data-spot="panetteria" tabindex="0">
    <rect fill="#F6F1E6" x="640" y="262" width="290" height="190"/>
    <g>${Array.from({ length: 10 }, (_, i) => `<rect x="${640 + i * 29}" y="322" width="29" height="30" fill="${i % 2 ? '#F6F1E6' : C.red}"/>`).join('')}</g>
    <rect fill="${C.ink}" x="840" y="360" width="58" height="92"/>
    <circle cx="886" cy="408" r="3.5" fill="${C.sun}"/>
  </g>
  <g class="spot" data-spot="cartello" tabindex="0">
    <rect fill="${C.ink}" x="676" y="276" width="218" height="40"/>
    <text x="785" y="295" text-anchor="middle" class="sign-big">PANETTERIA</text>
    <text x="785" y="309" text-anchor="middle" class="sign-small">BOULANGERIE</text>
  </g>
  <g class="spot" data-spot="pane" tabindex="0">
    <rect fill="${C.cobalt}" x="660" y="368" width="164" height="70"/>
    <path fill="${C.bread}" d="M676,424c0-14 11-21 24-21s24,7 24,21z"/><path fill="#C47F36" d="M728,426c0-16 13-24 28-24s28,8 28,24z"/><path fill="#E8B46A" d="M784,424c0-11 9-16 18-16s18,5 18,16z"/>
  </g>
  <g class="spot" data-spot="gatto" tabindex="0">
    <path fill="${C.ink}" d="M872,262c-15,0-22-4-22-11c0-7 9-11 15-11l3-11 6,8c3,0 6,0 9,1l4-8 2,11c4,2 6,6 6,10c0,7-8,11-23,11z"/>
    <path d="M850,254q-15,-2 -13,-17" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="887" cy="245" rx="1.8" ry="1.1" fill="${C.sun}"/>
  </g>
  <g class="spot" data-spot="fontana" tabindex="0">
    <ellipse fill="${C.stone2}" cx="486" cy="476" rx="82" ry="18"/>
    <path fill="${C.stone2}" d="M404,476v24c0,12 164,12 164,0v-24"/>
    <ellipse fill="${C.cobalt}" cx="486" cy="478" rx="70" ry="12"/>
    <rect fill="${C.stone}" x="476" y="392" width="20" height="86"/>
    <path fill="${C.stone}" d="M460,388h52l-6,10h-40z"/>
    <path d="M496,404q28,4 28,62" fill="none" stroke="${C.cobalt}" stroke-width="4" stroke-linecap="round" class="water"/>
  </g>
  <g class="spot" data-spot="caffe" tabindex="0">
    <ellipse fill="#FFFFFF" cx="612" cy="474" rx="46" ry="10"/>
    <rect fill="${C.ink}" x="608" y="474" width="8" height="54"/>
    <ellipse fill="${C.ink}" cx="612" cy="529" rx="22" ry="5"/>
    <path fill="${C.red}" d="M596,446h22v11c0,7-5,10-11,10s-11-3-11-10z"/>
    <path d="M618,449c7,0 7,9 0,9" fill="none" stroke="${C.red}" stroke-width="3"/>
    <path class="steam" d="M602,440q-4,-7 0,-14M611,440q4,-7 0,-14"/>
  </g>
  <g class="spot" data-spot="macchina" tabindex="0">
    <rect x="126" y="420" width="96" height="62" rx="8" fill="${C.ink}"/>
    <path d="M152,420l8,-12h28l8,12z" fill="${C.ink}"/>
    <circle cx="174" cy="451" r="22" fill="${C.cobalt}"/><circle cx="174" cy="451" r="12" fill="${C.deep}"/><circle cx="169" cy="446" r="4" fill="#FFFFFF" opacity=".8"/>
    <rect x="198" y="428" width="14" height="6" fill="${C.sun}"/>
  </g>
  <g class="sparkles"></g>
</svg>`;
}

/* ---------- Elena's photo of Aosta (room I and the home page) ---------- */
export function aostaPhoto(label = 'Aosta: l’arco, la piazza e le montagne') {
  return `<svg class="photo" viewBox="0 0 800 560" role="img" aria-label="${label}">
  <rect width="800" height="560" fill="${C.cobalt}"/>
  <circle cx="610" cy="150" r="70" fill="${C.sun}"/>
  <path fill="${C.deep}" d="M0,330L120,170L190,240L300,90L400,220L470,160L560,260L660,130L800,300V560H0Z"/>
  <path fill="${C.snow}" d="M300,90L260,145L284,135L302,154L322,132L348,147ZM660,130L620,182L646,172L662,188L680,168L702,180ZM120,170L94,206L110,198L124,212L138,196L150,204Z"/>
  <path fill="#F1F4FF" d="M0,420Q200,370 400,400T800,390V560H0Z"/>
  <g transform="translate(250 250)"><path fill="${C.stone}" d="M0,230V36H300V230H208V132A58,58 0 0 0 92,132V230Z"/><rect fill="${C.snow}" x="-14" y="10" width="328" height="30"/><rect fill="${C.ink}" x="-14" y="40" width="328" height="6"/><path fill="${C.cobalt}" d="M92,230V132A58,58 0 0 1 208,132V230Z" opacity=".5"/></g>
  <path fill="${C.ink}" d="M0,480H800V560H0Z"/>
  <g fill="none" stroke="#FFFFFF" stroke-width="4" opacity=".9"><path d="M40,70V40H70M730,40H760V70M760,490V520H730M70,520H40V490"/></g>
</svg>`;
}

/* ---------- the passport stamp of a city ---------- */
export function stampSVG(L, size = 170) {
  const ring = `${L.name.toUpperCase()} · LA FOTOGRAFIA · ${L.level} · SCENA ${L.roman} · `;
  return `<svg class="stamp" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="Il timbro di ${L.name}">
  <defs><path id="ring-${L.id}" d="M100,100m-74,0a74,74 0 1,1 148,0a74,74 0 1,1 -148,0"/>
  <filter id="worn-${L.id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.1 1.5"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
  <g filter="url(#worn-${L.id})" fill="none" stroke="${C.cobalt}" transform="rotate(-8 100 100)">
    <circle cx="100" cy="100" r="94" stroke-width="5"/><circle cx="100" cy="100" r="60" stroke-width="2.5"/>
    <text font-family="Bricolage, sans-serif" font-size="13" font-weight="700" letter-spacing="2.2" fill="${C.cobalt}" stroke="none"><textPath href="#ring-${L.id}">${ring}</textPath></text>
    <g fill="${C.cobalt}" stroke="none"><path d="M70,122V88h60v34h-18v-17a12,12 0 0 0-24,0v17z"/><rect x="66" y="80" width="68" height="8"/></g>
    <text x="100" y="146" text-anchor="middle" font-family="Bricolage, sans-serif" font-size="17" font-weight="800" letter-spacing="3" fill="${C.cobalt}" stroke="none">FOTO</text>
  </g>
</svg>`;
}
