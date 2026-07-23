'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Fades+translates any [data-reveal] element into view once, the first time
// it crosses into the viewport. Re-scans on route/tab changes since new
// sections mount without a full page reload.
export function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );

    const scan = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    scan();
    const mutationObserver = new MutationObserver(scan);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
