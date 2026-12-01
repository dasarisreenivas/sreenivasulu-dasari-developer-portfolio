import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './PixelPortrait.css';

export default function PixelPortrait({ src, paused = false, active = true, waitForView = true, onProgress, onComplete }) {
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const finishedSource = useRef(null);
  const propsRef = useRef({ paused, active, waitForView, onProgress, onComplete });
  const playbackRef = useRef(() => {});
  propsRef.current = { paused, active, waitForView, onProgress, onComplete };

  useEffect(() => {
    const root = rootRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const sheet = document.createElement('canvas');
    let context, sheetContext;
    try {
      context = canvas.getContext('2d');
      sheetContext = sheet.getContext('2d', { willReadFrequently: true });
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
    let viewWidth = 0;
    let viewHeight = 0;
    let dpr = 1;
    let progress = 0;
    let startTime = 0;
    let tiles = [];
    const smooth = value => value * value * value * (value * (value * 6 - 15) + 10);
    const clamp = value => Math.max(0, Math.min(1, value));
    const random = (index, salt) => {
      const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    image.style.opacity = '0';
    canvas.hidden = true;
    canvas.style.opacity = '0';

    function finish(reason) {
      if (!ready || disposed || finished) return;
      cancelAnimationFrame(frame);
      frame = 0;
      finished = true;
      image.style.opacity = '1';
      canvas.hidden = true;
      canvas.style.opacity = '0';
      progress = 1;
      propsRef.current.onProgress?.(1);
      if (finishedSource.current !== src) {
        finishedSource.current = src;
        propsRef.current.onComplete?.({ animated: reason === 'assembled', reason });
      }
    }

    function draw(amount) {
      if (!context || !width || !height) return;
      const target = root.getBoundingClientRect();
      const scaleX = target.width / width;
      const scaleY = target.height / height;
      const fullViewport = !propsRef.current.waitForView;
      context.clearRect(0, 0, viewWidth, viewHeight);
      canvas.style.opacity = String(smooth(clamp(amount / 0.07)));
      // All tiles are stationary now; paint the same masked photo without tile sampling seams.
      if (amount >= 1) {
        context.drawImage(sheet, 0, 0, sheet.width, sheet.height, target.left, target.top, target.width, target.height);
        return;
      }
      for (const tile of tiles) {
        const local = clamp((amount - tile.delay) / tile.duration);
        const ease = smooth(local);
        const endX = target.left + (tile.x + tile.w / 2) * scaleX;
        const endY = target.top + (tile.y + tile.h / 2) * scaleY;
        const fromX = fullViewport ? tile.u * viewWidth : target.left + tile.u * target.width;
        const fromY = fullViewport ? tile.v * viewHeight : target.top + tile.v * target.height;
        const dx = endX - fromX;
        const dy = endY - fromY;
        const controlX = (fromX + endX) / 2 - dy * tile.bend;
        const controlY = (fromY + endY) / 2 + dx * tile.bend;
        const remaining = 1 - ease;
        const x = remaining * remaining * fromX + 2 * remaining * ease * controlX + ease * ease * endX;
        const y = remaining * remaining * fromY + 2 * remaining * ease * controlY + ease * ease * endY;
        const scale = tile.scale + (1 - tile.scale) * ease;
        context.save();
        context.translate(x, y);
        context.rotate(tile.rotation * remaining);
        context.scale(scale * scaleX, scale * scaleY);
        context.drawImage(sheet, tile.x * dpr, tile.y * dpr, tile.w * dpr, tile.h * dpr,
          -tile.w / 2, -tile.h / 2, tile.w, tile.h);
        context.restore();
      }
    }

    function tick(now) {
      frame = 0;
      if (disposed || finished) return;
      if (propsRef.current.paused) { finish('paused'); return; }
      if (reduced.matches) { finish('reduced-motion'); return; }
      if (!propsRef.current.active) { canvas.hidden = true; image.style.opacity = '0'; return; }
      progress = Math.min(1, (now - startTime) / 1150);
      try { draw(progress); } catch { finish('canvas-error'); return; }
      if (progress === 1) finish('assembled');
      else {
        propsRef.current.onProgress?.(progress);
        frame = requestAnimationFrame(tick);
      }
    }

    function start() {
      if (!ready || !propsRef.current.active || (propsRef.current.waitForView && !visible && !started)
        || !width || !height || frame || finished || disposed) return;
      if (!started) propsRef.current.onProgress?.(0);
      started = true;
      intersection?.disconnect();
      startTime = performance.now() - progress * 1150;
      canvas.hidden = false;
      frame = requestAnimationFrame(tick);
    }

    function playback() {
      if (propsRef.current.paused) { finish('paused'); return; }
      if (reduced.matches) { finish('reduced-motion'); return; }
      if (!propsRef.current.active && !finished) {
        cancelAnimationFrame(frame);
        frame = 0;
        canvas.hidden = true;
        image.style.opacity = '0';
      } else start();
    }
    playbackRef.current = playback;

    function resize() {
      if (finished) return;
      width = root.clientWidth;
      height = root.clientHeight;
      viewWidth = document.documentElement.clientWidth || window.innerWidth;
      viewHeight = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3_000_000 / Math.max(1, viewWidth * viewHeight)));
      canvas.width = Math.round(viewWidth * dpr);
      canvas.height = Math.round(viewHeight * dpr);
      canvas.style.width = `${viewWidth}px`;
      canvas.style.height = `${viewHeight}px`;
      sheet.width = Math.round(width * dpr);
      sheet.height = Math.round(height * dpr);
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
      sheetContext?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!ready || !context || !sheetContext || !width || !height) return;
      try {
        // Match the native image's contain fit and the root's bottom fade before cutting the tiles.
        const fit = Math.min(width * 0.9 / image.naturalWidth, height * 0.94 / image.naturalHeight);
        const photoWidth = image.naturalWidth * fit;
        const photoHeight = image.naturalHeight * fit;
        sheetContext.drawImage(image, (width - photoWidth) / 2, height * 0.97 - photoHeight, photoWidth, photoHeight);
        const mask = sheetContext.createLinearGradient(0, 0, 0, height);
        mask.addColorStop(0, '#000');
        mask.addColorStop(0.87, '#000');
        mask.addColorStop(1, 'transparent');
        sheetContext.save();
        sheetContext.globalCompositeOperation = 'destination-in';
        sheetContext.fillStyle = mask;
        sheetContext.fillRect(0, 0, width, height);
        sheetContext.restore();
        const pixels = sheetContext.getImageData(0, 0, sheet.width, sheet.height).data;
        const cell = width / 18;
        const rows = Math.ceil(height / cell);
        tiles = [];
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < 18; col++) {
            const left = Math.round(col * cell * dpr);
            const top = Math.round(row * cell * dpr);
            const right = Math.min(sheet.width, Math.round((col + 1) * cell * dpr));
            const bottom = Math.min(sheet.height, Math.round((row + 1) * cell * dpr));
            let hasPixels = false;
            for (let y = top; y < bottom && !hasPixels; y += 2) {
              for (let x = left; x < right; x += 2) {
                if (pixels[(y * sheet.width + x) * 4 + 3] > 8) { hasPixels = true; break; }
              }
            }
            if (!hasPixels) continue;
            const index = tiles.length;
            const r = random(index, 1);
            const s = random(index, 2);
            const anchors = [[0, 0], [1, 0], [0, 1], [1, 1], [r, 0], [r, 1], [0, s], [1, s]];
            const edge = anchors[index % 12];
            const u = edge ? 0.06 + edge[0] * 0.88 + (r - 0.5) * 0.06 : ((index % 9) + r) / 9;
            const v = edge ? 0.06 + edge[1] * 0.88 + (s - 0.5) * 0.06 : ((Math.floor(index / 9) % 7) + s) / 7;
            const delay = random(index, 6) * 0.1;
            tiles.push({
              x: left / dpr, y: top / dpr, w: (right - left) / dpr, h: (bottom - top) / dpr,
              u, v, rotation: (random(index, 3) - 0.5) * 0.7,
              scale: 0.6 + random(index, 4) * 0.3,
              bend: (random(index, 5) - 0.5) * 0.32,
              delay,
              duration: 1 - delay,
            });
          }
        }
        if (started && propsRef.current.active) draw(progress);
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
      if (propsRef.current.paused) { finish('paused'); return; }
      if (reduced.matches) { finish('reduced-motion'); return; }
      if (!context || !sheetContext) { finish('canvas-unavailable'); return; }
      resize();
    }

    function preferenceChange() {
      if (reduced.matches) finish('reduced-motion');
    }
    function error() { ready = true; finish('image-error'); }
    const intersection = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.4; start(); }, { threshold: 0.4 })
      : null;
    intersection?.observe(root);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    window.addEventListener('resize', resize);
    image.addEventListener('load', load);
    image.addEventListener('error', error);
    reduced.addEventListener('change', preferenceChange);
    if (image.complete) image.naturalWidth ? load() : queueMicrotask(error);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      canvas.hidden = true;
      resizeObserver.disconnect();
      intersection?.disconnect();
      window.removeEventListener('resize', resize);
      image.removeEventListener('load', load);
      image.removeEventListener('error', error);
      reduced.removeEventListener('change', preferenceChange);
      playbackRef.current = () => {};
    };
  }, [src]);

  useEffect(() => { playbackRef.current(); }, [paused, active, waitForView]);

  return <>
    <div className="pixel-portrait" ref={rootRef} key={src}>
      <img ref={imageRef} className="pixel-portrait__image" src={src} alt="Sreenivasulu Dasari" loading="eager" decoding="async" fetchPriority="high" />
    </div>
    {typeof document !== 'undefined' && createPortal(
      <canvas ref={canvasRef} className="pixel-portrait__canvas" aria-hidden="true" hidden />,
      document.body,
      `canvas:${src}`,
    )}
  </>;
}
