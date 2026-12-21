import { Children, isValidElement, useEffect, type ReactElement, type ReactNode } from 'react';

/**
 * Pengganti ringan react-helmet-async. Tag <head> awal dirender Astro saat build
 * (src/layouts/Base.astro). Komponen ini hanya menyinkronkan title/meta/canonical
 * saat pengguna berpindah rute di sisi klien. Tidak merender apa pun.
 */
const upsert = (selector: string, create: () => HTMLElement, apply: (el: HTMLElement) => void) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  apply(el);
};

const sync = (nodes: ReactNode) => {
  Children.forEach(nodes, (node) => {
    if (!isValidElement(node)) return;
    const el = node as ReactElement<Record<string, unknown>>;
    const p = el.props;
    if (el.type === 'title') {
      document.title = String(Children.toArray(p.children as ReactNode).join(''));
    } else if (el.type === 'meta' && typeof p.content === 'string') {
      const attr = p.name ? 'name' : p.property ? 'property' : null;
      if (!attr) return;
      const key = String(p[attr]);
      upsert(
        `meta[${attr}="${key}"]`,
        () => { const m = document.createElement('meta'); m.setAttribute(attr, key); return m; },
        (m) => m.setAttribute('content', p.content as string),
      );
    } else if (el.type === 'link' && p.rel === 'canonical' && typeof p.href === 'string') {
      upsert(
        'link[rel="canonical"]',
        () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; },
        (l) => l.setAttribute('href', p.href as string),
      );
    }
  });
};

export const Helmet = ({ children }: { children?: ReactNode }) => {
  useEffect(() => {
    sync(children);
  });
  return null;
};
