import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Home, Mail, X } from 'lucide-react';
import NavigationMark from './NavigationMark.jsx';

export default function NavigationMenu({ items, active, paused, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const destination = useRef(null);
  const closingRequested = useRef(false);
  const notified = useRef(false);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    dialog.current.showModal();
    const root = document.documentElement;
    const body = document.body;
    const rootOverflow = root.style.overflow;
    const bodyOverflow = body.style.overflow;
    const bodyPadding = body.style.paddingRight;
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);
    body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + scrollbarWidth}px`;
    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      root.style.overflow = rootOverflow;
      body.style.overflow = bodyOverflow;
      body.style.paddingRight = bodyPadding;
    };
  }, []);

  useEffect(() => {
    if (paused && closing && dialog.current?.open) dialog.current.close();
  }, [paused, closing]);

  function requestClose(id = null) {
    if (closingRequested.current) return;
    closingRequested.current = true;
    destination.current = id;
    if (paused) dialog.current.close();
    else setClosing(true);
  }

  function followLink(event, id) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    requestClose(id);
  }

  const panel = {
    folded: {
      opacity: 0, y: -12, rotateX: -6,
      transition: { duration: paused ? 0 : 0.18, when: 'afterChildren', staggerChildren: paused ? 0 : 0.035, staggerDirection: -1 },
    },
    open: {
      opacity: 1, y: 0, rotateX: 0,
      transition: { duration: paused ? 0 : 0.18, when: 'beforeChildren', staggerChildren: paused ? 0 : 0.055 },
    },
  };
  const tile = {
    folded: index => ({
      opacity: 0, rotateX: -72, rotateY: index % 2 ? -10 : 10, y: -12,
      transition: { duration: paused ? 0 : 0.23, ease: [0.4, 0, 0.6, 1] },
    }),
    open: {
      opacity: 1, rotateX: 0, rotateY: 0, y: 0,
      transition: { duration: paused ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.dialog
      ref={dialog}
      id="navigation-menu"
      className="nav-map"
      aria-labelledby="nav-map-title"
      data-closing={closing}
      data-static={paused}
      variants={panel}
      initial={paused ? false : 'folded'}
      animate={closing ? 'folded' : 'open'}
      style={{ transformPerspective: 1200, transformOrigin: '50% 0%' }}
      onAnimationComplete={definition => {
        if (definition === 'folded' && closingRequested.current && dialog.current?.open) dialog.current.close();
        if (definition === 'open' && !closingRequested.current && document.activeElement === dialog.current) closeButton.current?.focus({ preventScroll: true });
      }}
      onCancel={event => { event.preventDefault(); requestClose(); }}
      onClick={event => { if (event.target === event.currentTarget) requestClose(); }}
      onClose={() => {
        if (dialog.current?.open || notified.current) return;
        notified.current = true;
        onClose(destination.current);
      }}
    >
      <div className="nav-map-top">
        <NavigationMark width={42} height={42}/>
        <div>
          <p className="nav-map-eyebrow">Explore the portfolio</p>
          <h2 className="nav-map-title" id="nav-map-title">Choose your next chapter.</h2>
        </div>
        <button ref={closeButton} autoFocus type="button" className="nav-map-close" aria-label="Close navigation" onClick={() => requestClose()}><X size={24} aria-hidden="true"/></button>
      </div>
      <nav className="nav-map-grid" aria-label="Portfolio sections">
        {items.map(({ id, label, detail, Icon }, index) => (
          <motion.a
            key={id}
            href={`#${id}`}
            className={`nav-map-tile${active === id ? ' active' : ''}`}
            aria-current={active === id ? 'location' : undefined}
            custom={index}
            variants={tile}
            style={{ transformPerspective: 900, transformOrigin: '50% 0%' }}
            onClick={event => followLink(event, id)}
          >
            <span className="nav-map-tile-glyph" aria-hidden="true"><Icon size={25}/></span>
            <span className="nav-map-tile-label">{label}</span>
            <span className="nav-map-tile-detail">{detail}</span>
          </motion.a>
        ))}
      </nav>
      <div className="nav-map-bottom">
        <a className="nav-map-home" href="#home" aria-current={active === 'home' ? 'location' : undefined} onClick={event => followLink(event, 'home')}><Home size={19} aria-hidden="true"/> Home</a>
        <a className="nav-map-contact" href="#contact" aria-current={active === 'contact' ? 'location' : undefined} onClick={event => followLink(event, 'contact')}>Let’s talk <Mail size={19} aria-hidden="true"/></a>
      </div>
    </motion.dialog>
  );
}
