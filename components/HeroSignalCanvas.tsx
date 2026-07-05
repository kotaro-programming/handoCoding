"use client";

import { useEffect, useRef } from "react";

type Particle = {
  column: number;
  row: number;
  u: number;
  v: number;
  size: number;
  phase: number;
};

type ProjectedParticle = {
  alpha: number;
  column: number;
  row: number;
  scale: number;
  size: number;
  x: number;
  y: number;
};

const COLUMNS = 56;
const ROWS = 9;
const FOCAL_LENGTH = 780;

export function HeroSignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const canvasElement = canvas;
    const context2d = context;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    function createParticles() {
      particles = [];

      for (let column = 0; column < COLUMNS; column += 1) {
        for (let row = 0; row < ROWS; row += 1) {
          const u = column / (COLUMNS - 1);
          const v = row / (ROWS - 1) - 0.5;

          particles.push({
            column,
            row,
            u,
            v,
            size: 0.75 + Math.abs(v) * 1.25 + ((column + row) % 3) * 0.2,
            phase: column * 0.21 + row * 0.47,
          });
        }
      }
    }

    function projectParticle(particle: Particle, t: number): ProjectedParticle {
      const flow = (particle.u + t * 0.032 + particle.row * 0.004) % 1;
      const ribbon = Math.sin(flow * Math.PI * 2.15 + t * 0.55);
      const counterRibbon = Math.sin(flow * Math.PI * 5.2 - t * 0.34 + particle.phase);
      const twist = Math.cos(flow * Math.PI * 2.55 - t * 0.42);
      const depthWave = Math.sin(flow * Math.PI * 3.1 + t * 0.48);

      const localX = (flow - 0.5) * width * 1.08;
      const localY = ribbon * height * 0.13 + counterRibbon * height * 0.025 + particle.v * height * (0.09 + twist * 0.025);
      const localZ = twist * 330 + depthWave * 90 + particle.v * 140;
      const rotation = -0.24;
      const rotatedX = localX * Math.cos(rotation) - localZ * Math.sin(rotation);
      const rotatedZ = localX * Math.sin(rotation) + localZ * Math.cos(rotation);
      const scale = FOCAL_LENGTH / (FOCAL_LENGTH + rotatedZ + 420);
      const centerX = width * 0.46;
      const centerY = height * 0.42;
      const x = centerX + rotatedX * scale;
      const y = centerY + localY * scale;
      const alpha = Math.min(0.82, Math.max(0.08, 0.12 + scale * 0.34 + Math.max(0, twist) * 0.14));

      return {
        alpha,
        column: particle.column,
        row: particle.row,
        scale,
        size: particle.size,
        x,
        y,
      };
    }

    function resize() {
      const rect = canvasElement.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvasElement.width = Math.floor(width * ratio);
      canvasElement.height = Math.floor(height * ratio);
      context2d.setTransform(ratio, 0, 0, ratio, 0, 0);
      createParticles();
    }

    function draw(time = 0) {
      const t = reduceMotion ? 0 : time * 0.001;
      context2d.clearRect(0, 0, width, height);

      const gradient = context2d.createRadialGradient(width * 0.66, height * 0.42, 20, width * 0.58, height * 0.48, width * 0.82);
      gradient.addColorStop(0, "rgba(220, 231, 223, 0.24)");
      gradient.addColorStop(0.32, "rgba(199, 107, 76, 0.12)");
      gradient.addColorStop(0.62, "rgba(82, 104, 93, 0.1)");
      gradient.addColorStop(1, "rgba(23, 33, 31, 0)");
      context2d.fillStyle = gradient;
      context2d.fillRect(0, 0, width, height);

      const projected = particles.map((particle) => projectParticle(particle, t));
      const projectedByKey = new Map(projected.map((particle) => [`${particle.column}:${particle.row}`, particle]));

      context2d.globalCompositeOperation = "lighter";

      for (const particle of projected) {
        const right = projectedByKey.get(`${particle.column + 1}:${particle.row}`);
        const lower = projectedByKey.get(`${particle.column}:${particle.row + 1}`);

        if (right) {
          const distance = Math.hypot(particle.x - right.x, particle.y - right.y);
          if (distance < width * 0.18) {
            context2d.beginPath();
            context2d.strokeStyle = `rgba(220, 231, 223, ${Math.min(particle.alpha, right.alpha) * 0.18})`;
            context2d.lineWidth = Math.max(0.3, particle.scale * 0.8);
            context2d.moveTo(particle.x, particle.y);
            context2d.lineTo(right.x, right.y);
            context2d.stroke();
          }
        }

        if (lower && particle.column % 2 === 0) {
          const distance = Math.hypot(particle.x - lower.x, particle.y - lower.y);
          if (distance < height * 0.16) {
            context2d.beginPath();
            context2d.strokeStyle = `rgba(199, 107, 76, ${Math.min(particle.alpha, lower.alpha) * 0.12})`;
            context2d.lineWidth = Math.max(0.25, particle.scale * 0.65);
            context2d.moveTo(particle.x, particle.y);
            context2d.lineTo(lower.x, lower.y);
            context2d.stroke();
          }
        }
      }

      projected
        .sort((a, b) => a.scale - b.scale)
        .forEach((particle) => {
          const radius = particle.size * particle.scale * 1.65;
          const glow = context2d.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, radius * 5.5);
          glow.addColorStop(0, `rgba(220, 231, 223, ${particle.alpha * 0.36})`);
          glow.addColorStop(0.42, `rgba(199, 107, 76, ${particle.alpha * 0.08})`);
          glow.addColorStop(1, "rgba(220, 231, 223, 0)");

          context2d.beginPath();
          context2d.fillStyle = glow;
          context2d.arc(particle.x, particle.y, radius * 5.5, 0, Math.PI * 2);
          context2d.fill();

          context2d.beginPath();
          context2d.fillStyle = `rgba(245, 247, 244, ${particle.alpha})`;
          context2d.arc(particle.x, particle.y, Math.max(0.55, radius), 0, Math.PI * 2);
          context2d.fill();
        });

      for (let pulseIndex = 0; pulseIndex < 3; pulseIndex += 1) {
        const progress = (t * 0.13 + pulseIndex / 3) % 1;
        const pulsePoints = [-0.42, -0.18, 0.04, 0.28, 0.46].map((v, index) =>
          projectParticle(
            {
              column: 0,
              row: index,
              u: progress,
              v,
              size: 1,
              phase: index,
            },
            t,
          ),
        );

        context2d.beginPath();
        context2d.strokeStyle = `rgba(199, 107, 76, ${0.2 + pulseIndex * 0.05})`;
        context2d.lineWidth = 1.2;
        pulsePoints.forEach((point, index) => {
          if (index === 0) {
            context2d.moveTo(point.x, point.y);
          } else {
            context2d.lineTo(point.x, point.y);
          }
        });
        context2d.stroke();
      }

      context2d.globalCompositeOperation = "source-over";

      if (!reduceMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
