import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  hue: number;
}

interface HolographicGridProps {
  theme?: 'light' | 'dark';
}

export const HolographicGrid: React.FC<HolographicGridProps> = ({ theme = 'dark' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = theme === 'dark';
    const gridRgb = isDark ? '56, 189, 248' : '2, 132, 199';
    const particlePrimary = isDark ? '56, 189, 248' : '14, 165, 233';
    const particleSecondary = isDark ? '251, 191, 36' : '99, 102, 241';

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const isMobileViewport = width < 640;
    const particleCount = isMobileViewport
      ? Math.min(Math.floor(width / 26), 22)
      : Math.min(Math.floor(width / 22), 55);
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.8,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.35 - 0.15,
        opacity: isDark ? Math.random() * 0.7 + 0.25 : Math.random() * 0.45 + 0.15,
        hue: Math.random() > 0.3 ? 198 : 42,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      const gridSpacing = 85;
      const perspectiveOffset = Math.sin(frame * 0.005) * 10;

      for (let y = 140; y < height; y += gridSpacing) {
        const yNorm = (y - 140) / (height - 140);
        const alpha = Math.max(0.015, Math.min(isDark ? 0.08 : 0.08, yNorm * (isDark ? 0.11 : 0.1)));
        ctx.strokeStyle = `rgba(${gridRgb}, ${alpha})`;

        ctx.beginPath();
        ctx.moveTo(0, y + perspectiveOffset * yNorm);
        const midY = y + perspectiveOffset * yNorm + Math.sin(frame * 0.02 + y * 0.01) * 3;
        ctx.quadraticCurveTo(width / 2, midY - 6, width, y + perspectiveOffset * yNorm);
        ctx.stroke();
      }

      const colCount = Math.floor(width / gridSpacing);
      for (let i = 0; i <= colCount; i++) {
        const x = i * gridSpacing;
        const xDistFromCenter = (x - width / 2) / (width / 2);
        const alpha = Math.max(0.025, (isDark ? 0.1 : 0.07) - Math.abs(xDistFromCenter) * 0.04);
        ctx.strokeStyle = `rgba(${gridRgb}, ${alpha})`;

        ctx.beginPath();
        ctx.moveTo(x + xDistFromCenter * 15, 120);
        ctx.lineTo(x + xDistFromCenter * 45, height);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.speedX;
        p.y += p.speedY;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 0) {
          const force = (150 - dist) / 150;
          p.x -= (dx / dist) * force * 0.6;
          p.y -= (dy / dist) * force * 0.6;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        const color = p.hue === 198 ? particlePrimary : particleSecondary;
        ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distBetween = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (distBetween < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${gridRgb}, ${(isDark ? 0.12 : 0.09) * (1 - distBetween / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${
        theme === 'dark' ? 'opacity-45' : 'opacity-70'
      }`}
    />
  );
};
