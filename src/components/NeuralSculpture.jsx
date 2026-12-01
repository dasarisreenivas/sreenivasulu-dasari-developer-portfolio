import { useEffect, useRef, useState } from 'react';
import './NeuralSculpture.css';

export default function NeuralSculpture({ paused = false }) {
  const canvasRef = useRef(null);
  const [form, setForm] = useState('orbit');
  const state = useRef({ form, paused });
  state.current = { form, paused };
  const redraw = useRef(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const stage = canvas.parentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let angle = 0;
    let last = 0;
    let pointerX = 0;
    let pointerY = 0;
    let rotationX = 0;
    let rotationY = 0;

    const moving = () => !state.current.paused && !reduced.matches && visible && !document.hidden;
    const project = (u, v, sphere) => {
      let x, y, z;
      if (sphere) {
        x = Math.sin(v) * Math.cos(u) * 0.9;
        y = Math.cos(v) * 0.9;
        z = Math.sin(v) * Math.sin(u) * 0.9;
      } else {
        const radius = 0.62 + 0.27 * Math.cos(v);
        x = radius * Math.cos(u);
        y = radius * Math.sin(u);
        z = 0.27 * Math.sin(v);
      }
      const a = (sphere ? 0.12 : 0.65) + rotationY;
      const b = (sphere ? angle : -0.44 + Math.sin(angle) * 0.28) + rotationX;
      const y1 = y * Math.cos(a) - z * Math.sin(a);
      const z1 = y * Math.sin(a) + z * Math.cos(a);
      const x1 = x * Math.cos(b) + z1 * Math.sin(b);
      const z2 = -x * Math.sin(b) + z1 * Math.cos(b);
      const tilt = -0.3;
      const x2 = x1 * Math.cos(tilt) - y1 * Math.sin(tilt);
      const y2 = x1 * Math.sin(tilt) + y1 * Math.cos(tilt);
      const scale = Math.min(width, height) * 0.43 * (3.6 / (3.6 - z2));
      return { x: width / 2 + x2 * scale, y: height * 0.47 + y2 * scale, z: z2 };
    };

    function draw(now = performance.now()) {
      frame = 0;
      if (!width || !height) return;
      const animate = moving();
      const delta = last ? Math.min((now - last) / 1000, 0.04) : 0;
      last = now;
      if (animate) {
        angle += delta * 0.16;
        rotationX += (pointerX - rotationX) * 0.045;
        rotationY += (pointerY - rotationY) * 0.045;
      }
      context.clearRect(0, 0, width, height);
      const sphere = state.current.form === 'sphere';
      const glow = context.createRadialGradient(width * 0.5, height * 0.47, 0, width * 0.5, height * 0.47, width * 0.43);
      glow.addColorStop(0, 'rgba(173, 151, 227, 0.055)');
      glow.addColorStop(0.7, 'rgba(173, 151, 227, 0.025)');
      glow.addColorStop(1, 'rgba(173, 151, 227, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const paths = [];
      const addPath = (fixed, meridian) => {
        const points = [];
        const steps = meridian ? 48 : 96;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const u = meridian ? fixed : t * Math.PI * 2;
          const v = meridian ? t * Math.PI * (sphere ? 1 : 2) : fixed;
          points.push(project(u, v, sphere));
        }
        paths.push({ points, depth: points.reduce((sum, p) => sum + p.z, 0) / points.length, meridian });
      };
      for (let i = 0; i < 42; i++) addPath(i / 42 * Math.PI * 2, true);
      for (let i = 1; i < 18; i++) addPath(i / 18 * Math.PI * (sphere ? 1 : 2), false);
      paths.sort((a, b) => a.depth - b.depth);
      for (const { points, depth, meridian } of paths) {
        const alpha = 0.17 + ((depth + 0.9) / 1.8) * (meridian ? 0.51 : 0.27);
        context.strokeStyle = `rgba(190, 173, 235, ${alpha})`;
        context.lineWidth = meridian ? 0.8 : 0.65;
        context.beginPath();
        points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
        context.stroke();
      }

      // A few bright intersections give the form a sense of scale and depth.
      for (let i = 0; i < 9; i++) {
        const point = project(i * 2.399 + angle * 0.3, sphere ? 0.5 + (i % 5) * 0.51 : i * 1.17, sphere);
        if (point.z < -0.12) continue;
        context.beginPath();
        context.arc(point.x, point.y, 1.7, 0, Math.PI * 2);
        context.fillStyle = i % 3 === 0 ? '#d0ef8b' : '#eee5ff';
        context.shadowColor = context.fillStyle;
        context.shadowBlur = 9;
        context.fill();
      }
      context.shadowBlur = 0;
      if (animate) frame = requestAnimationFrame(draw);
    }

    const wake = () => {
      if (frame) cancelAnimationFrame(frame);
      last = 0;
      frame = requestAnimationFrame(draw);
    };
    redraw.current = wake;
    const resize = () => {
      const bounds = stage.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      wake();
    };
    const move = event => {
      if (event.pointerType === 'touch' || !moving()) return;
      const bounds = stage.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.7;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.55;
    };
    const reset = () => { pointerX = 0; pointerY = 0; };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    intersection.observe(stage);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', wake);
      reduced.removeEventListener('change', wake);
      redraw.current = () => {};
    };
  }, []);

  useEffect(() => { redraw.current(); }, [form, paused]);

  return (
    <div className="neural-sculpture">
      <div className="sculpture-stage">
        <span className="sculpture-cross sculpture-cross-top" aria-hidden="true">+</span>
        <span className="sculpture-cross sculpture-cross-bottom" aria-hidden="true">+</span>
        <canvas ref={canvasRef} aria-hidden="true" />
        <span className="sculpture-caption" aria-hidden="true">FORM MEETS POSSIBILITY</span>
      </div>
      <div className="sculpture-toolbar">
        <span className="sculpture-hint"><span className="sculpture-desktop-hint">{paused ? 'Choose a form' : 'Move to explore'}</span><span className="sculpture-touch-hint">Choose a form</span></span>
        <div className="sculpture-switch" role="group" aria-label="Sculpture form">
          {['orbit', 'sphere'].map(shape => <button key={shape} type="button" onClick={() => setForm(shape)} aria-pressed={form === shape}>{shape === 'orbit' ? 'Orbit' : 'Sphere'}</button>)}
        </div>
      </div>
    </div>
  );
}
