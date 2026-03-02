"use client";
import { useEffect, useRef } from "react";

export default function ParticlesBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Limit particle count for performance
    const COUNT = window.innerWidth < 768 ? 55 : 90;
    const CONNECT_DIST = 130;
    const FPS = 40;
    const INTERVAL = 1000 / FPS;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    const pts: P[] = Array.from({ length: COUNT }, () => ({
      x:  Math.random() * window.innerWidth,
      y:  Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r:  Math.random() * 1.8 + 0.4,
      a:  Math.random() * 0.5 + 0.12,
    }));

    let animId: number;
    let lastTime = 0;

    const draw = (now: number) => {
      animId = requestAnimationFrame(draw);
      if (now - lastTime < INTERVAL) return;
      lastTime = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle ambient orbs (static radial gradients — cheap)
      const orbs = [
        { x: 0.5,  y: 0.1,  r: 0.4, c: "rgba(0,163,224,0.06)"  },
        { x: 0.15, y: 0.5,  r: 0.3, c: "rgba(3,105,161,0.05)"  },
        { x: 0.85, y: 0.38, r: 0.28, c: "rgba(0,163,224,0.045)" },
        { x: 0.5,  y: 0.78, r: 0.32, c: "rgba(0,100,200,0.04)"  },
      ];
      orbs.forEach(({ x, y, r, c }) => {
        const g = ctx.createRadialGradient(
          canvas.width * x, canvas.height * y, 0,
          canvas.width * x, canvas.height * y, canvas.width * r
        );
        g.addColorStop(0, c);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      // Move + draw particles
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        else if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        else if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,185,255,${p.a})`;
        ctx.fill();
      }

      // Connections (O(n²) but with small n=90)
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CONNECT_DIST * CONNECT_DIST) {
            const alpha = 0.12 * (1 - Math.sqrt(d2) / CONNECT_DIST);
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,163,224,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, width: "100vw", height: "100vh" }}
    />
  );
}
