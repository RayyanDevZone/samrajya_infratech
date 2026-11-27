"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function HeroIntro() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-item", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="flex flex-col items-center gap-4 text-center">
      <h1 className="hero-item text-5xl font-bold tracking-tight">Samrajya Infratech</h1>
      <p className="hero-item text-lg text-zinc-600 dark:text-zinc-400">
        Next.js + Tailwind CSS + GSAP is set up.
      </p>
    </div>
  );
}
