import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Layers3, Fingerprint, Braces, Route, Mail } from 'lucide-react';
import NavigationMark from './NavigationMark.jsx';
import NavigationMenu from './NavigationMenu.jsx';
import './Navigation.css';

const items = [
  { id: 'work', label: 'Work', detail: 'Ideas made real', Icon: Layers3 },
  { id: 'about', label: 'About', detail: 'The person behind the code', Icon: Fingerprint },
  { id: 'toolkit', label: 'Toolkit', detail: 'The tools I think with', Icon: Braces },
  { id: 'journey', label: 'Journey', detail: 'Learning & milestones', Icon: Route },
];
const sectionIds = ['home', ...items.map(item => item.id), 'contact'];

export default function Navigation({ paused, visible = true }) {
  const [active, setActive] = useState('home');
  const [preview, setPreview] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const brand = useRef(null);
  const menuButton = useRef(null);
  const progress = useMotionValue(0);
  const marker = useTransform(progress, [0, 1], ['0%', '100%']);
  const highlighted = preview || active;
  const currentLabel = items.find(item => item.id === active)?.label || (active === 'contact' ? 'Let’s talk' : 'The beginning');

  useEffect(() => {
    let frame = 0;
    const sections = sectionIds.map(id => document.getElementById(id));
    function update() {
      frame = 0;
      let current = 'home';
      for (const section of sections) {
        if (section?.getBoundingClientRect().top <= 150) current = section.id;
      }
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (distance > 0 && window.scrollY >= distance - 4) current = 'contact';
      setActive(current);
      setScrolled(window.scrollY > 32);
      progress.set(distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [progress]);

  const closeMenu = useCallback(destination => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      if (!destination) { menuButton.current?.focus({ preventScroll: true }); return; }
      const section = document.getElementById(destination);
      section?.setAttribute('tabindex', '-1');
      section?.focus({ preventScroll: true });
      if (window.location.hash !== `#${destination}`) history.pushState(null, '', `#${destination}`);
      section?.scrollIntoView({ behavior: paused ? 'auto' : 'smooth', block: 'start' });
    });
  }, [paused]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 861px)');
    function onResize() {
      if (!desktop.matches) return;
      setMenuOpen(false);
      requestAnimationFrame(() => brand.current?.focus({ preventScroll: true }));
    }
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, [menuOpen]);

  return <>
    <motion.header className="folio-nav" data-scrolled={scrolled} inert={!visible} aria-hidden={!visible} initial={paused ? false : { opacity: 0, y: -18 }} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -18 }} transition={{ duration: paused ? 0 : 0.9, ease: [0.4, 0, 0.2, 1] }}>
      <div className="folio-nav-inner">
        <a ref={brand} className="nav-identity" href="#home" aria-label="Sreenivasulu Dasari, home">
          <span className="nav-mark-wrap"><NavigationMark/></span>
          <span className="nav-identity-copy"><strong>Sreenivasulu<span> Dasari</span></strong><span>AI + FULL STACK</span></span>
        </a>

        <div className="nav-ribbon-wrap">
          <nav className="nav-ribbon" aria-label="Main navigation" onMouseLeave={() => setPreview(null)}>
            <span className="nav-ribbon-surface" aria-hidden="true"/>
            {items.map(({ id, label, Icon }) => <a key={id} className={`nav-ribbon-link ${highlighted === id ? 'is-lit' : ''}`} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onMouseEnter={() => setPreview(id)} onFocus={() => setPreview(id)} onBlur={() => setPreview(null)}>
              {highlighted === id && <motion.span className="nav-fold-highlight" layoutId="desktop-navigation-fold" transition={paused ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} aria-hidden="true"><i/></motion.span>}
              <span className="nav-ribbon-label"><Icon size={16} strokeWidth={1.7}/><span>{label}</span></span>
            </a>)}
          </nav>
          <div className="nav-readout" aria-hidden="true"><span>{currentLabel}</span><span className="nav-reading-track"><motion.i style={{ scaleX: progress }}/><motion.b style={{ left: marker }}/></span><span className="nav-readout-end">SD</span></div>
        </div>

        <div className="nav-end">
          <a className="nav-contact-fold" href="#contact" aria-label="Let’s talk"><span>Let’s talk</span><span className="nav-contact-icon"><Mail size={18} strokeWidth={1.7}/></span></a>
          <button className="nav-explore-toggle" ref={menuButton} onClick={() => setMenuOpen(true)} aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="navigation-menu"><span>Explore</span><span className="nav-fold-toggle" aria-hidden="true"><i/><i/><i/><i/></span></button>
        </div>
      </div>
    </motion.header>
    {menuOpen && <NavigationMenu items={items} active={active} paused={paused} onClose={closeMenu}/>}
  </>;
}
