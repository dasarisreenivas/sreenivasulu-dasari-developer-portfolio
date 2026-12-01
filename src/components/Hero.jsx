import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Github, GraduationCap, Layers3, Linkedin, Sparkles, X } from 'lucide-react';
import Magnet from './reactbits/Magnet.jsx';
import HeroHeadline from './HeroHeadline.jsx';
import PixelPortrait from './PixelPortrait.jsx';
import { profile } from '../content.js';
import './Hero.css';

const NAME = 'Sreenivasulu Dasari.';

export default function Hero({ paused, stage, onStageChange }) {
  const headline = useRef(null);
  const headlineSlot = useRef(null);
  const greetingSlot = useRef(null);
  const typedName = useRef(null);
  const typedCount = useRef(-1);
  const portraitSlot = useRef(null);
  const [center, setCenter] = useState(null);
  const skip = useCallback(() => onStageChange('ready'), [onStageChange]);
  const centered = stage === 'backdrop' || stage === 'assembling';
  const settled = stage === 'ready';
  const typeName = useCallback(progress => {
    const count = progress >= 1 ? NAME.length : Math.floor(Math.max(0, progress) * NAME.length);
    if (count === typedCount.current || !typedName.current) return;
    typedCount.current = count;
    typedName.current.textContent = NAME.slice(0, count);
  }, []);

  useLayoutEffect(() => {
    let disposed = false;
    const measure = () => {
      if (disposed) return;
      const viewWidth = document.documentElement.clientWidth;
      const viewHeight = window.innerHeight;
      const viewportX = viewWidth / 2;
      const viewportY = viewHeight / 2;
      const titleSlotBox = headlineSlot.current.getBoundingClientRect();
      const titleBox = { left: titleSlotBox.left, top: titleSlotBox.top, width: titleSlotBox.width, height: headline.current.offsetHeight };
      const portraitBox = portraitSlot.current.getBoundingClientRect();
      const nameBox = greetingSlot.current.getBoundingClientRect();
      const offset = (box, y = viewportY) => ({ x: viewportX - box.left - box.width / 2, y: y - box.top - box.height / 2 });
      const portraitScale = Math.min(1, (viewHeight - 150) / portraitBox.height);
      setCenter({
        headline: offset(titleBox),
        portrait: offset(portraitBox),
        greeting: offset(nameBox, Math.min(viewHeight - 54, viewportY + portraitBox.height * portraitScale / 2 + 28)),
        headlineScale: Math.min(1.12, (viewWidth - 40) / titleBox.width, (viewHeight - 96) / titleBox.height),
        portraitScale,
      });
    };
    // Trigger font use before waiting, then measure untransformed slots for stable intro offsets.
    headline.current.getBoundingClientRect();
    greetingSlot.current.getBoundingClientRect();
    if (document.fonts) document.fonts.ready.then(measure);
    else measure();
    return () => { disposed = true; };
  }, []);

  useLayoutEffect(() => { if (settled) typeName(1); }, [settled, typeName]);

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
    if (stage === 'backdrop' || stage === 'assembling') {
      const fallback = setTimeout(skip, 6000);
      return () => clearTimeout(fallback);
    }
  }, [stage, skip]);

  const headlineComplete = useCallback(() => {
    onStageChange(current => current === 'backdrop' ? 'assembling' : current);
  }, [onStageChange]);
  const portraitComplete = useCallback(({ animated }) => {
    onStageChange(current => current === 'backdrop' || current === 'assembling' ? (animated ? 'settling' : 'ready') : current);
  }, [onStageChange]);
  const ease = [0.4, 0, 0.2, 1];
  const travel = { duration: stage === 'settling' ? 1.2 : 0, ease };
  const blend = { duration: settled ? 0 : stage === 'settling' ? 1.2 : 0.65, ease };

  return <section className="hero wrap" id="home" data-intro-stage={stage}>
    {!settled && stage !== 'backdrop' && <button className="hero-skip" onClick={skip}>Skip intro <X size={15}/></button>}
    <div className="hero-main">
      <div className="hero-copy-slot">
        <div className="hero-copy" inert={!settled}>
          <div className="hero-eyebrow hero-support"><span className="small-spark" aria-hidden="true">✳</span><span>ASPIRING AI & FULL STACK DEVELOPER</span></div>
          <div className="hero-headline-slot" ref={headlineSlot}>
            <motion.div className="hero-headline-motion" initial={false}
              animate={{ x: centered ? center?.headline.x || 0 : 0, y: centered ? center?.headline.y || 0 : 0, opacity: !center && !settled ? 0 : stage === 'assembling' ? 0.18 : 1, scale: centered ? (center?.headlineScale || 1) * (stage === 'assembling' ? 0.98 : 1) : 1 }}
              transition={{ x: travel, y: travel, opacity: blend, scale: stage === 'backdrop' ? { duration: 0 } : blend }}
              onAnimationComplete={() => { if (stage === 'settling') onStageChange(current => current === 'settling' ? 'ready' : current); }}>
              <HeroHeadline headlineRef={headline} active={Boolean(center) && stage === 'backdrop'} paused={paused || settled} onComplete={headlineComplete}/>
            </motion.div>
          </div>
          <p className="hero-intro">
            <span className="hero-greeting-slot" ref={greetingSlot}>
              <motion.span className="hero-greeting" initial={false}
                animate={{ x: centered ? center?.greeting.x || 0 : 0, y: centered ? center?.greeting.y || 0 : 0, opacity: stage === 'backdrop' ? 0 : 1 }}
                transition={{ x: travel, y: travel, opacity: { duration: settled ? 0 : 0.3, ease } }}>
                <span className="hero-screen-reader">Hey, I’m {NAME}</span>
                <span aria-hidden="true">Hey, I’m <strong className="hero-typed-name"><span className="hero-name-measure">{NAME}</span><span className="hero-name-typing" ref={typedName}/></strong></span>
              </motion.span>
            </span><br/>
            <span className="hero-bio hero-support">I connect full stack engineering with AI to turn<br className="desktop-break"/> complex problems into useful experiences.</span>
          </p>
          <div className="hero-actions hero-support"><Magnet padding={24} magnetStrength={5} maxOffset={6} disabled={paused || !settled}><a className="button button-lime" href="#work">Explore my work <Layers3 size={18}/></a></Magnet><a className="button button-outline" href={profile.resume} download><Download size={19}/> Résumé</a></div>
          <div className="hero-socials hero-support"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><span className="social-divider"/><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="hero-location"><GraduationCap size={15}/> AI & ML · Mohan Babu University</span></div>
        </div>
      </div>
      <div className="hero-art">
        <div className="art-topline hero-detail"><span>LOGIC MEETS CURIOSITY</span><Sparkles size={16}/></div>
        <div className="hero-portrait-slot" ref={portraitSlot}>
          <motion.div className="hero-portrait-motion" initial={false}
            animate={{ x: centered ? center?.portrait.x || 0 : 0, y: centered ? center?.portrait.y || 0 : 0, scale: centered ? center?.portraitScale || 1 : 1, opacity: !center && !settled ? 0 : 1 }}
            transition={{ x: travel, y: travel, scale: travel, opacity: { duration: 0 } }}>
            <PixelPortrait src="/images/sreenivasulu-dasari-cutout.png" paused={paused || settled} active={Boolean(center) && stage !== 'backdrop'} waitForView={false} onProgress={typeName} onComplete={portraitComplete}/>
          </motion.div>
        </div>
        <div className="art-caption hero-detail"><span>Always learning. Always building.</span><span className="tiny-plus" aria-hidden="true">+</span></div>
      </div>
    </div>
    <div className="hero-bottom hero-detail" inert={!settled}><span className="hero-footnote">A little engineering.<br/><span>A lot of possibility.</span></span><div className="hero-proof"><span><strong>9.35</strong> B.Tech CGPA</span><span><strong>3</strong> Featured projects</span><span><strong>AI + Web</strong> One curious mind</span></div><a href="#work" className="scroll-link">Scroll to explore <span className="scroll-track" aria-hidden="true"><i/></span></a></div>
  </section>;
}
