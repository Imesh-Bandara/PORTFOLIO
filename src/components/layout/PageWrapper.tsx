import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PageWrapperProps {
  children: React.ReactNode;
  isHome?: boolean;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children, isHome = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (isHome) {
        gsap.from('.hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-portrait', {
          scale: 0.97,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
        });
      }

      gsap.utils.toArray<HTMLElement>('.gsap-reveal-text').forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal-card').forEach((card) => {
        gsap.from(card, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isHome]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={isHome ? '' : 'pt-20 sm:pt-24'}
    >
      {children}
    </motion.div>
  );
};
