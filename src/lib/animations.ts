"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export type AnimationDirection = "up" | "down" | "left" | "right" | "none";
export type AnimationEase =
  | "power1.out"
  | "power2.out"
  | "power3.out"
  | "power4.out"
  | "back.out(1.7)"
  | "elastic.out(1, 0.3)"
  | "none";

export interface FadeInOptions {
  direction?: AnimationDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  ease?: AnimationEase;
  stagger?: number;
  scrollTrigger?: boolean;
  start?: string;
  toggleActions?: string;
}

export interface StaggerOptions {
  from?: "start" | "end" | "center" | "edges" | "random";
  amount?: number;
  each?: number;
  grid?: "auto" | [number, number];
}

export function useFadeIn<T extends HTMLElement>(
  options: FadeInOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    direction = "up",
    duration = 0.6,
    delay = 0,
    distance = 48,
    ease = "power2.out",
    stagger = 0,
  } = options;

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration,
      delay,
      ease,
    };

    if (direction === "up") fromVars.y = distance;
    else if (direction === "down") fromVars.y = -distance;
    else if (direction === "left") fromVars.x = distance;
    else if (direction === "right") fromVars.x = -distance;

    if (stagger > 0) {
      fromVars.stagger = stagger;
    }

    if (options.scrollTrigger) {
      fromVars.scrollTrigger = {
        trigger: el,
        start: options.start ?? "top 85%",
        toggleActions: options.toggleActions ?? "play none none reverse",
      };
    }

    gsap.fromTo(el, fromVars, { opacity: 1, x: 0, y: 0 });
  }, [direction, duration, delay, distance, ease, stagger, options.scrollTrigger]);

  return ref;
}

export function useParallax<T extends HTMLElement>(speed: number = 0.5) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      y: () => (1 - speed) * -100,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [speed]);

  return ref;
}

export function useTextReveal<T extends HTMLElement>(
  delay: number = 0,
  duration: number = 0.8
) {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;

    const chars = el.querySelectorAll(".char");
    if (chars.length > 0) {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 20, rotateX: -90 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration,
          ease: "back.out(1.7)",
          stagger: { each: 0.03, from: "start" },
          delay,
        }
      );
    }
  }, [delay, duration]);

  return ref;
}

export function staggerFrom(
  targets: string,
  options: StaggerOptions = {}
) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: { each: 0.05, ...options },
    }
  );
}
