import { useEffect, useRef } from 'react';

/** Color palette for bokeh orbs — pink, rose, gold, white */
const COLORS = [
  { r: 194, g: 24, b: 91 },   // deep rose (#C2185B)
  { r: 212, g: 165, b: 116 }, // gold (#D4A574)
  { r: 255, g: 228, b: 225 }, // misty rose
  { r: 255, g: 255, b: 255 }, // white
];

interface Particle {
  x: number;
  y: number;
  radius: number;
  color: typeof COLORS[number];
  opacity: number;
  blur: number;
  speedX: number;
  speedY: number;
}

/** Create a single bokeh particle with randomized properties */
function createParticle(width: number, height: number): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 30 + Math.random() * 90,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity: 0.08 + Math.random() * 0.25,
    blur: 20 + Math.random() * 40,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: -(0.15 + Math.random() * 0.35),
  };
}

/**
 * Dreamy bokeh background — floating translucent orbs with soft blur.
 * Respects prefers-reduced-motion by rendering a static frame.
 */
export default function HeroBokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Determine particle count based on viewport width
    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 15 : 25;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let animationId: number;

    /** Resize canvas to match container */
    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas!.width = width;
      canvas!.height = height;
    }

    /** Initialize particles */
    function init() {
      resize();
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(width, height)
      );
    }

    /** Draw a single frame */
    function drawFrame() {
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        ctx!.save();
        ctx!.shadowBlur = p.blur;
        ctx!.shadowColor = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.opacity})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.opacity})`;
        ctx!.fill();
        ctx!.restore();
      }
    }

    /** Update particle positions, wrapping when off-screen */
    function updateParticles() {
      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap vertically
        if (p.y + p.radius < 0) {
          p.y = height + p.radius;
          p.x = Math.random() * width;
        }
        // Wrap horizontally
        if (p.x - p.radius > width) p.x = -p.radius;
        if (p.x + p.radius < 0) p.x = width + p.radius;
      }
    }

    /** Animation loop */
    function animate() {
      updateParticles();
      drawFrame();
      animationId = requestAnimationFrame(animate);
    }

    // Check reduced-motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    function handleMotionChange(e: MediaQueryListEvent) {
      reducedMotion = e.matches;
      if (reducedMotion) {
        cancelAnimationFrame(animationId);
      } else {
        animate();
      }
    }

    motionQuery.addEventListener('change', handleMotionChange);

    // Resize observer for responsive canvas
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame();
    });
    resizeObserver.observe(canvas.parentElement!);

    // Start
    init();
    if (reducedMotion) {
      drawFrame(); // single static frame
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
