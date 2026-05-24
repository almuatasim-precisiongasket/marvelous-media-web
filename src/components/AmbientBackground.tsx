import React, { useEffect, useRef } from 'react';

export const AmbientBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; life: number }[] = [];

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles(); // Recreate on resize to adjust density
    };

    const createParticles = () => {
      particles = [];
      const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 12000);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.2 + 0.2,
          speedX: (Math.random() - 0.5) * 0.1,
          speedY: Math.random() * 0.3 + 0.1,
          opacity: Math.random() * 0.6 + 0.1,
          life: Math.random() * 100
        });
      }
    };

    // Debounced resize handler to prevent particle recreation overhead
    let resizeTimeout: number;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        setSize();
      }, 150);
    };

    setSize();
    window.addEventListener('resize', handleResize);

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y -= p.speedY; // Float upwards
        p.life += 0.01;
        p.opacity = (Math.sin(p.life) * 0.3) + 0.4; // Twinkle effect

        // Subtle mouse attraction blend - using fast squared-distance filter
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < 40000) { // 200 * 200
          const dist = Math.sqrt(distSq);
          // Gently pull towards mouse gravity but keep moving
          p.x += dx * 0.003;
          p.y += dy * 0.003;
        }

        // Loop around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 160, 68, ${p.opacity})`; // Gold color
        ctx.fill();
      });

      // Draw constellation network lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Connect particles to each other - pre-filtered with fast squared-distance check
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 10000) { // 100 * 100
            const dist = Math.sqrt(distSq);
            // Line opacity based on distance and individual particle twinkle
            const alpha = (1 - dist / 100) * 0.12 * Math.min(p1.opacity, p2.opacity);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(197, 160, 68, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Connect particles to mouse - pre-filtered with fast squared-distance check
        const dxMouse = mouse.x - p1.x;
        const dyMouse = mouse.y - p1.y;
        const distMouseSq = dxMouse * dxMouse + dyMouse * dyMouse;
        if (distMouseSq < 32400) { // 180 * 180
          const distMouse = Math.sqrt(distMouseSq);
          const alpha = (1 - distMouse / 180) * 0.18 * p1.opacity;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(197, 160, 68, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-emerald-950">
      <div className="absolute inset-0 bg-linear-to-b from-emerald-950/20 via-emerald-950/80 to-emerald-950 z-10" />

      {/* Interactive Stardust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80 mix-blend-screen" />

      {/* Deep Ambient Glows Using CSS Linear Mesh Gradients for effortless performance & scale */}
      <div className="absolute inset-0 ambient-gradient-mesh mix-blend-screen z-0 opacity-80" />

      {/* Slow floating elements for spatial depth */}
      <div
        className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full animate-float opacity-[0.03] pointer-events-none z-0 mix-blend-screen shadow-[0_0_120px_rgba(197,160,68,0.8)] border border-gold/10"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] rounded-full animate-float-reverse opacity-[0.02] pointer-events-none z-0 mix-blend-screen shadow-[0_0_100px_rgba(20,184,166,0.8)] border border-emerald-500/10"
        style={{ animationDelay: '-4s' }}
      />
    </div>
  );
};
