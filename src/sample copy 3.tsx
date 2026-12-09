import React, { useEffect, useRef } from 'react';

interface ParticleColor {
  r: number;
  g: number;
  b: number;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();

    const colors: ParticleColor = { r: 212, g: 116, b: 94 }; // Terracotta

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: ParticleColor;
      life: number;
      decay: number;
      flicker: number;
      flickerSpeed: number;

      constructor() {
        this.x = 0;
        this.y = 0;
        this.vx = 0;
        this.vy = 0;
        this.radius = 0;
        this.color = colors;
        this.life = 1;
        this.decay = 0;
        this.flicker = 0;
        this.flickerSpeed = 0;
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 1.5 + 0.5);
        this.radius = Math.random() * 3 + 1;
        this.color = colors;
        this.life = 1;
        this.decay = Math.random() * 0.008 + 0.003;
        this.flicker = Math.random();
        this.flickerSpeed = Math.random() * 0.05 + 0.02;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        this.flicker += this.flickerSpeed;
        
        if (this.life <= 0 || this.y < -20) {
          this.reset();
        }
      }

      draw() {
        const flickerValue = Math.sin(this.flicker) * 0.3 + 0.7;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.life * flickerValue})`;
        ctx.shadowBlur = 20;
        ctx.shadowColor = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.life * flickerValue})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const initParticles = () => {
      particlesRef.current = [];
      const count = 50;
      
      for (let i = 0; i < count; i++) {
        particlesRef.current.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    window.addEventListener('resize', handleResize);
    initParticles();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <section className="relative min-h-[500px] flex items-center justify-center text-center px-5 py-20 bg-white overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 left-0 w-full h-full z-[1]" 
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-5 leading-tight">
          Sometimes you need a guide
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
          Discover expert insights, curated resources, and professional guidance 
          to transform your interior spaces into stunning environments that reflect 
          your unique style.
        </p>
        <a 
          href="#guides" 
          className="inline-block px-10 py-4 bg-[#D4745E] text-white rounded-lg font-semibold text-lg transition-all duration-300 shadow-[0_4px_15px_rgba(212,116,94,0.3)] hover:bg-[#c26550] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(212,116,94,0.4)]"
        >
          Explore E-Guides
        </a>
      </div>
    </section>
  );
}