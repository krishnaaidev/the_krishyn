"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Sliders, RefreshCw } from "lucide-react";
import { PLAYGROUND_EXPERIMENTS } from "@/config/site";
import { cn } from "@/lib/utils/cn";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const pointer = { x: width / 2, y: height / 2, active: false };

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
    }));

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 110 && dist > 1) {
              p.x += (dx / dist) * 1.4;
              p.y += (dy / dist) * 1.4;
            }
          }
        }

        ctx.fillStyle = "#C5F467";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(197, 244, 103, ${1 - d / 120})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      if (!prefersReduced) raf = requestAnimationFrame(render);
    };
    render();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-72 w-full rounded-2xl border border-white/10 bg-[#0B0B0D]"
    />
  );
}

export function PlaygroundClient() {
  const [tracking, setTracking] = useState(0);
  const [italicMix, setItalicMix] = useState(false);
  const [sampleText, setSampleText] = useState("BEYOND CODE.");
  const [activeBg, setActiveBg] = useState<"#0B0B0D" | "#F5F3EF" | "#C5F467">(
    "#0B0B0D"
  );

  return (
    <div className="space-y-12">
      {/* Interactive Lab Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Experiment 1: Constellation Vector Field */}
        <div className="rounded-3xl border border-white/10 bg-[#171719] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
              Creative Coding
            </span>
            <Sparkles className="h-4 w-4 text-[#C5F467]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#F5F3EF]">
            Constellation Vector Field
          </h2>
          <p className="text-sm text-[#8C8C94]">
            Move your cursor or finger across the canvas to disturb the spatial
            particle network.
          </p>
          <ParticleCanvas />
        </div>

        {/* Experiment 2: Kinetic Typography Lab */}
        <div className="rounded-3xl border border-white/10 bg-[#171719] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
              UI / Typography Lab
            </span>
            <Sliders className="h-4 w-4 text-[#C5F467]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#F5F3EF]">
            Kinetic Type &amp; Contrast Tester
          </h2>

          <div
            className="flex min-h-[160px] items-center justify-center rounded-2xl border border-white/10 p-6 transition-colors"
            style={{
              backgroundColor: activeBg,
              color: activeBg === "#0B0B0D" ? "#F5F3EF" : "#0B0B0D",
            }}
          >
            <p
              className={cn(
                "text-center text-3xl font-bold sm:text-5xl transition-all",
                italicMix ? "font-serif italic" : "font-display"
              )}
              style={{ letterSpacing: `${tracking}em` }}
            >
              {sampleText || "THE KRISHYN"}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="pg-text"
                className="block text-xs font-medium text-[#8C8C94] mb-1.5"
              >
                Headline Text
              </label>
              <input
                id="pg-text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0B0B0D] px-3.5 py-2 text-sm text-[#F5F3EF] focus:outline-none focus:ring-2 focus:ring-[#C5F467]"
              />
            </div>

            <div>
              <label
                htmlFor="pg-tracking"
                className="block text-xs font-medium text-[#8C8C94] mb-1.5"
              >
                Letter Spacing ({tracking.toFixed(2)}em)
              </label>
              <input
                id="pg-tracking"
                type="range"
                min={-0.06}
                max={0.25}
                step={0.01}
                value={tracking}
                onChange={(e) => setTracking(parseFloat(e.target.value))}
                className="w-full accent-[#C5F467]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {(["#0B0B0D", "#F5F3EF", "#C5F467"] as const).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setActiveBg(hex)}
                  aria-label={`Set surface color ${hex}`}
                  className={cn(
                    "h-7 w-7 rounded-full border cursor-pointer",
                    activeBg === hex
                      ? "border-white ring-2 ring-[#C5F467]"
                      : "border-white/25"
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setItalicMix((v) => !v)}
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-[#F5F3EF] hover:border-[#C5F467] cursor-pointer"
              >
                {italicMix ? "Switch to Space Grotesk" : "Switch to Playfair Italic"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTracking(0);
                  setItalicMix(false);
                  setSampleText("BEYOND CODE.");
                  setActiveBg("#0B0B0D");
                }}
                aria-label="Reset playground controls"
                className="rounded-full border border-white/15 p-2 text-[#8C8C94] hover:text-[#F5F3EF] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog of Experiments */}
      <div className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#F5F3EF]">
          Experimental Archive
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLAYGROUND_EXPERIMENTS.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171719] p-6"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C5F467]">
                  {exp.category}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#F5F3EF]">
                  {exp.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#8C8C94]">
                  {exp.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#0B0B0D] px-2.5 py-1 text-[11px] text-[#8C8C94]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
