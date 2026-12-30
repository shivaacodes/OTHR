import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Framer-calibrated modern motion using GSAP + ScrollTrigger.
 * Smooth expo-out curves, staggered reveals, rail draws, and subtle scroll parallax.
 * Respects prefers-reduced-motion and cleans up cleanly on Astro View Transitions.
 */
export function initScrollAnimations(): () => void {
  if (typeof window === 'undefined') return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealAll = document.querySelectorAll<HTMLElement>(
    '[data-reveal], [data-reveal-item], [data-reveal-card], [data-reveal-line]'
  );

  if (reduced) {
    revealAll.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return () => {};
  }

  const triggers: ScrollTrigger[] = [];
  const tweens: gsap.core.Tween[] = [];

  // 1. Snappy editorial text & block reveals
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const delay = parseFloat(el.getAttribute('data-delay') || '0');
    const yOffset = parseInt(el.getAttribute('data-y') || '16', 10);

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: yOffset },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        delay,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 93%',
          once: true
        }
      }
    );

    tweens.push(tween);
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  // 2. Smooth scale-up entrance for feature cards/panels
  document.querySelectorAll<HTMLElement>('[data-reveal-card]').forEach((el) => {
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 20, scale: 0.982 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      }
    );

    tweens.push(tween);
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  // 3. Staggered group sweeps
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((container) => {
    const items = container.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (!items.length) return;

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.58,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 90%',
          once: true
        }
      }
    );

    tweens.push(tween);
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  // 4. Horizontal rail draw-in animation
  document.querySelectorAll<HTMLElement>('[data-reveal-line]').forEach((line) => {
    const tween = gsap.fromTo(
      line,
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 0.95,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: line,
          start: 'top 90%',
          once: true
        }
      }
    );

    tweens.push(tween);
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  // 5. Subtle scroll-linked parallax glide (e.g. hero ship)
  document.querySelectorAll<HTMLElement | SVGElement>('[data-parallax]').forEach((el) => {
    const shiftX = parseFloat(el.getAttribute('data-parallax-x') || '0');
    const shiftY = parseFloat(el.getAttribute('data-parallax-y') || '36');

    const tween = gsap.to(el, {
      x: shiftX,
      y: shiftY,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('section') || el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6
      }
    });

    tweens.push(tween);
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  return () => {
    tweens.forEach((tw) => tw.kill());
    triggers.forEach((t) => t.kill());
  };
}
