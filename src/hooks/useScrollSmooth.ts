"use client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

export default function useScrollSmooth() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.innerWidth < 992;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    gsap.config({ nullTargetWarn: false });

    // Always kill any previous ScrollSmoother instance before resetting scroll
    const existing = ScrollSmoother.get();
    if (existing) {
      existing.kill();
    }

    const smoothWrapper = document.getElementById("smooth-wrapper");
    const smoothContent = document.getElementById("smooth-content");
    if (smoothContent) {
      smoothContent.style.transform = "none";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    if (isMobile || prefersReduced || !smoothWrapper || !smoothContent) {
      ScrollTrigger.refresh();
      return;
    }

    let smoother: ScrollSmoother | null = null;
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      smoother = ScrollSmoother.create({
        wrapper: smoothWrapper,
        content: smoothContent,
        smooth: 1.1,
        effects: true,
        smoothTouch: 0.1,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });
      smoother.scrollTop(0);
      ScrollTrigger.refresh();
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
      if (smoother) {
        smoother.kill();
      }
      const leftover = ScrollSmoother.get();
      if (leftover) {
        leftover.kill();
      }
    };
  }, [pathname]);
}
