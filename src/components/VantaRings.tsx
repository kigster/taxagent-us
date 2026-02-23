"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    VANTA: {
      RINGS: (opts: Record<string, unknown>) => { destroy: () => void };
    };
    THREE: unknown;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

export default function VantaRings({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<{ destroy: () => void } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js");
      await loadScript("https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.rings.min.js");
      if (!cancelled) setReady(true);
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!ready || !ref.current || vantaRef.current) return;
    try {
      vantaRef.current = window.VANTA.RINGS({
        el: ref.current,
        THREE: window.THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1.0,
        scaleMobile: 1.0,
        backgroundColor: 0x111111,
        color: 0x5bba47,
        backgroundAlpha: 1.0,
        speed: 0.8,
      });
    } catch {
      // WebGL not available — silent fallback
    }
    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, [ready]);

  // Set canvas opacity after Vanta renders
  useEffect(() => {
    if (!ready || !ref.current) return;
    const canvas = ref.current.querySelector("canvas");
    if (canvas) canvas.style.opacity = "0.3";
  }, [ready]);

  return (
    <div ref={ref} className={`relative bg-brand-black ${className}`}>
      {children}
    </div>
  );
}
