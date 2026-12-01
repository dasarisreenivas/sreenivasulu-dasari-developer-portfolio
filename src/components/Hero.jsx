import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Github, GraduationCap, Layers3, Linkedin, Sparkles, X } from 'lucide-react';
import Magnet from './reactbits/Magnet.jsx';
import PixelPortrait from './PixelPortrait.jsx';
import { profile } from '../content.js';
import './Hero.css';

export default function Hero({ paused, stage, onStageChange }) {
  const copySlot = useRef(null);
  const portraitSlot = useRef(null);
  const [center, setCenter] = useState(null);
  const skip = useCallback(() => onStageChange('ready'), [onStageChange]);
  const centered = stage === 'backdrop' || stage === 'assembling';
  const settled = stage === 'ready';

  useLayoutEffect(() => {
    const viewportX = document.documentElement.clientWidth / 2;
    const viewportY = window.innerHeight / 2;
    const offset = element => {
      const box = element.getBoundingClientRect();
      return { x: viewportX - box.left - box.width / 2, y: viewportY - box.top - box.height / 2 };
    };
    setCenter({ copy: offset(copySlot.current), portrait: offset(portraitSlot.current) });
  }, []);

  useEffect(() => {
    if (paused) skip();
  }, [paused, skip]);

  useEffect(() => {
    if (settled) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onScroll = () => { if (window.scrollY > 24) skip(); };
    const onKey = event => { if (event.key === 'Escape' || event.key === 'Tab') skip(); };
    const onPreference = () => { if (reduced.matches) skip(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', skip);
    window.addEventListener('keydown', onKey);
    reduced.addEventListener('change', onPreference);
    onScroll();
    onPreference();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', skip);
      window.removeEventListener('keydown', onKey);
      reduced.removeEventListener('change', onPreference);
    };
  }, [settled, skip]);

  useEffect(() => {
    if (stage === 'backdrop' && center) {
      const backdrop = setTimeout(() => onStageChange(current => current === 'backdrop' ? 'assembling' : current), 650);
      return () => clearTimeout(backdrop);
    }
    if (stage === 'assembling') {
      const fallback = setTimeout(skip, 6000);
      return () => clearTimeout(fallback);
    }
  }, [stage, center, skip, onStageChange]);

  const portraitComplete = useCallback(({ animated }) => {
    onStageChange(current => current === 'backdrop' || current === 'assembling' ? (animated ? 'settling' : 'ready') : current);
  }, [onStageChange]);
  const ease = [0.4, 0, 0.2, 1];
  const travel = { duration: stage === 'settling' ? 1.2 : 0, ease };
  const blend = { duration: settled ? 0 : stage === 'settling' ? 1.2 : 0.65, ease };

  return <section className="hero wrap" id="home" data-intro-stage={stage}>
    {!settled && <button className="hero-skip" onClick={skip}>Skip intro <X size={15}/></button>}
    <div className="hero-main">
      <div className="hero-copy-slot" ref={copySlot}>
        <motion.div className="hero-copy" initial={false} inert={!settled}
          animate={{ x: centered ? center?.copy.x || 0 : 0, y: centered ? center?.copy.y || 0 : 0, opacity: !center && !settled ? 0 : stage === 'assembling' ? 0.18 : 1, scale: stage === 'assembling' ? 0.98 : 1 }}
          transition={{ x: travel, y: travel, opacity: blend, scale: blend }}
          onAnimationComplete={() => { if (stage === 'settling') onStageChange(current => current === 'settling' ? 'ready' : current); }}>
          <div className="hero-eyebrow"><span className="small-spark" aria-hidden="true">✳</span><span>ASPIRING AI & FULL STACK DEVELOPER</span></div>
          <h1>Building things<br/>that <span className="hero-think">think<span className="lime-period">.</span></span></h1>
          <p className="hero-intro">Hey, I’m <strong>Sreenivasulu Dasari.</strong><br/>I connect full stack engineering with AI to turn<br className="desktop-break"/> complex problems into useful experiences.</p>
          <div className="hero-actions"><Magnet padding={24} magnetStrength={5} maxOffset={6} disabled={paused || !settled}><a className="button button-lime" href="#work">Explore my work <Layers3 size={18}/></a></Magnet><a className="button button-outline" href={profile.resume} download><Download size={19}/> Résumé</a></div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><span className="social-divider"/><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="hero-location"><GraduationCap size={15}/> AI & ML · Mohan Babu University</span></div>
        </motion.div>
      </div>
      <div className="hero-art">
        <div className="art-topline hero-detail"><span>LOGIC MEETS CURIOSITY</span><Sparkles size={16}/></div>
        <div className="hero-portrait-slot" ref={portraitSlot}>
          <motion.div className="hero-portrait-motion" initial={false}
            animate={{ x: centered ? center?.portrait.x || 0 : 0, y: centered ? center?.portrait.y || 0 : 0, opacity: !center && !settled ? 0 : 1 }}
            transition={{ x: travel, y: travel, opacity: { duration: 0 } }}>
            <PixelPortrait src="/images/sreenivasulu-dasari-cutout.png" paused={paused || settled} active={Boolean(center) && stage !== 'backdrop'} waitForView={false} onComplete={portraitComplete}/>
          </motion.div>
        </div>
        <div className="art-caption hero-detail"><span>Always learning. Always building.</span><span className="tiny-plus" aria-hidden="true">+</span></div>
      </div>
    </div>
    <div className="hero-bottom hero-detail" inert={!settled}><span className="hero-footnote">A little engineering.<br/><span>A lot of possibility.</span></span><div className="hero-proof"><span><strong>9.35</strong> B.Tech CGPA</span><span><strong>3</strong> Featured projects</span><span><strong>AI + Web</strong> One curious mind</span></div><a href="#work" className="scroll-link">Scroll to explore <span className="scroll-track" aria-hidden="true"><i/></span></a></div>
  </section>;
}
