import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import './HeroHeadline.css';

const entrances = [
  { x: '0em', y: '-1.1em', rotate: 90 },
  { x: '0em', y: '1.1em', rotate: -180 },
  { x: '-0.85em', y: '-0.3em', rotate: -90 },
  { x: '0.85em', y: '0.3em', rotate: 180 },
  { x: '-0.55em', y: '-0.7em', rotate: -45 },
  { x: '0.55em', y: '0.7em', rotate: 135 },
];
const landed = { x: '0em', y: '0em', rotate: 0, scale: 1, opacity: 1 };
const lastLetter = 'Buildingthingsthatthink.'.length - 1;

export default function HeroHeadline({ active = false, paused = false, onComplete, headlineRef }) {
  const [phase, setPhase] = useState('idle');
  const notified = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  function complete() {
    if (notified.current) return;
    notified.current = true;
    setPhase('done');
    onCompleteRef.current?.();
  }

  useEffect(() => {
    if (paused) complete();
    else if (active) setPhase(current => current === 'idle' ? 'running' : current);
  }, [active, paused]);

  const pose = paused || phase === 'done' ? 'settled' : phase === 'running' ? 'visible' : 'hidden';
  let nextLetter = 0;
  function letters(text) {
    return Array.from(text, letter => {
      const index = nextLetter++;
      return <motion.span
        key={index}
        className="hero-headline-letter"
        initial={false}
        animate={pose}
        variants={{
          hidden: { ...entrances[index % entrances.length], opacity: 0, scale: 0.84, transition: { duration: 0, delay: 0 } },
          visible: { ...landed, transition: { duration: 0.66, delay: index * 0.027, ease: [0.22, 1, 0.36, 1] } },
          settled: { ...landed, transition: { duration: 0, delay: 0 } },
        }}
        onAnimationComplete={index === lastLetter ? definition => { if (definition === 'visible') complete(); } : undefined}
      >{letter}</motion.span>;
    });
  }

  return <h1
    ref={headlineRef}
    className="hero-headline"
    aria-label="Building things that think."
    data-running={!paused && phase === 'running'}
  >
    <span aria-hidden="true">
      <span className="hero-headline-word">{letters('Building')}</span>{' '}
      <span className="hero-headline-word">{letters('things')}</span><br/>
      <span className="hero-headline-word">{letters('that')}</span>{' '}
      <span className="hero-think hero-headline-word">{letters('think')}<span className="lime-period">{letters('.')}</span></span>
    </span>
  </h1>;
}
