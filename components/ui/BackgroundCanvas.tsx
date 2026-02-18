"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * BackgroundCanvas — draws animated floating orbs and particle mesh.
 * Uses requestAnimationFrame for smooth 60fps rendering.
 */
export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
        const colors =
          resolvedTheme === "dark"
            ? ["110, 231, 183", "56, 189, 248", "167, 139, 250"]
            : ["5, 150, 105", "14, 165, 233", "124, 58, 237"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
      }

      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx!.fill();
      }
    }

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push(new Particle());
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.08;
            ctx!.beginPath();
            ctx!.strokeStyle =
              resolvedTheme === "dark"
                ? `rgba(110, 231, 183, ${alpha})`
                : `rgba(5, 150, 105, ${alpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
      }
    };

    // Draw large glowing orbs
    const drawOrbs = (t: number) => {
      const orbs = [
        { x: canvas!.width * 0.2, y: canvas!.height * 0.3, r: 300, color: resolvedTheme === "dark" ? "110, 231, 183" : "5, 150, 105" },
        { x: canvas!.width * 0.8, y: canvas!.height * 0.7, r: 250, color: resolvedTheme === "dark" ? "56, 189, 248" : "14, 165, 233" },
        { x: canvas!.width * 0.6, y: canvas!.height * 0.2, r: 200, color: resolvedTheme === "dark" ? "167, 139, 250" : "124, 58, 237" },
      ];

      orbs.forEach((orb, i) => {
        const pulse = Math.sin(t * 0.001 + i * 2) * 0.5 + 0.5;
        const gradient = ctx!.createRadialGradient(
          orb.x + Math.sin(t * 0.0005 + i) * 30,
          orb.y + Math.cos(t * 0.0007 + i) * 20,
          0,
          orb.x,
          orb.y,
          orb.r
        );
        gradient.addColorStop(0, `rgba(${orb.color}, ${0.06 + pulse * 0.03})`);
        gradient.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx!.fillStyle = gradient;
        ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      });
    };

    let t = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 1;
      drawOrbs(t);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawConnections();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
}
