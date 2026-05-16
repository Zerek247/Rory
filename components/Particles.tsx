'use client';

import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  opacityDir: number;
  type: 'heart' | 'flower' | 'petal';
  color: string;
  sway: number;
  swaySpeed: number;
  swayOffset: number;
};

const COLORS = [
  '#c01a2b', // red
  '#ff8fb1', // pink
  '#ffc4d6', // pink soft
  '#8a0f1f', // red deep
  '#6a8fc4', // blue soft
  '#b8b8c2', // gray light
];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.beginPath();
  const s = size / 14;
  ctx.moveTo(x, y + 4 * s);
  ctx.bezierCurveTo(x, y, x - 7 * s, y, x - 7 * s, y + 4 * s);
  ctx.bezierCurveTo(x - 7 * s, y + 8 * s, x, y + 11 * s, x, y + 14 * s);
  ctx.bezierCurveTo(x, y + 11 * s, x + 7 * s, y + 8 * s, x + 7 * s, y + 4 * s);
  ctx.bezierCurveTo(x + 7 * s, y, x, y, x, y + 4 * s);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawFlower(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  const petals = 5;
  const petalLen = size * 0.6;
  const petalWid = size * 0.32;
  for (let i = 0; i < petals; i++) {
    const angle = (i * Math.PI * 2) / petals;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, -petalLen * 0.55, petalWid, petalLen, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(x, y, size * 0.22, 0, Math.PI * 2);
  ctx.fillStyle = '#c01a2b';
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.beginPath();
  ctx.ellipse(x, y, size * 0.35, size * 0.7, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export default function Particles({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = width + 'px';
      canvas!.style.height = height + 'px';
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const baseCount = Math.floor((width * height) / 22000) * density;
    const count = Math.max(28, Math.min(90, baseCount));

    function makeParticle(initial = false): Particle {
      const r = Math.random();
      let type: Particle['type'] = 'petal';
      if (r < 0.34) type = 'heart';
      else if (r < 0.7) type = 'flower';
      const size = type === 'flower' ? 10 + Math.random() * 16 : 6 + Math.random() * 12;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -20 - Math.random() * height * 0.5,
        size,
        speedY: 0.3 + Math.random() * 0.9,
        speedX: (Math.random() - 0.5) * 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: 0.3 + Math.random() * 0.6,
        opacityDir: Math.random() < 0.5 ? -1 : 1,
        type,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        sway: 12 + Math.random() * 30,
        swaySpeed: 0.005 + Math.random() * 0.015,
        swayOffset: Math.random() * Math.PI * 2,
      };
    }

    particlesRef.current = Array.from({ length: count }, () => makeParticle(true));

    let t = 0;
    function frame() {
      t += 1;
      ctx!.clearRect(0, 0, width, height);

      for (const p of particlesRef.current) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t * p.swaySpeed + p.swayOffset) * 0.4;
        p.rotation += p.rotationSpeed;
        p.opacity += p.opacityDir * 0.003;
        if (p.opacity > 0.9) p.opacityDir = -1;
        if (p.opacity < 0.25) p.opacityDir = 1;

        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          Object.assign(p, makeParticle(false));
          p.x = Math.random() * width;
        }

        ctx!.save();
        ctx!.globalAlpha = p.opacity;
        ctx!.translate(p.x, p.y);
        ctx!.rotate(p.rotation);

        if (p.type === 'heart') drawHeart(ctx!, 0, -p.size / 2, p.size, p.color);
        else if (p.type === 'flower') drawFlower(ctx!, 0, 0, p.size, p.color);
        else drawPetal(ctx!, 0, 0, p.size, p.color);

        ctx!.restore();
      }

      rafRef.current = requestAnimationFrame(frame);
    }
    frame();

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    }
    window.addEventListener('resize', onResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
