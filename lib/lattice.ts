'use client';

import { gsap } from './gsap';

export type LatticeOptions = {
  T?: number;      // spacing between stars, px
  S?: number;      // star scale (1 = 124px across)
  color?: string;  // star colour
  base?: number;   // resting star opacity
  peak?: number;   // glowing star opacity
  offsetY?: number;
};

// The PES compass star, from the logo's own geometry: an eight-point outline
// at partial opacity, with the darker half of each point drawn on top.
const STAR =
  '<polygon points="0,-62 6.1,-14.8 34,-34 14.8,-6.1 62,0 14.8,6.1 34,34 6.1,14.8 0,62 -6.1,14.8 -34,34 -14.8,6.1 -62,0 -14.8,-6.1 -34,-34 -6.1,-14.8" fill-opacity=".35"/>' +
  [[0, -62, 6.1, -14.8], [34, -34, 14.8, -6.1], [62, 0, 14.8, 6.1], [34, 34, 6.1, 14.8], [0, 62, -6.1, 14.8], [-34, 34, -14.8, 6.1], [-62, 0, -14.8, -6.1], [-34, -34, -6.1, -14.8]]
    .map(([a, b, c, d]) => `<polygon points="0,0 ${a},${b} ${c},${d}"/>`).join('');

/**
 * A connected lattice of PES stars drawn into `host`'s <svg>. While running, a
 * random star glows and a random connection draws in and back out, every half
 * second or so. Call build() after layout, start()/stop() as the host enters
 * and leaves the screen, destroy() on unmount.
 */
export function makeLattice(host: HTMLElement, { T = 176, S = .5, color = '#002D74', base = .13, peak = .42, offsetY = 40 }: LatticeOptions = {}) {
  const svg = host.querySelector('svg') as SVGSVGElement;
  const NS = 'http://www.w3.org/2000/svg';
  const R = 62 * S, D = 34 * S;
  let stars: SVGGElement[] = [];
  let links: number[][] = [];
  let loop: gsap.core.Tween | null = null;

  function build() {
    const W = host.clientWidth, H = host.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cols = Math.ceil(W / T) + 1, rows = Math.ceil(H / T) + 1;
    const ox = (W - (cols - 1) * T) / 2, oy = -T / 2 + offsetY;
    let nodes = '', glyphs = '';
    links = [];
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
      const x = ox + c * T, y = oy + r * T;
      glyphs += `<g class="st" style="opacity:${base}" transform="translate(${x} ${y}) scale(${S})" fill="${color}">${STAR}</g>`;
      if (c < cols) links.push([x + R, y, x + T - R, y]);
      if (r < rows) links.push([x, y + R, x, y + T - R]);
      const nx = x + T / 2, ny = y + T / 2;
      nodes += `<circle class="nd" cx="${nx}" cy="${ny}" r="2.4"/>`;
      links.push([x + D, y + D, nx, ny], [nx, ny, x + T - D, y + T - D], [x + T - D, y + D, nx, ny], [nx, ny, x + D, y + T - D]);
    }
    const lines = links.map(([a, b, c, d]) => `<line class="ln" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('');
    svg.innerHTML = `<g>${lines}</g><g>${nodes}</g><g>${glyphs}</g><g class="live"></g>`;
    stars = Array.from(svg.querySelectorAll<SVGGElement>('.st'));
  }

  function pulse() {
    if (!stars.length) return;
    const st = stars[(Math.random() * stars.length) | 0];
    gsap.fromTo(st, { opacity: base }, { opacity: peak, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 1 });
    const [a, b, c, d] = links[(Math.random() * links.length) | 0];
    const flip = Math.random() < .5;
    const ln = document.createElementNS(NS, 'line');
    ln.setAttribute('class', 'ln-live');
    ln.setAttribute('x1', String(flip ? c : a)); ln.setAttribute('y1', String(flip ? d : b));
    ln.setAttribute('x2', String(flip ? a : c)); ln.setAttribute('y2', String(flip ? b : d));
    svg.querySelector('.live')?.appendChild(ln);
    gsap.timeline({ onComplete: () => ln.remove() })
      .fromTo(ln, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 1.1, ease: 'power2.inOut' })
      .to(ln, { drawSVG: '100% 100%', duration: 1.1, ease: 'power2.inOut' }, '+=.5');
  }

  let rt: ReturnType<typeof setTimeout>;
  const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, 150); });
  ro.observe(host);

  const stop = () => { if (loop) { loop.kill(); loop = null; } };
  return {
    build,
    start() {
      if (loop) return;
      const tick = () => { pulse(); if (Math.random() < .5) pulse(); loop = gsap.delayedCall(.35 + Math.random() * .4, tick); };
      tick();
    },
    stop,
    destroy() { stop(); ro.disconnect(); clearTimeout(rt); },
  };
}
