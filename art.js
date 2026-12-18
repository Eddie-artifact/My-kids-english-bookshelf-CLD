/* 共用繪圖庫：所有書的插圖都由這些函式產生（扁平 SVG，原創造型）。
   新角色：在這裡加一個函式，並加到最下面的 return。 */
window.ART = (function () {
const T='#f28c1b',K='#1d1d1d',F='#d9531e',W='#fff6e8';
const tiger=(x,y,s=1,f=1,scared=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<path d="M-52 -5 q-34 -6 -40 -40" stroke="${T}" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M-86 -38 l8 -6" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
${[-36,-16,16,36].map(l=>`<rect x="${l-7}" y="8" width="14" height="38" rx="6" fill="${T}"/>`).join('')}
<ellipse cx="0" cy="0" rx="56" ry="30" fill="${T}"/>
<ellipse cx="6" cy="14" rx="36" ry="12" fill="${W}"/>
<path d="M-34 -27 l7 20 M-14 -30 l5 22 M6 -30 l3 20 M-46 -16 l9 14 M26 -26 l2 16" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
<circle cx="40" cy="-48" r="10" fill="${T}"/><circle cx="74" cy="-48" r="10" fill="${T}"/>
<circle cx="40" cy="-48" r="4" fill="${K}"/><circle cx="74" cy="-48" r="4" fill="${K}"/>
<circle cx="57" cy="-24" r="30" fill="${T}"/>
<path d="M46 -50 l3 9 M57 -53 v10 M68 -50 l-3 9" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="63" cy="-12" rx="17" ry="12" fill="${W}"/>
${scared?`<circle cx="49" cy="-28" r="6" fill="#fff"/><circle cx="68" cy="-28" r="6" fill="#fff"/><circle cx="49" cy="-28" r="3" fill="${K}"/><circle cx="68" cy="-28" r="3" fill="${K}"/><path d="M88 -40 q6 10 0 14 q-6 -4 0 -14z" fill="#7cc7ff"/>`:`<circle cx="49" cy="-28" r="4" fill="${K}"/><circle cx="68" cy="-28" r="4" fill="${K}"/>`}
<path d="M58 -17 l7 0 l-3.5 5z" fill="${K}"/>
<path d="M54 -6 q8 6 16 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</g>`;
const fox=(x,y,s=1,f=1,happy=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<g transform="rotate(-28 -30 -4)"><ellipse cx="-48" cy="-4" rx="28" ry="12" fill="${F}"/><ellipse cx="-70" cy="-4" rx="9" ry="8" fill="#fff"/></g>
${[-16,14].map(l=>`<rect x="${l-4}" y="6" width="8" height="30" rx="4" fill="#7a2e10"/>`).join('')}
<ellipse cx="0" cy="0" rx="30" ry="17" fill="${F}"/>
<ellipse cx="16" cy="6" rx="14" ry="9" fill="#fff"/>
<path d="M18 -40 l6 -22 l10 18z M38 -40 l12 -20 l2 22z" fill="${F}"/>
<path d="M22 -44 l3 -11 l5 9z M41 -43 l7 -10 l1 11z" fill="#4a1c0a"/>
<circle cx="32" cy="-24" r="17" fill="${F}"/>
<path d="M36 -30 L66 -18 L36 -10z" fill="${F}"/>
<path d="M30 -16 L64 -17 L38 -8z" fill="#fff"/>
<circle cx="66" cy="-18" r="3.5" fill="${K}"/>
${happy?`<path d="M30 -28 q4 -5 8 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:`<circle cx="35" cy="-27" r="3" fill="${K}"/>`}
</g>`;
const rabbit=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cx="0" cy="0" rx="18" ry="13" fill="#e9e4da"/><circle cx="16" cy="-12" r="10" fill="#e9e4da"/><ellipse cx="13" cy="-34" rx="4" ry="14" fill="#e9e4da"/><ellipse cx="21" cy="-33" rx="4" ry="13" fill="#e9e4da"/><circle cx="20" cy="-14" r="2" fill="${K}"/><circle cx="-18" cy="-2" r="5" fill="#fff"/></g>`;
const deer=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${[-16,14].map(l=>`<rect x="${l-3}" y="6" width="6" height="30" fill="#8a5a2b"/>`).join('')}<ellipse cx="0" cy="0" rx="26" ry="13" fill="#b07a40"/><path d="M18 -4 l10 -24" stroke="#b07a40" stroke-width="10" stroke-linecap="round"/><ellipse cx="34" cy="-30" rx="12" ry="8" fill="#b07a40"/><path d="M28 -36 l-4 -16 m4 8 l-8 -4 M34 -37 l4 -15 m-2 7 l7 -4" stroke="#5a3a18" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="-32" r="2" fill="${K}"/></g>`;
const monkey=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-14 6 q-24 4 -18 -20 q4 -10 10 -4" stroke="#6b4423" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="15" ry="18" fill="#6b4423"/><circle cx="2" cy="-26" r="13" fill="#6b4423"/><ellipse cx="5" cy="-23" rx="9" ry="7" fill="#e2c29a"/><circle cx="1" cy="-26" r="2" fill="${K}"/><circle cx="9" cy="-26" r="2" fill="${K}"/><path d="M12 -6 l16 -18" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/></g>`;
const tree=(x,h=1)=>`<g transform="translate(${x} 200)"><rect x="-9" y="${-70*h}" width="18" height="${70*h}" fill="#6e4a2b"/><circle cx="0" cy="${-90*h}" r="${34*h}" fill="#2f7a4a"/><circle cx="-22" cy="${-70*h}" r="${22*h}" fill="#276a3f"/><circle cx="22" cy="${-72*h}" r="${24*h}" fill="#3a8a55"/></g>`;
const bubble=(x,y,t)=>{const w=t.length*10+28;return `<g transform="translate(${x} ${y})"><path d="M0 0 h${w} a12 12 0 0 1 12 12 v14 a12 12 0 0 1 -12 12 h-${w-26} l-12 12 l2 -12 h-4 a12 12 0 0 1 -12 -12 v-14 a12 12 0 0 1 12 -12z" fill="#fff" stroke="${K}" stroke-width="2"/><text x="${w/2}" y="25" text-anchor="middle" font-family="Andika,sans-serif" font-size="18" font-weight="700" fill="${K}">${t}</text></g>`};
const speed=(x,y,f=1)=>`<path d="M${x} ${y} h${24*f} M${x+6*f} ${y+12} h${30*f} M${x} ${y+24} h${22*f}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const scene=(...g)=>`<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><rect width="400" height="260" fill="#f6e3a8"/><circle cx="345" cy="45" r="24" fill="#ffd25a"/><path d="M0 150 q100 -30 200 0 t200 0 v110 h-400z" fill="#9fcf8a"/><rect y="200" width="400" height="60" fill="#5d9d58"/>${g.join('')}</svg>`;


return { scene, tree, tiger, fox, rabbit, deer, monkey, bubble, speed };
})();
