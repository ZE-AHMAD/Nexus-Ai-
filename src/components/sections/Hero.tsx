"use client";

import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const statCards = [
  { label: "Active Agents", value: "12.4k" },
  { label: "Tasks / month", value: "2.8M" },
  { label: "Avg. Response", value: "0.4s" },
];

const flowSteps = [
  { name: "Input", status: "idle", color: "bg-neutral-300 dark:bg-neutral-600" },
  { name: "Process", status: "active", color: "bg-primary-500" },
  { name: "Analyze", status: "active", color: "bg-primary-500" },
  { name: "Output", status: "done", color: "bg-success" },
];

const activities = [
  { agent: "Code Agent", action: "Merged PR #1423", time: "just now" },
  { agent: "Data Agent", action: "Analytics report ready", time: "2m ago" },
  { agent: "Deploy Agent", action: "Staging v3.1 deployed", time: "8m ago" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const split = new SplitType(headlineRef.current!, {
      types: "lines,chars",
    });

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(badgeRef.current, { opacity: 0, y: 24, duration: 0.5 })
      .from(
        split.chars,
        {
          opacity: 0,
          y: 32,
          rotateX: -75,
          stagger: { each: 0.015, from: "start" },
          duration: 0.5,
          ease: "back.out(1.4)",
        },
        "-=0.2"
      )
      .from(descRef.current, { opacity: 0, y: 16, duration: 0.5 }, "-=0.15")
      .from(
        buttonsRef.current?.children
          ? Array.from(buttonsRef.current.children)
          : [],
        { opacity: 0, y: 16, stagger: 0.08, duration: 0.4 },
        "-=0.25"
      )
      .from(
        dashboardRef.current,
        { opacity: 0, y: 32, scale: 0.96, duration: 0.7, ease: "power2.out" },
        "-=0.3"
      );

    if (card1Ref.current) {
      tl.from(
        card1Ref.current,
        { opacity: 0, x: -24, y: -16, duration: 0.5 },
        "-=0.4"
      );
    }
    if (card2Ref.current) {
      tl.from(
        card2Ref.current,
        { opacity: 0, x: 24, y: 16, duration: 0.5 },
        "-=0.3"
      );
    }
    if (card3Ref.current) {
      tl.from(
        card3Ref.current,
        { opacity: 0, x: 20, duration: 0.5 },
        "-=0.3"
      );
    }

    if (statsRef.current) {
      gsap.from(statsRef.current.children, {
        opacity: 0,
        y: 12,
        stagger: 0.05,
        duration: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }

    if (flowRef.current) {
      gsap.from(flowRef.current.children, {
        opacity: 0,
        scale: 0.9,
        stagger: 0.06,
        duration: 0.4,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: flowRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }

    [card1Ref, card2Ref, card3Ref].forEach((ref) => {
      if (ref.current) {
        gsap.to(ref.current, {
          y: -6,
          duration: 2.5 + Math.random(),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: Math.random(),
        });
      }
    });

    return () => split.revert();
  }, []);

  const onButtonMouse = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.25,
        y: y * 0.25,
        duration: 0.4,
        ease: "power2.out",
      });
    },
    []
  );

  const onButtonLeave = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      gsap.to(e.currentTarget, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    },
    []
  );

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      if (orbRef.current) {
        gsap.to(orbRef.current, {
          x,
          y,
          duration: 1.2,
          ease: "power2.out",
        });
      }
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          x: x * 0.4,
          y: y * 0.4,
          duration: 1.2,
          ease: "power2.out",
        });
      }
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-50 via-white to-primary-50/20 dark:from-neutral-950 dark:via-neutral-950 dark:to-primary-950/10" />

      <div ref={gridRef} className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:72px_72px] dark:bg-[linear-gradient(rgba(129,140,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.03)_1px,transparent_1px)]" />

      <div ref={orbRef} className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary-500/8 via-primary-500/5 to-transparent blur-[160px] dark:from-primary-500/10 dark:via-primary-500/5" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center px-4 pt-36 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex-1 text-center lg:text-left">
          <div ref={badgeRef} className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/50 bg-white/60 px-4 py-1.5 text-xs font-medium text-neutral-500 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] backdrop-blur-sm dark:border-neutral-800/40 dark:bg-neutral-900/50 dark:text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Now in public beta
          </div>

          <h1 ref={headlineRef} className="text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.03em] text-neutral-900 dark:text-white">
            <span className="block">Intelligence</span>
            <span className="block mt-1">
              that{" "}
              <span className="gradient-text bg-gradient-to-r from-primary-500 via-primary-400 to-accent-400">
                amplifies
              </span>
            </span>
            <span className="block mt-1">your potential</span>
          </h1>

          <p ref={descRef} className="mt-6 max-w-md text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400 sm:text-base">
            NEXUS brings together language models, autonomous agents, and
            integrations into a single workspace. Ship smarter, move faster.
          </p>

          <div ref={buttonsRef} className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-[0_4px_14px_0_rgba(99,102,241,0.3)]"
              onMouseMove={onButtonMouse}
              onMouseLeave={onButtonLeave}
            >
              Start Building — Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onMouseMove={onButtonMouse}
              onMouseLeave={onButtonLeave}
            >
              <Play className="mr-2 h-4 w-4" />
              Watch Demo
            </Button>
          </div>
        </div>

        <div className="relative mt-16 w-full max-w-lg flex-1 lg:mt-0 lg:ml-12">
          <div ref={dashboardRef} className="relative overflow-hidden rounded-2xl border border-neutral-200/40 bg-white shadow-[0_8px_30px_-4px_rgba(0,0,0,0.04),0_2px_8px_-2px_rgba(0,0,0,0.02)] dark:border-neutral-800/40 dark:bg-neutral-900">
            <div className="flex items-center gap-1.5 border-b border-neutral-100 px-5 py-3.5 dark:border-neutral-800">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
              <span className="ml-3 text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
                nexus-ai-platform
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-neutral-200/60 bg-neutral-50 px-2.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:border-neutral-700/60 dark:bg-neutral-800 dark:text-neutral-400">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                live
              </span>
            </div>

            <div className="p-5">
              <div ref={statsRef} className="grid grid-cols-3 gap-2.5">
                {statCards.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3 dark:border-neutral-800 dark:bg-neutral-800/30"
                  >
                    <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-neutral-100 bg-neutral-50/30 p-4 dark:border-neutral-800 dark:bg-neutral-800/20">
                <div ref={flowRef} className="flex items-center justify-between">
                  {flowSteps.map((step, i) => (
                    <div key={step.name} className="flex items-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-semibold ${
                            step.status === "active"
                              ? "bg-primary-500 text-white shadow-[0_2px_8px_0_rgba(99,102,241,0.25)]"
                              : step.status === "done"
                                ? "bg-success/10 text-success"
                                : "bg-neutral-200 text-neutral-400 dark:bg-neutral-700 dark:text-neutral-500"
                          }`}
                        >
                          {step.name === "Input" && "I"}
                          {step.name === "Process" && "P"}
                          {step.name === "Analyze" && "A"}
                          {step.name === "Output" && "O"}
                        </span>
                        <span className="text-[9px] font-medium text-neutral-400 dark:text-neutral-500">
                          {step.name}
                        </span>
                      </div>
                      {i < flowSteps.length - 1 && (
                        <div className="mx-2 mb-5 h-px w-8 bg-neutral-200 dark:bg-neutral-700 sm:w-12" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                  Activity
                </p>
                {activities.map((a) => (
                  <div
                    key={a.action}
                    className="flex items-center justify-between rounded-lg border border-neutral-100 bg-white px-3.5 py-2.5 dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">
                      {a.action}
                    </span>
                    <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                      {a.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div ref={card1Ref} className="absolute -left-6 -top-4 hidden rounded-xl border border-neutral-200/40 bg-white px-4 py-3 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06)] dark:border-neutral-800/40 dark:bg-neutral-900 xl:block">
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Model Accuracy
            </p>
            <p className="mt-1 text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              98.7<span className="text-xs text-neutral-400">%</span>
            </p>
            <div className="mt-2 h-1 w-20 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
              <div
                className="h-full rounded-full"
                style={{
                  width: "98.7%",
                  background: "linear-gradient(90deg, #6366f1, #06b6d4)",
                }}
              />
            </div>
          </div>

          <div ref={card2Ref} className="absolute -right-4 -bottom-3 hidden items-center gap-3 rounded-xl border border-neutral-200/40 bg-white px-4 py-3 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06)] dark:border-neutral-800/40 dark:bg-neutral-900 xl:flex">
            <div className="flex -space-x-1.5">
              {["SC", "MR", "EN"].map((init, i) => (
                <span
                  key={init}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white bg-neutral-100 text-[8px] font-semibold text-neutral-500 dark:border-neutral-900 dark:bg-neutral-800 dark:text-neutral-400"
                  style={{ zIndex: 3 - i }}
                >
                  {init}
                </span>
              ))}
            </div>
            <div className="border-l border-neutral-100 pl-3 dark:border-neutral-800">
              <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                Team
              </p>
              <p className="text-xs font-medium text-neutral-900 dark:text-white">
                3 active
              </p>
            </div>
          </div>

          <div ref={card3Ref} className="absolute -right-5 bottom-1/3 hidden rounded-xl border border-neutral-200/40 bg-white px-4 py-3 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06)] dark:border-neutral-800/40 dark:bg-neutral-900 xl:block">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                  Processing
                </p>
                <p className="text-xs font-medium text-neutral-900 dark:text-white">
                  Real-time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
