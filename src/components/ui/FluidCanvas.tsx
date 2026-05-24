import React, { useEffect, useRef } from 'react';

export function FluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: false });
  const scrollRef = useRef({ lastY: 0, velocity: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class for luxury floating embers
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      decay: number;
      life: number;

      constructor(x: number, y: number, randomStart = false) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 1.2;
        this.speedY = -Math.random() * 0.8 - 0.2; // naturally drifts up
        this.color = `197, 160, 68`; // Luxury gold (#c5a044)
        this.alpha = randomStart ? Math.random() * 0.4 + 0.1 : 0.6;
        this.decay = Math.random() * 0.003 + 0.001;
        this.life = randomStart ? Math.random() : 1;
      }

      update(mouse: { x: number; y: number; active: boolean }, scrollVelocity: number) {
        // Fluid resistance physics
        this.x += this.speedX;
        this.y += this.speedY - scrollVelocity * 0.15; // moves faster with scroll velocity

        // Gentle sin wave movement
        this.speedX += Math.sin(this.y * 0.02 + this.size) * 0.015;

        // Interaction with cursor (push particles away gently like fluid displacement)
        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            this.speedX += (dx / dist) * force * 0.12;
            this.speedY += (dy / dist) * force * 0.12;
          }
        }

        // Apply drag/friction
        this.speedX *= 0.98;
        this.speedY *= 0.98;

        this.life -= this.decay;
        this.alpha = Math.max(0, this.life * 0.4);
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        c.shadowBlur = this.size * 3;
        c.shadowColor = `rgba(197, 160, 68, 0.4)`;
        c.fill();
        c.restore();
      }
    }

    const particles: Particle[] = [];
    const maxParticles = 90;

    // Pre-populate particles across the screen
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle(Math.random() * width, Math.random() * height, true));
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - scrollRef.current.lastY;
      scrollRef.current.velocity = diff;
      scrollRef.current.lastY = currentY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    // Dynamic frame runner
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse coordinates interpolation for fluid drag
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;

      // Decay scroll velocity back to zero
      scrollRef.current.velocity *= 0.92;

      // Spawn occasional gold embers from cursor or bottom
      if (particles.length < maxParticles && Math.random() < 0.25) {
        if (m.active && Math.random() < 0.4) {
          particles.push(new Particle(m.x + (Math.random() - 0.5) * 15, m.y + (Math.random() - 0.5) * 15));
        } else {
          particles.push(new Particle(Math.random() * width, height + 10));
        }
      }

      // Draw connections or glow patterns
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update(m, scrollRef.current.velocity);
        if (p.life <= 0 || p.x < 0 || p.x > width || p.y < -10) {
          particles[i] = new Particle(Math.random() * width, height + 10);
        } else {
          p.draw(ctx);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen"
    />
  );
}
