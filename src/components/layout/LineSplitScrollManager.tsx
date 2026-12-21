'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/**
 * LineSplitScrollManager
 * Global controller that finds all headings and editorial titles across the ENTIRE website
 * and applies the GSAP "Responsive line splits on scroll" animation.
 * Re-runs on page navigation, font load, and window resize.
 */
export function LineSplitScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isDisposed = false;
    const splitInstances: SplitText[] = [];
    const scrollTriggers: ScrollTrigger[] = [];

    const initAll = () => {
      if (isDisposed) return;

      // 1. Clean up any previous animations and splits
      scrollTriggers.forEach((st) => st.kill());
      scrollTriggers.length = 0;
      splitInstances.forEach((s) => {
        try {
          s.revert();
        } catch {
          // ignore
        }
      });
      splitInstances.length = 0;

      // 2. Query all major headings and editorial titles across the current page
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(
          'main h1:not([data-no-split]), main h2:not([data-no-split]), main .ed-title, main .ed-h2, main .ed-display, [data-split-scroll], .split-line-scroll'
        )
      );

      candidates.forEach((target) => {
        // Skip elements that are explicitly marked no-split, hero section, or already handled
        if (
          target.hasAttribute('data-no-split') ||
          target.closest('[data-no-split]') ||
          target.closest('.hero-section') ||
          target.hasAttribute('data-split-handled') ||
          target.closest('[data-split-handled]') ||
          target.querySelector('.split-line-mask') ||
          target.closest('.split-line-mask')
        ) {
          return;
        }

        // Skip empty or hidden elements
        const text = target.textContent?.trim();
        if (!text || text.length === 0) return;

        // Skip interactive inputs or form controls
        if (target.matches('input, textarea, button, select')) return;

        try {
          target.setAttribute('data-split-handled', 'true');

          const split = new SplitText(target, {
            type: 'lines',
            linesClass: 'split-line-child',
          });

          if (!split.lines || split.lines.length === 0) {
            target.removeAttribute('data-split-handled');
            return;
          }

          splitInstances.push(split);

          // Wrap each line in a clean mask container (padding/margin 0 so line spacing stays tight)
          const lineMasks: HTMLElement[] = [];
          split.lines.forEach((line) => {
            const mask = document.createElement('div');
            mask.className = 'split-line-mask';
            mask.style.overflow = 'hidden';
            mask.style.display = 'block';
            mask.style.padding = '0';
            mask.style.margin = '0';
            line.parentNode?.insertBefore(mask, line);
            mask.appendChild(line);
            lineMasks.push(mask);
          });

          const st = ScrollTrigger.create({
            trigger: target,
            start: 'top 98%',
            toggleActions: 'play none none none',
            animation: gsap.from(split.lines, {
              yPercent: 70,
              opacity: 0,
              duration: 0.24,
              stagger: 0.02,
              ease: 'power3.out',
              onComplete: () => {
                lineMasks.forEach((m) => {
                  m.style.overflow = 'visible';
                });
              },
            }),
          });

          scrollTriggers.push(st);
        } catch (err) {
          console.warn('LineSplitScrollManager init error:', err);
          target.removeAttribute('data-split-handled');
        }
      });
    };

    // Initialize immediately on the next frame for instant route rendering
    let rafId = requestAnimationFrame(() => {
      initAll();
    });

    // Refresh trigger positions without re-hiding already-rendered lines when web fonts finish loading
    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(() => {
        if (!isDisposed) {
          ScrollTrigger.refresh();
        }
      });
    }

    // Debounced window resize handler for 100% responsiveness
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isDisposed) {
          ScrollTrigger.refresh();
          initAll();
        }
      }, 200);
    };

    window.addEventListener('resize', onResize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      scrollTriggers.forEach((st) => st.kill());
      splitInstances.forEach((s) => {
        try {
          s.revert();
        } catch {
          // ignore
        }
      });
      // Remove handled markers so future navigations can re-initialize cleanly
      document.querySelectorAll('[data-split-handled]').forEach((el) => {
        el.removeAttribute('data-split-handled');
      });
    };
  }, [pathname]);

  return null;
}
