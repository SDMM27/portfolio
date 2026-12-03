import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/*
 * Couche « motion » : smooth scroll, loader d'intro, curseur, révélations pilotées
 * par le scroll, mots qui s'allument, bandeau qui suit la vitesse de la molette.
 * Tout est désactivé avec prefers-reduced-motion ; les effets scrubbés sont
 * réservés aux écrans larges (sur mobile, repli sur les apparitions .reveal).
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

type ScrubKind = 'title' | 'text' | 'card';
interface ScrubItem { el: HTMLElement; kind: ScrubKind; dir: number; cur: number }
interface WordGroup { el: HTMLElement; ws: HTMLElement[]; cur: number }

/** Découpe les nœuds texte d'un élément en <span class="w"> (un par mot). */
function splitWords(root: HTMLElement): HTMLElement[] {
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? '').split(/(\s+)/).forEach((w) => {
          if (!w.trim()) { frag.append(w); return; }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = w;
          frag.append(s);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
  };
  walk(root);
  return [...root.querySelectorAll<HTMLElement>('.w')];
}

function initLoader(reduce: boolean): void {
  const root = document.documentElement;
  const loader = document.getElementById('loader');
  const done = () => root.classList.add('is-loaded');
  if (!loader || root.classList.contains('seen') || reduce) { done(); return; }
  try { sessionStorage.setItem('sd-seen', '1'); } catch { /* navigation privée */ }
  const count = loader.querySelector<HTMLElement>('[data-count]');
  const bar = loader.querySelector<HTMLElement>('[data-bar]');
  // Basé sur le temps réel (pas sur le nombre de frames) : ~1,1 s, 1,6 s au plus si la page charge encore
  let loaded = document.readyState === 'complete';
  addEventListener('load', () => (loaded = true), { once: true });
  const start = performance.now();
  const MIN = 1100, MAX = 1600;
  const tick = () => {
    const el = performance.now() - start;
    const end = loaded ? MIN : MAX;
    const shown = easeOut(clamp01(el / end)) * (loaded || el >= MAX ? 1 : 0.92);
    if (count) count.textContent = String(Math.round(shown * 100)).padStart(3, '0');
    if (bar) bar.style.transform = `scaleX(${shown})`;
    if (el < end) requestAnimationFrame(tick);
    else setTimeout(done, 150);
  };
  requestAnimationFrame(tick);
  setTimeout(done, MAX + 400); // même si rAF est gelé (onglet en arrière-plan)
}

function initCursor(labelDefault: string): void {
  const cur = document.createElement('div');
  cur.className = 'cursor';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<span class="cursor-label"></span>';
  document.body.append(cur);
  const label = cur.firstElementChild as HTMLElement;
  const m = { x: innerWidth / 2, y: innerHeight / 2 };
  const p = { ...m };
  let visible = false;
  addEventListener('pointermove', (e) => {
    m.x = e.clientX; m.y = e.clientY;
    if (!visible) { visible = true; p.x = m.x; p.y = m.y; cur.classList.add('on'); }
    const t = e.target as Element | null;
    const big = t?.closest<HTMLElement>('[data-cursor]');
    const link = t?.closest('a, button, [role="button"], input, summary');
    cur.classList.toggle('big', !!big);
    cur.classList.toggle('link', !big && !!link);
    if (big) label.textContent = big.dataset.cursor || labelDefault;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { visible = false; cur.classList.remove('on'); });
  const loop = () => {
    p.x += (m.x - p.x) * 0.2;
    p.y += (m.y - p.y) * 0.2;
    cur.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Boutons « magnétiques » : ils se décalent légèrement vers le pointeur
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * 0.25).toFixed(1)}px ${(dy * 0.35).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });
}

