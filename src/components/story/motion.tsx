'use client';

import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;
const aosEase = [0.16, 1, 0.3, 1] as const;

export type SlideDirection = 'left' | 'right' | 'up';

/**
 * Directional scroll reveal modeled on AOS fade-right / fade-left / fade-up:
 * - left: enters from -100px left (content)
 * - right: enters from +100px right (images)
 * - up: enters from +90px bottom (cards)
 */
export function SlideIn({
  children,
  direction = 'left',
  duration,
  delay = 0,
  distance = 28,
  immediate = false,
  once = true,
  className,
}: {
  children: ReactNode;
  direction?: SlideDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  immediate?: boolean;
  once?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const resolvedDuration = Math.min(duration ?? (direction === 'right' ? 0.26 : 0.22), 0.26);
  const resolvedDelay = Math.min(delay, 0.03);
  const resolvedDistance = Math.min(distance, 28);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -resolvedDistance, y: 0 }
      : direction === 'right'
        ? { opacity: 0, x: resolvedDistance, y: 0 }
        : { opacity: 0, x: 0, y: resolvedDistance };

  const visibleState = { opacity: 1, x: 0, y: 0 };

  if (immediate) {
    return (
      <motion.div
        initial={initialOffset}
        animate={visibleState}
        transition={{ duration: resolvedDuration, delay: resolvedDelay, ease: aosEase }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialOffset}
      whileInView={visibleState}
      viewport={{ once, amount: 'some', margin: '100px 0px 40px 0px' }}
      transition={{ duration: resolvedDuration, delay: resolvedDelay, ease: aosEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Fade + rise on scroll. */
export function Reveal({
  children,
  delay = 0,
  y = 10,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
}) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '80px 0px 20px 0px' }}
      transition={{ duration: 0.22, delay: Math.min(delay, 0.03), ease }}
      className={className}
    >
      {children}
    </M>
  );
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.02 } },
};
export const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease } },
};

/** Grid/list whose direct <Item> children rise in one after another. */
export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}

/** Photograph in a rounded frame that tilts in 3D towards the cursor and drifts on scroll. */
export function TiltImage({
  src,
  alt,
  className = '',
  sizes = '(max-width:1024px) 100vw, 46vw',
  position = 'object-top',
  priority,
  still = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  position?: string;
  priority?: boolean;
  /** Show the whole photo: no zoom-in bleed and no scroll drift, so nothing is cropped. */
  still?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 18 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={`image-frame will-change-transform ${className}`}
    >
      <motion.div style={still ? undefined : { y: drift }} className={`absolute ${still ? 'inset-0' : 'inset-[-8%]'}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
      </motion.div>
    </motion.div>
  );
}

/** Thin progress bar that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: '0 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-[var(--saffron)]"
    />
  );
}

/** Background image with a slow parallax drift (used on dark banner sections). */
export function ParallaxBg({ src, overlay = 'linear-gradient(90deg,rgba(13,28,40,.9),rgba(13,28,40,.5))', position = 'object-center' }: { src: string; overlay?: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[12%]">
        <Image src={src} alt="" fill sizes="100vw" className={`object-cover ${position}`} />
      </motion.div>
      <div className="absolute inset-0" style={{ background: overlay }} />
    </div>
  );
}
