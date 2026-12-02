'use client';

import { useEffect } from 'react';

/**
 * Memantau [data-reveal] dan [data-reveal-stagger], lalu menambah kelas is-visible saat masuk layar.
 * Satu IntersectionObserver untuk seluruh halaman; elemen berhenti dipantau setelah tampil.
 * Kondisi tersembunyi dan transisinya ada di globals.css.
 */
export function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (el: Element) => el.classList.add('is-visible');

    const io =
      'IntersectionObserver' in window && !reduce
        ? new IntersectionObserver(
            (entries) => {
              for (const e of entries) {
                if (!e.isIntersecting) continue;
                show(e.target);
                io?.unobserve(e.target);
              }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
          )
        : null;

    const scan = () =>
      document
        .querySelectorAll('[data-reveal]:not([data-rv]), [data-reveal-stagger]:not([data-rv])')
        .forEach((el) => {
          el.setAttribute('data-rv', '');
          if (io) io.observe(el);
          else show(el);
        });

    scan();
    // Pindah halaman di sisi klien menambah elemen baru ke DOM; pantau juga yang itu.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io?.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