export function initMotion(cursorLabel: string): void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const desk = innerWidth >= 800 && !reduce;

  initLoader(reduce);

  // Titres d'intro : mots qui montent un par un une fois le loader parti
  document.querySelectorAll<HTMLElement>('[data-intro]').forEach((el) => {
    splitWords(el).forEach((w, i) => w.style.setProperty('--d', `${i * 45}ms`));
    el.classList.add('intro-ready');
  });
  document.querySelectorAll('[data-intro-fade]').forEach((el) => el.classList.add('intro-fade'));

  const scrubs: ScrubItem[] = [];
  document.querySelectorAll<HTMLElement>('[data-scrub]').forEach((el) => {
    if (!desk) { el.classList.add('reveal'); return; } // repli : apparition simple
    scrubs.push({ el, kind: (el.dataset.scrub as ScrubKind) || 'text', dir: Number(el.dataset.dir ?? 0), cur: 0 });
  });

  const words: WordGroup[] = [];
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    if (reduce) return;
    words.push({ el, ws: splitWords(el), cur: 0 });
  });

  if (fine && !reduce) initCursor(cursorLabel);
  if (reduce) return;

  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true /* scroll-margin-top des sections gère le header */ });
  // Les zones qui défilent seules (palette de commandes) gardent leur scroll natif
  document.querySelectorAll('dialog').forEach((d) => d.setAttribute('data-lenis-prevent', ''));

  const header = document.querySelector<HTMLElement>('header');
  const progress = document.getElementById('scroll-progress');
  const hero = document.querySelector<HTMLElement>('[data-hero-parallax]');
  const marquees = [...document.querySelectorAll<HTMLElement>('[data-marquee]')].map((el) => ({
    el,
    track: el.firstElementChild as HTMLElement,
    x: 0,
    dir: -1
  }));

  let lastY = scrollY;
  const frame = (time: number) => {
    lenis.raf(time);
    const y = lenis.scroll;
    const vh = innerHeight;
    const vel = lenis.velocity;

    if (progress) progress.style.transform = `scaleX(${clamp01(lenis.progress || 0)})`;

    // Header : se cache en descendant, revient en remontant
    const menuOpen = document.getElementById('mobile-nav')?.hasAttribute('hidden') === false;
    if (header && menuOpen) header.classList.remove('is-hidden');
    else if (header) {
      if (y > 240 && y - lastY > 2) header.classList.add('is-hidden');
      else if (y - lastY < -2 || y < 240) header.classList.remove('is-hidden');
    }
    lastY = y;

    // Hero : la signature recule et s'efface en scrollant
    if (hero && y < vh * 1.2) {
      const p = clamp01(y / (vh * 0.8));
      hero.style.transform = `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0) scale(${(1 - 0.12 * p).toFixed(4)})`;
      hero.style.opacity = (1 - p * 0.9).toFixed(3);
      hero.style.filter = p > 0.02 ? `blur(${(p * 8).toFixed(1)}px)` : '';
    }

    // Bandeau : vitesse et sens suivent la molette
    for (const m of marquees) {
      if (Math.abs(vel) > 0.5) m.dir = vel > 0 ? -1 : 1;
      m.x += m.dir * (0.6 + Math.min(Math.abs(vel) * 0.9, 40));
      const w = m.track.scrollWidth / 2;
      if (w > 0) { if (m.x <= -w) m.x += w; if (m.x > 0) m.x -= w; }
      m.track.style.transform = `translate3d(${m.x.toFixed(1)}px, 0, 0) skewX(${(Math.max(-12, Math.min(12, -vel * 0.4))).toFixed(2)}deg)`;
    }

    // Révélations scrubbées : flou → net, échelle, montée
    for (const it of scrubs) {
      const r = it.el.getBoundingClientRect();
      if (r.top > vh * 1.2 && it.cur < 0.001) continue;
      if (r.bottom < -vh * 0.5 && it.cur > 0.999) continue;
      const from = it.kind === 'card' ? 1.02 : 0.98;
      const to = it.kind === 'card' ? 0.55 : 0.7;
      const raw = clamp01((from * vh - r.top) / ((from - to) * vh));
      it.cur += (raw - it.cur) * 0.14;
      if (Math.abs(raw - it.cur) < 0.002) it.cur = raw;
      const p = easeOut(it.cur), q = 1 - p;
      const st = it.el.style;
      st.opacity = Math.min(1, p * 1.5).toFixed(3);
      if (it.kind === 'title') {
        st.transform = `translate3d(0, ${(50 * q).toFixed(1)}px, 0) scale(${(1.08 - 0.08 * p).toFixed(4)})`;
        st.filter = q > 0.02 ? `blur(${(q * 12).toFixed(1)}px)` : '';
      } else if (it.kind === 'card') {
        st.transform = `translate3d(${(it.dir * 80 * q).toFixed(1)}px, ${(70 * q).toFixed(1)}px, 0) scale(${(0.88 + 0.12 * p).toFixed(4)})`;
        st.filter = q > 0.02 ? `blur(${(q * 8).toFixed(1)}px)` : '';
      } else {
        st.transform = `translate3d(0, ${(34 * q).toFixed(1)}px, 0)`;
      }
    }

    // Mots qui s'allument au fil du scroll
    for (const g of words) {
      const r = g.el.getBoundingClientRect();
      const raw = clamp01((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5));
      g.cur += (raw - g.cur) * 0.16;
      const n = g.ws.length;
      g.ws.forEach((w, i) => {
        const wp = clamp01((g.cur * 1.15 - i / n) / 0.15);
        w.style.opacity = (0.15 + 0.85 * wp).toFixed(3);
      });
    }

    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
