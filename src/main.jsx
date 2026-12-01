import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { animate, motion, MotionConfig, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { Github, Linkedin, Mail, Download, Copy, Check, Menu, X, Code2, Layers3, Sparkles, GraduationCap, Trophy, Phone, Pause, Play, Plus, Heart, FileText } from 'lucide-react';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import DecryptedText from './components/reactbits/DecryptedText.jsx';
import NeuralSculpture from './components/NeuralSculpture.jsx';
import ProjectVisual from './components/ProjectVisual.jsx';
import { profile, projects, skillGroups, education, coursework, filterProjects } from './content.js';
import './styles.css';

const sections = [['work', 'Work'], ['about', 'About'], ['toolkit', 'Toolkit'], ['journey', 'Journey']];
const skillIcons = { code: Code2, layers: Layers3, sparkles: Sparkles };

function Reveal({ children, className = '', delay = 0, paused }) {
  return <motion.div className={className} initial={paused ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: paused ? 0 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function OrigamiFlap({ unfold, corner, ratio }) {
  const firstPair = corner === 'top-left' || corner === 'bottom-right';
  const start = firstPair ? 0.06 : 0.2;
  const end = firstPair ? 0.68 : 0.82;
  const angle = useTransform(unfold, [start, end], [corner.startsWith('top') ? -176 : 176, 0]);
  const transform = useTransform(angle, value => `rotate3d(1, ${firstPair ? -ratio : ratio}, 0, ${value}deg)`);
  const backgroundColor = useTransform(unfold, [start, (start + end) / 2, end], ['#b6a6ce', '#68616f', '#24252b']);
  return <motion.div className={`origami-flap origami-${corner}`} style={{ transform }}>
    <motion.span className="origami-face" style={{ backgroundColor }}/>
  </motion.div>;
}

function ProjectDialog({ project, onClose, paused }) {
  const ref = useRef(null);
  const closeButton = useRef(null);
  const [closing, setClosing] = useState(false);
  const [ratio, setRatio] = useState(1);
  const unfold = useMotionValue(paused ? 1 : 0);
  const scale = useTransform(unfold, [0, 0.15, 0.82, 1], [0.22, 0.5, 0.97, 1]);
  const rotateZ = useTransform(unfold, [0, 0.82, 1], [-14, -1, 0]);
  const rotateX = useTransform(unfold, [0, 1], [16, 0]);
  const opacity = useTransform(unfold, [0, 0.07, 1], [0, 1, 1]);
  const contentOpacity = useTransform(unfold, [0.78, 0.98], [0, 1]);
  const paperOpacity = useTransform(unfold, [0, 0.86, 1], [1, 1, 0]);
  useEffect(() => {
    ref.current.showModal();
    const observer = new ResizeObserver(() => {
      setRatio(ref.current.clientHeight / ref.current.clientWidth);
    });
    observer.observe(ref.current);
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`;
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      observer.disconnect();
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [project]);
  useEffect(() => {
    function finish() {
      if (closing) ref.current?.close();
      else if (document.activeElement === ref.current || document.activeElement?.classList.contains('dialog-scroll')) {
        closeButton.current?.focus({ preventScroll: true });
      }
    }
    if (paused) { unfold.set(1); finish(); return; }
    const animation = animate(unfold, closing ? 0 : 1, {
      duration: closing ? 0.95 : 1.15,
      ease: [0.3, 0, 0.2, 1],
      onComplete: finish,
    });
    return () => animation.stop();
  }, [closing, paused, unfold]);
  function requestClose() {
    if (paused) ref.current.close();
    else setClosing(true);
  }
  return <motion.dialog
    ref={ref}
    className="project-dialog"
    aria-labelledby="project-dialog-title"
    data-closing={closing}
    data-static={paused}
    style={{ scale, rotateZ, rotateX, opacity, transformPerspective: 1800 }}
    onCancel={event => { event.preventDefault(); requestClose(); }}
    onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) requestClose(); }}
  >
    <motion.div className="dialog-scroll" style={{ opacity: contentOpacity }}>
    <div className="dialog-body">
      <div className="dialog-top"><span className="eyebrow">{project.category} / {project.date}</span><button ref={closeButton} autoFocus className="icon-button" aria-label="Close project details" onClick={requestClose}><X size={21}/></button></div>
      <h2 id="project-dialog-title">{project.fullName || project.name}</h2>
      <p className="dialog-lead">{project.overview}</p>
      <div className="dialog-visual"><ProjectVisual kind={project.id}/><span className="concept-label">Concept visual</span></div>
      {project.details.map(([title, body]) => <section className="project-detail" key={title}><h3>{title}</h3><p>{body}</p></section>)}
      <div className="tags dialog-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      {project.note && <p className="research-note">{project.note}</p>}
      <a className="button button-lime" href={project.github} target="_blank" rel="noreferrer"><Github size={18}/> Explore the source</a>
    </div>
    </motion.div>
    <motion.div className="origami-paper" aria-hidden="true" style={{ opacity: paperOpacity }}>
      <span className="origami-center"/>
      {['top-left', 'bottom-right', 'top-right', 'bottom-left'].map(corner => <OrigamiFlap key={corner} unfold={unfold} corner={corner} ratio={ratio}/>)}
    </motion.div>
  </motion.dialog>;
}

function App() {
  const reducedMotion = useReducedMotion();
  const [manualPause, setManualPause] = useState(false);
  const paused = Boolean(reducedMotion || manualPause);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [category, setCategory] = useState('All work');
  const [selected, setSelected] = useState(null);
  const [copyState, setCopyState] = useState('');
  const menuButton = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.paused = String(paused);
  }, [paused]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event) { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); } }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!copyState) return;
    const timer = setTimeout(() => setCopyState(''), 5000);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyState('Email copied to clipboard.'); }
    catch { setCopyState('Select the email address below to copy it, or use “Say hello”.'); }
  }

  const visibleProjects = filterProjects(category);
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="header">
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label="Sreenivasulu Dasari, home" onClick={() => setMenuOpen(false)}><span className="monogram">sd<span>.</span></span><span className="wordmark-name">Sreenivasulu<br/><span>Dasari</span></span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="main-navigation" aria-label="Main navigation">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a href="#contact" className="mobile-contact" onClick={() => setMenuOpen(false)}>Let’s talk</a>
        </nav>
        <div className="nav-actions"><a href="#contact" className="button nav-contact">Let’s talk <Mail size={16}/></a><button className="icon-button menu-toggle" ref={menuButton} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      </div>
    </header>

    <main id="main">
      <section className="hero wrap" id="home">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-eyebrow"><span className="small-spark" aria-hidden="true">✳</span>{paused ? <span>ASPIRING AI & FULL STACK DEVELOPER</span> : <DecryptedText text="ASPIRING AI & FULL STACK DEVELOPER" animateOn="view" speed={28} maxIterations={6} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ"/>}</div>
            <h1>Building things<br/>that <span className="hero-think">think<span className="lime-period">.</span></span></h1>
            <p className="hero-intro">Hey, I’m <strong>Sreenivasulu Dasari.</strong><br/>I connect full stack engineering with AI to turn<br className="desktop-break"/> complex problems into useful experiences.</p>
            <div className="hero-actions"><Magnet padding={24} magnetStrength={5} maxOffset={6} disabled={paused}><a className="button button-lime" href="#work">Explore my work <Layers3 size={18}/></a></Magnet><a className="button button-outline" href={profile.resume} download><Download size={18}/> Résumé</a></div>
            <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><span className="social-divider"/><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="hero-location"><GraduationCap size={15}/> AI & ML · Mohan Babu University</span></div>
          </div>
          <div className="hero-art"><div className="art-topline"><span>LOGIC MEETS CURIOSITY</span><Sparkles size={16}/></div><NeuralSculpture paused={paused}/><div className="art-caption"><span>Always learning. Always building.</span><span className="tiny-plus" aria-hidden="true">+</span></div></div>
        </div>
        <div className="hero-bottom"><span className="hero-footnote">A little engineering.<br/><span>A lot of possibility.</span></span><div className="hero-proof"><span><strong>9.35</strong> B.Tech CGPA</span><span><strong>3</strong> Featured projects</span><span><strong>AI + Web</strong> One curious mind</span></div><a href="#work" className="scroll-link">Scroll to explore <span className="scroll-track" aria-hidden="true"><i/></span></a></div>
      </section>

      <div className="discipline-strip" aria-hidden="true"><div className="wrap discipline-inner"><span>FULL STACK DEVELOPMENT</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>CREATIVE PROBLEM SOLVING</span><i>✳</i><span>CONTINUOUS LEARNING</span></div></div>

      <section className="section wrap work-section" id="work">
        <Reveal paused={paused}><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Ideas, made <span className="serif-word">real.</span></h2></div><p>Different challenges. The same curiosity. <br/>A few things I’ve put my thinking into.</p></div></Reveal>
        <div className="filter-row"><div className="project-filters" role="group" aria-label="Filter projects">{['All work', 'Full stack', 'AI & research'].map(filter => <button key={filter} className={category === filter ? 'filter active' : 'filter'} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter}<span>{filterProjects(filter).length}</span></button>)}</div><span className="project-count" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} to explore</span></div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => <Reveal key={project.id} paused={paused} className={`project-wrap ${project.id === 'zingbite' ? 'featured' : ''}`} delay={index * 0.05}>
            <SpotlightCard className={`project-card project-${project.id}`} spotlightColor="#c1a7ff" intensity={0.1} borderGlow={0.35} proximity={30} flare={false} smoothing={paused ? 0 : 0.3} style={{ '--spotlight-card-surface': '#18191b', '--spotlight-card-border': '#303135' }}>
              <div className="project-visual"><ProjectVisual kind={project.id}/><span className="concept-label">Concept visual</span></div>
              <div className="project-copy"><div className="project-meta"><span>{project.category}</span><span>{project.date}</span></div><h3>{project.name}</h3><p className="project-kicker">{project.kicker}</p><p className="project-description">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><button className="text-button" aria-label={`Explore ${project.name}`} onClick={() => setSelected(project)}>Explore project <Plus size={18}/></button><a href={project.github} className="icon-button" aria-label={`${project.name} source on GitHub`} target="_blank" rel="noreferrer"><Github size={20}/></a></div></div>
            </SpotlightCard>
          </Reveal>)}
        </div>
        <div className="work-footer"><span>More experiments, commits, and ideas live on GitHub.</span><a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> Visit my GitHub</a></div>
      </section>

      <section className="about-section" id="about"><div className="wrap about-grid">
        <Reveal className="about-intro" paused={paused}><p className="eyebrow">THE PERSON BEHIND THE CODE</p><h2>Curiosity is<br/>my <span className="serif-word">constant.</span></h2><div className="about-mark" aria-hidden="true"><span>SD</span><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="83" fill="none" stroke="currentColor" strokeDasharray="2 12"/><path d="M12 100h24m128 0h24M100 12v24m0 128v24" stroke="currentColor"/></svg></div><p className="about-mark-caption">A builder’s mindset.<br/>A learner’s perspective.</p></Reveal>
        <Reveal className="about-copy" paused={paused} delay={0.08}><p className="about-statement">I like the space where <br/><span>good engineering meets a meaningful problem.</span></p><p>My foundation is in Artificial Intelligence and Machine Learning at Mohan Babu University. My interests stretch across the stack: from responsive interfaces and Java backends to models that learn from more than one kind of signal.</p><p>I enjoy turning an idea into working software, understanding how the pieces connect, and making the next version better. Along the way, I use tools like ChatGPT, Codex, OpenCode, and Ollama to explore, learn, and build.</p><div className="about-values"><span><Code2 size={18}/> Build with intention</span><span><Sparkles size={18}/> Stay curious</span><span><Heart size={18}/> Learn together</span></div><a className="text-link" href={profile.resume} download><FileText size={18}/> Get the full résumé</a></Reveal>
      </div></section>

      <section className="section wrap toolkit-section" id="toolkit"><Reveal paused={paused}><div className="section-heading"><div><p className="eyebrow">MY TOOLKIT</p><h2>The tools behind<br/>the <span className="serif-word">thinking.</span></h2></div><p>A foundation in the fundamentals. <br/>Room for what comes next.</p></div></Reveal><div className="skills-grid">{skillGroups.map((group, index) => { const Icon = skillIcons[group.icon]; return <Reveal key={group.title} paused={paused} delay={index * 0.06}><SpotlightCard className="skill-card" spotlightColor="#d0ef8b" intensity={0.08} borderGlow={0.3} proximity={20} flare={false} smoothing={paused ? 0 : 0.3}><div className="skill-icon"><Icon size={25}/></div><h3>{group.title}</h3><p>{group.description}</p><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></SpotlightCard></Reveal>; })}</div><div className="coursework"><span className="eyebrow">THE FOUNDATIONS</span><p>{coursework.map((course, index) => <React.Fragment key={course}>{index > 0 && <span className="course-dot" aria-hidden="true">/</span>}<span>{course}</span></React.Fragment>)}</p></div></section>

      <section className="section wrap journey-section" id="journey"><Reveal paused={paused}><div className="section-heading"><div><p className="eyebrow">LEARNING & MILESTONES</p><h2>Every step<br/>adds <span className="serif-word">something.</span></h2></div><p>A path shaped by study, <br/>experimentation, and teamwork.</p></div></Reveal><div className="journey-grid"><div className="education"><h3 className="column-label"><GraduationCap size={19}/> Education</h3>{education.map((entry, index) => <Reveal key={entry.school} paused={paused} delay={index * 0.05}><article className="education-item"><div className="timeline-point" aria-hidden="true"/><p className="education-date">{entry.date}</p><h4>{entry.school}</h4><p className="qualification">{entry.qualification}</p><div className="education-bottom"><span>{entry.location}</span><span className="grade"><strong>{entry.grade}</strong> {entry.gradeLabel}</span></div></article></Reveal>)}</div><div className="milestones"><h3 className="column-label"><Trophy size={19}/> Moments that matter</h3><Reveal paused={paused}><article className="achievement achievement-highlight"><span className="achievement-badge"><Trophy size={22}/></span><div><p className="eyebrow">INNOVATEX HACKATHON</p><h4>10th <span>out of 165+ teams</span></h4><p>Led a team through a challenge in collaboration, leadership, and problem solving.</p></div></article></Reveal><Reveal paused={paused} delay={0.05}><article className="achievement"><span className="achievement-badge"><FileText size={22}/></span><div><p className="eyebrow">RESEARCH RECOGNITION</p><h4>A new perspective, shared.</h4><p>Paper accepted for Springer conference proceedings at PCCDA, hosted virtually by Sejong University, South Korea.</p><button className="text-link" onClick={() => setSelected(projects[2])}>Explore the research <Plus size={16}/></button></div></article></Reveal><Reveal paused={paused} delay={0.1}><article className="achievement"><span className="achievement-badge"><Code2 size={22}/></span><div><p className="eyebrow">BUILD WITH INDIA</p><h4>Learning by showing up.</h4><p>Hackathon participation focused on problem solving and innovation.</p></div></article></Reveal></div></div></section>

      <section className="contact-section" id="contact"><div className="wrap"><Reveal paused={paused}><div className="contact-top"><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><Sparkles size={28}/></div><div className="contact-grid"><div><h2>Have something<br/>in <span className="serif-word">mind?</span></h2><p>A role, a collaboration, or an idea worth exploring. <br/>I’d love to hear about it.</p><div className="contact-actions"><Magnet disabled={paused} padding={20} magnetStrength={5} maxOffset={5}><a className="button button-dark" href={`mailto:${profile.email}`}><Mail size={19}/> Say hello</a></Magnet><button className="copy-button" onClick={copyEmail}>{copyState.startsWith('Email copied') ? <Check size={18}/> : <Copy size={18}/>} {copyState.startsWith('Email copied') ? 'Copied!' : 'Copy email'}</button></div><p className="copy-status" role="status">{copyState}</p></div><div className="contact-details"><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a><a className="phone-link" href="tel:+919110772460"><Phone size={16}/> {profile.phone}</a><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn</a><a href={profile.resume} download><Download size={19}/> Résumé</a></div></div></div></Reveal></div></section>
    </main>

    <footer className="footer wrap"><a href="#home" className="footer-name">Sreenivasulu Dasari<span>© {new Date().getFullYear()}</span></a><p>Built with curiosity. Made to keep evolving.</p><button className="motion-toggle" onClick={() => setManualPause(!manualPause)} disabled={Boolean(reducedMotion)} aria-pressed={paused} aria-label={reducedMotion ? 'Reduced motion enabled by your device' : manualPause ? 'Resume animations' : 'Pause animations'}>{paused ? <Play size={14}/> : <Pause size={14}/>} {reducedMotion ? 'Reduced motion' : manualPause ? 'Motion off' : 'Motion on'}</button></footer>
    {selected && <ProjectDialog key={selected.id} project={selected} paused={paused} onClose={() => setSelected(null)}/>}
  </MotionConfig>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
