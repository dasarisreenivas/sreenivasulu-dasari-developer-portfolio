import { useEffect, useRef } from 'react';
import './PixelPortrait.css';

export default function PixelPortrait({ src, paused = false, waitForView = true, onComplete }) {
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const finishedSource = useRef(null);
  const pausedRef = useRef(paused);
  const waitForViewRef = useRef(waitForView);
  const onCompleteRef = useRef(onComplete);
  const finishRef = useRef(() => {});
  const startRef = useRef(() => {});
  pausedRef.current = paused;
  waitForViewRef.current = waitForView;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const root = rootRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const sheet = document.createElement('canvas');
    let context, sheetContext;
    try {
      context = canvas.getContext('2d');
      sheetContext = sheet.getContext('2d');
    } catch { /* The native photo remains the fallback when canvas is unavailable. */ }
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
    let tiles = [];

    image.style.opacity = '0';
    canvas.hidden = true;

    function finish(reason) {
      if (!ready || disposed || finished) return;
      cancelAnimationFrame(frame);
      frame = 0;
      finished = true;
      image.style.opacity = '1';
      canvas.hidden = true;
      if (finishedSource.current !== src) {
        finishedSource.current = src;
        onCompleteRef.current?.({ animated: reason === 'assembled', reason });
      }
    }
    finishRef.current = finish;

    function draw(amount) {
      if (!context || !width || !height) return;
      context.clearRect(0, 0, width, height);
      if (amount >= 0.98) {
        context.drawImage(sheet, 0, 0, sheet.width, sheet.height, 0, 0, width, height);
        return;
      }
      for (const tile of tiles) {
        const local = Math.max(0, Math.min(1, (amount - tile.delay) / tile.duration));
        const ease = 1 - Math.pow(1 - local, 3);
        const arc = Math.sin(local * Math.PI);
        const scale = tile.scale + (1 - tile.scale) * ease;
        const x = tile.x + tile.w / 2 + tile.dx * (1 - ease) + tile.curve * arc;
        const y = tile.y + tile.h / 2 + tile.dy * (1 - ease) - tile.curve * 0.6 * arc;
        context.save();
        context.translate(x, y);
        context.rotate(tile.rotation * (1 - ease));
        context.scale(scale, scale);
        context.drawImage(sheet, tile.x * dpr, tile.y * dpr, tile.w * dpr, tile.h * dpr,
          -tile.w / 2, -tile.h / 2, tile.w, tile.h);
        context.restore();
      }
    }

    function tick(now) {
      frame = 0;
      if (disposed || finished) return;
      if (pausedRef.current) { finish('paused'); return; }
      if (reduced.matches) { finish('reduced-motion'); return; }
      progress = Math.min(1, (now - startTime) / 1000);
      try { draw(progress); } catch { finish('canvas-error'); return; }
      if (progress === 1) finish('assembled');
      else frame = requestAnimationFrame(tick);
    }

    function start() {
      if (!ready || (waitForViewRef.current && !visible) || !width || !height || started || finished || disposed) return;
      started = true;
      intersection?.disconnect();
      startTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
    startRef.current = start;

    function resize() {
      if (finished) return;
      width = root.clientWidth;
      height = root.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = sheet.width = Math.round(width * dpr);
      canvas.height = sheet.height = Math.round(height * dpr);
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
      sheetContext?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!ready || !context || !sheetContext || !width || !height) return;
      try {
        // Match the native image's 5% side inset, 3% vertical inset, and bottom-aligned contain fit.
        const fit = Math.min(width * 0.9 / image.naturalWidth, height * 0.94 / image.naturalHeight);
        const photoWidth = image.naturalWidth * fit;
        const photoHeight = image.naturalHeight * fit;
        sheetContext.drawImage(image, (width - photoWidth) / 2, height * 0.97 - photoHeight, photoWidth, photoHeight);
        const cell = width / 18;
        const rows = Math.ceil(height / cell);
        const random = (index, salt) => {
          const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
          return value - Math.floor(value);
        };
        tiles = Array.from({ length: 18 * rows }, (_, index) => {
          const x = (index % 18) * cell;
          const y = Math.floor(index / 18) * cell;
          const h = Math.min(cell, height - y);
          let fromX = width * (0.03 + random(index, 1) * 0.94);
          const fromY = height * (0.03 + random(index, 2) * 0.94);
          if (Math.hypot(fromX - x - cell / 2, fromY - y - h / 2) < width * 0.25) {
            fromX = fromX < width / 2 ? width * 0.9 : width * 0.1;
          }
          const dx = fromX - x - cell / 2;
          const dy = fromY - y - h / 2;
          const distance = Math.hypot(dx, dy);
          const limit = Math.min(1, width * 0.7 / distance);
          return {
            x, y, w: cell, h, dx: dx * limit, dy: dy * limit,
            rotation: (random(index, 3) - 0.5) * 1.35,
            scale: 0.55 + random(index, 4) * 0.5,
            curve: (random(index, 5) - 0.5) * width * 0.16,
            delay: 0.04 + random(index, 6) * 0.22,
            duration: 0.65 + random(index, 7) * 0.07,
          };
        });
        draw(progress);
        start();
      } catch { finish('canvas-error'); }
    }

    async function load() {
      if (decoding || disposed || !image.naturalWidth) return;
      decoding = true;
      try { await image.decode(); } catch { /* A loaded image can still be drawn if decode is unsupported. */ }
      if (disposed) return;
      ready = true;
      if (finishedSource.current === src) { finish('already-complete'); return; }
      if (pausedRef.current) { finish('paused'); return; }
      if (reduced.matches) { finish('reduced-motion'); return; }
      if (!context || !sheetContext) { finish('canvas-unavailable'); return; }
      resize();
      if (finished) return;
      // Keep the complete photo invisible until every transparent tile has landed.
      canvas.hidden = false;
      start();
    }

    function preferenceChange() {
      if (reduced.matches) finish('reduced-motion');
    }
    function error() {
      ready = true;
      finish('image-error');
    }
    const intersection = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.4; start(); }, { threshold: 0.4 })
      : null;
    intersection?.observe(root);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    image.addEventListener('load', load);
    image.addEventListener('error', error);
    reduced.addEventListener('change', preferenceChange);
    if (image.complete) image.naturalWidth ? load() : queueMicrotask(error);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection?.disconnect();
      image.removeEventListener('load', load);
      image.removeEventListener('error', error);
      reduced.removeEventListener('change', preferenceChange);
      finishRef.current = () => {};
      startRef.current = () => {};
    };
  }, [src]);

  useEffect(() => {
    if (paused) finishRef.current('paused');
    else if (!waitForView) startRef.current();
  }, [paused, waitForView]);

  return (
    <div className="pixel-portrait" ref={rootRef} key={src}>
      <img ref={imageRef} className="pixel-portrait__image" src={src} alt="Sreenivasulu Dasari" loading="eager" decoding="async" fetchPriority="high" />
      <canvas ref={canvasRef} className="pixel-portrait__canvas" aria-hidden="true" hidden />
    </div>
  );
}
