import { useEffect, useRef } from 'react';
import './PixelPortrait.css';

export default function PixelPortrait({ src, paused = false }) {
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const finishedSource = useRef(null);
  const pausedRef = useRef(paused);
  const finishRef = useRef(() => {});
  pausedRef.current = paused;

  useEffect(() => {
    const root = rootRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const media = image.parentElement;
    const small = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const smallContext = small.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let disposed = false;
    let decoding = false;
    let ready = false;
    let started = false;
    let finished = false;
    let visible = !('IntersectionObserver' in window);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let progress = 0;
    let startTime = 0;

    image.style.visibility = 'hidden';
    canvas.hidden = true;
    media.style.setProperty('--portrait-scale', '1');

    function finish() {
      if (!ready || disposed) return;
      cancelAnimationFrame(frame);
      frame = 0;
      finished = true;
      finishedSource.current = src;
      media.style.setProperty('--portrait-scale', '1.08');
      image.style.visibility = 'visible';
      canvas.hidden = true;
      root.dataset.revealing = 'false';
    }
    finishRef.current = finish;

    function draw(amount) {
      if (!context || !smallContext || !width || !height) return;
      const block = Math.max(1 / dpr, (width / 13) * Math.pow(1 - amount, 2.2));
      small.width = Math.max(1, Math.round(width / block));
      small.height = Math.max(1, Math.round(height / block));
      const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const sourceWidth = width / cover;
      const sourceHeight = height / cover;
      smallContext.imageSmoothingEnabled = true;
      smallContext.drawImage(image,
        (image.naturalWidth - sourceWidth) * 0.5,
        (image.naturalHeight - sourceHeight) * 0.44,
        sourceWidth, sourceHeight, 0, 0, small.width, small.height);
      context.imageSmoothingEnabled = false;
      context.clearRect(0, 0, width, height);
      context.drawImage(small, 0, 0, small.width, small.height, 0, 0, width, height);
      const ease = 1 - Math.pow(1 - amount, 3);
      media.style.setProperty('--portrait-scale', String(1 + ease * 0.08));
    }

    function tick(now) {
      frame = 0;
      if (disposed || finished) return;
      if (pausedRef.current || reduced.matches) { finish(); return; }
      progress = Math.min(1, (now - startTime) / 2100);
      try { draw(progress); } catch { finish(); return; }
      if (progress === 1) finish();
      else frame = requestAnimationFrame(tick);
    }

    function start() {
      if (!ready || !visible || started || finished || disposed) return;
      started = true;
      intersection?.disconnect();
      root.dataset.revealing = 'true';
      startTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      width = root.clientWidth;
      height = root.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (ready && !finished) {
        try { draw(progress); } catch { finish(); }
      }
    }

    async function load() {
      if (decoding || disposed || !image.naturalWidth) return;
      decoding = true;
      try { await image.decode(); } catch { /* A loaded image can still be drawn if decode is unsupported. */ }
      if (disposed) return;
      ready = true;
      if (!context || !smallContext || pausedRef.current || reduced.matches || finishedSource.current === src) {
        finish();
        return;
      }
      resize();
      if (finished) return;
      // Paint the opaque pixel layer before exposing the clear image underneath.
      canvas.hidden = false;
      image.style.visibility = 'visible';
      start();
    }

    function preferenceChange() {
      if (reduced.matches) finish();
    }
    function error() {
      ready = true;
      finish();
    }
    const intersection = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, { threshold: 0.15 })
      : null;
    intersection?.observe(root);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    image.addEventListener('load', load);
    image.addEventListener('error', error);
    reduced.addEventListener('change', preferenceChange);
    if (image.complete) image.naturalWidth ? load() : error();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection?.disconnect();
      image.removeEventListener('load', load);
      image.removeEventListener('error', error);
      reduced.removeEventListener('change', preferenceChange);
      finishRef.current = () => {};
    };
  }, [src]);

  useEffect(() => { if (paused) finishRef.current(); }, [paused]);

  return (
    <div className="pixel-portrait" ref={rootRef} key={src}>
      <div className="pixel-portrait__media">
        <img ref={imageRef} className="pixel-portrait__image" src={src} alt="Sreenivasulu Dasari" loading="eager" decoding="async" fetchPriority="high" />
        <canvas ref={canvasRef} className="pixel-portrait__canvas" aria-hidden="true" hidden />
      </div>
    </div>
  );
}
