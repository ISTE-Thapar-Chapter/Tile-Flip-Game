import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const FxCanvas = forwardRef((props, ref) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const shockwavesRef = useRef([]);

  useImperativeHandle(ref, () => ({
    spawnClickShockwave(x, y, color = '#00f0ff') {
      shockwavesRef.current.push({
        x,
        y,
        radius: 15,
        maxRadius: 65,
        color,
        lineWidth: 4,
        alpha: 1
      });
    },
    spawnMatchSparks(x, y) {
      // Expanding shockwaves
      shockwavesRef.current.push({
        x,
        y,
        radius: 20,
        maxRadius: 110,
        color: '#00f0ff',
        lineWidth: 5,
        alpha: 1
      });
      shockwavesRef.current.push({
        x,
        y,
        radius: 10,
        maxRadius: 80,
        color: '#f59e0b',
        lineWidth: 3,
        alpha: 1
      });

      // Spark particles
      const count = 35;
      const colors = ['#00f0ff', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 3;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 4 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: Math.random() * 0.035 + 0.025
        });
      }
    },
    triggerConfetti() {
      const count = 150;
      const colors = ['#00f0ff', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ffffff'];
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: window.innerWidth / 2 + (Math.random() - 0.5) * 350,
          y: window.innerHeight / 2 - 120,
          vx: (Math.random() - 0.5) * 14,
          vy: Math.random() * -14 - 5,
          radius: Math.random() * 6 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: Math.random() * 0.015 + 0.01,
          gravity: 0.28
        });
      }
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render shockwaves
      const shockwaves = shockwavesRef.current;
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.15 + 1.5;
        sw.alpha -= 0.035;

        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = sw.lineWidth * sw.alpha;
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.shadowBlur = 15;
        ctx.shadowColor = sw.color;
        ctx.stroke();
        ctx.restore();
      }

      // Render particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.gravity) p.vy += p.gravity;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-40" />;
});

export default FxCanvas;
