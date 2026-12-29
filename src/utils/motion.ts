import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Restrained editorial scroll-reveal animations.
 * Keeps content immediately readable if reduced motion is requested
 * or if GSAP fails to initialize.
 */
export function initScrollAnimations(): () => void {
  if (typeof window === 'undefined') return () => {};

  const allTargets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-item]');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    allTargets.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return () => {};
  }

  const triggers: ScrollTrigger[] = [];

  const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  revealElements.forEach((el) => {
    const delay = parseFloat(el.getAttribute('data-delay') || '0');
    const yOffset = parseInt(el.getAttribute('data-y') || '12', 10);

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: yOffset },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        delay,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 93%',
          once: true
        }
      }
    );

    if (tween.scrollTrigger) {
      triggers.push(tween.scrollTrigger);
    }
  });

  const groupContainers = document.querySelectorAll<HTMLElement>('[data-reveal-group]');
  groupContainers.forEach((container) => {
    const items = container.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (!items.length) return;

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 90%',
          once: true
        }
      }
    );

    if (tween.scrollTrigger) {
      triggers.push(tween.scrollTrigger);
    }
  });

  return () => {
    triggers.forEach((t) => t.kill());
  };
}
