"use client";
import { useEffect } from "react";

/** Drawings outside the screen stop moving, which keeps phones cool and scrolling smooth. */
export function RestOffscreen() {
  useEffect(() => {
    const io = new IntersectionObserver((seen) => {
      for (const e of seen) e.target.toggleAttribute("data-rest", !e.isIntersecting);
    });
    document.querySelectorAll(".rangoli, .rail, .art").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** The label is picked in CSS from <html data-motion>, which the first-paint script restores. */
export function MotionToggle() {
  return (
    <button type="button" className="motion" onClick={() => {
      const root = document.documentElement;
      const off = root.dataset.motion !== "off";
      root.dataset.motion = off ? "off" : "on";
      try { localStorage.setItem("motion", root.dataset.motion); } catch {}
    }}>
      <span className="m-on">Animation rokiye</span>
      <span className="m-off">Animation chalaiye</span>
    </button>
  );
}
