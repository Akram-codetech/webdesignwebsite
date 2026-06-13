import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const fadeInUp = (element: string | Element, delay: number = 0) => ({
  y: 80,
  opacity: 0,
  duration: 1.2,
  delay,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: element,
    start: 'top 85%',
    end: 'top 20%',
    toggleActions: 'play none none reverse',
  },
});

export const staggerFadeIn = (
  container: string | Element,
  children: string,
  stagger: number = 0.1
) => {
  return gsap.from(`${container} ${children}`, {
    y: 60,
    opacity: 0,
    duration: 1,
    stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: container,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  });
};

export const scaleIn = (element: string | Element, delay: number = 0) => ({
  scale: 0.8,
  opacity: 0,
  duration: 1,
  delay,
  ease: 'back.out(1.7)',
  scrollTrigger: {
    trigger: element,
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});

export const slideInLeft = (element: string | Element, delay: number = 0) => ({
  x: -100,
  opacity: 0,
  duration: 1.2,
  delay,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: element,
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});

export const slideInRight = (element: string | Element, delay: number = 0) => ({
  x: 100,
  opacity: 0,
  duration: 1.2,
  delay,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: element,
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});

export const letterReveal = (element: string | Element) => {
  return gsap.from(`${element} .char`, {
    y: 100,
    opacity: 0,
    rotateX: -90,
    stagger: 0.02,
    duration: 0.8,
    ease: 'back.out(1.7)',
  });
};

export const counterAnimation = (
  element: HTMLElement,
  endValue: number,
  duration: number = 2,
  suffix: string = ''
) => {
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.round(obj.value) + suffix;
    },
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
};
