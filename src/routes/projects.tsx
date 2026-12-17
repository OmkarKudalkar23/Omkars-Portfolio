import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { type ReactElement, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Menu, Asterisk } from 'lucide-react';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { omkar } from '@/lib/data';
import './projects-mobile.css';

export const Route = createFileRoute('/projects')({ component: ProjectsPage });

// ─── SVG Visuals ────────────────────────────────────────────────────────────

function NolanVisual() {
  // Graph network: 6 nodes connected by lines with animated data flow dot
  const nodes = [
    { cx: 150, cy: 125, r: 20, label: 'Story Input', main: true },
    { cx: 75,  cy: 75,  r: 14, label: 'Agent Orchestrator', main: false },
    { cx: 230, cy: 70,  r: 14, label: 'Comic', main: false },
    { cx: 240, cy: 165, r: 14, label: 'Voice', main: false },
    { cx: 75,  cy: 175, r: 14, label: 'Image', main: false },
    { cx: 150, cy: 215, r: 12, label: 'Story', main: false },
  ];
  const edges = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 5],
  ];
  const delays = ['0s', '0.6s', '1.2s', '1.8s', '0.3s', '0.9s'];

  return (
    <svg
      viewBox="0 0 300 250"
      style={{ width: '100%', height: '100%' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="nolan-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a0d2e" />
          <stop offset="100%" stopColor="#080809" />
        </radialGradient>
      </defs>
      <rect width="300" height="250" fill="url(#nolan-bg)" />

      {/* Edges */}
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          stroke="rgba(192,132,252,0.3)"
          strokeWidth="1"
        />
      ))}

      {/* Animated data-flow dot along main→orchestrator edge */}
      <circle r="3" fill="#c084fc" opacity="0.9">
        <animateMotion
          dur="2.5s"
          repeatCount="indefinite"
          path={`M ${nodes[0].cx} ${nodes[0].cy} L ${nodes[1].cx} ${nodes[1].cy}`}
        />
      </circle>
      {/* Another dot main→comic */}
      <circle r="2.5" fill="#c084fc" opacity="0.7">
        <animateMotion
          dur="3s"
          repeatCount="indefinite"
          begin="1s"
          path={`M ${nodes[0].cx} ${nodes[0].cy} L ${nodes[2].cx} ${nodes[2].cy}`}
        />
      </circle>

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle
            cx={n.cx} cy={n.cy} r={n.r}
            fill={n.main ? 'rgba(192,132,252,0.18)' : 'rgba(192,132,252,0.08)'}
            stroke="#c084fc"
            strokeWidth={n.main ? 1.5 : 1}
          >
            <animate
              attributeName="r"
              values={`${n.r};${n.r + 2};${n.r}`}
              dur="3s"
              begin={delays[i]}
              repeatCount="indefinite"
            />
          </circle>
          <text
            x={n.cx}
            y={n.cy + n.r + 10}
            textAnchor="middle"
            fill="rgba(192,132,252,0.7)"
            fontSize="8"
            fontFamily="'Geist Mono', monospace"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FinverseVisual() {
  return (
    <svg
      viewBox="0 0 300 250"
      style={{ width: '100%', height: '100%' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="finverse-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a1f17" />
          <stop offset="100%" stopColor="#080809" />
        </radialGradient>
      </defs>
      <rect width="300" height="250" fill="url(#finverse-bg)" />

      {/* Outer dashed ring */}
      <circle
        cx="150" cy="125" r="90"
        stroke="#34d399" strokeWidth="1"
        strokeDasharray="4 6"
        fill="none"
        opacity="0.4"
      />
      {/* Inner solid ring */}
      <circle
        cx="150" cy="125" r="60"
        stroke="#34d399" strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />

      {/* Offline label top-right */}
      <text x="248" y="26" fill="#34d399" fontSize="8" fontFamily="'Geist Mono', monospace" opacity="0.8">✕ offline</text>

      {/* Sync arrows (rotating group) */}
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 150 125"
          to="360 150 125"
          dur="4s"
          repeatCount="indefinite"
        />
        {/* Two arc arrows forming a sync symbol */}
        <path
          d="M 135 105 A 22 22 0 1 1 165 105"
          stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round"
        />
        <path
          d="M 165 145 A 22 22 0 1 1 135 145"
          stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round"
        />
        {/* Arrow heads */}
        <polygon points="133,108 127,100 141,103" fill="#34d399" />
        <polygon points="167,142 173,150 159,147" fill="#34d399" />
      </g>

      {/* Synced label */}
      <text x="150" y="232" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="'Geist Mono', monospace" opacity="0.7">synced</text>

      {/* 3 orbiting data dots along outer ring */}
      {[0, 1, 2].map((i) => (
        <circle key={i} r="4" fill="#34d399" opacity="0.8">
          <animateMotion
            dur="5s"
            begin={`${i * 1.67}s`}
            repeatCount="indefinite"
            path="M 150 35 A 90 90 0 1 1 149.99 35"
          />
        </circle>
      ))}
    </svg>
  );
}

function HealthSyncVisual() {
  // Hospital ops dashboard: ECG pulse, bed occupancy bars, live agent alert
  return (
    <svg
      viewBox="0 0 300 250"
      style={{ width: '100%', height: '100%' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="healthsync-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a1f1a" />
          <stop offset="100%" stopColor="#080809" />
        </radialGradient>
        <linearGradient id="ecg-glow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="300" height="250" fill="url(#healthsync-bg)" />

      {/* Grid backdrop */}
      <g stroke="rgba(34,197,94,0.07)" strokeWidth="1">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v${i}`} x1={30 + i * 40} y1="40" x2={30 + i * 40} y2="210" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="30" y1={40 + i * 42.5} x2="270" y2={40 + i * 42.5} />
        ))}
      </g>

      {/* Bed occupancy bars */}
      {[
        { x: 70, h: 60, label: 'ICU' },
        { x: 115, h: 85, label: 'ER' },
        { x: 160, h: 45, label: 'GEN' },
        { x: 205, h: 95, label: 'OBS' },
      ].map((bar, i) => (
        <g key={i}>
          <rect
            x={bar.x}
            y={215 - bar.h}
            width="22"
            height={bar.h}
            rx="3"
            fill="rgba(34,197,94,0.16)"
            stroke="#22c55e"
            strokeWidth="1"
          >
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </rect>
          <text x={bar.x + 11} y="232" textAnchor="middle" fill="rgba(34,197,94,0.7)" fontSize="8" fontFamily="'Geist Mono', monospace">
            {bar.label}
          </text>
        </g>
      ))}

      {/* ECG heartbeat line */}
      <polyline
        points="30,125 60,125 70,125 78,98 86,150 94,125 120,125 128,105 136,142 144,125 175,125 183,100 191,148 199,125 270,125"
        fill="none"
        stroke="url(#ecg-glow)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <animate attributeName="stroke-dashoffset" from="0" to="-480" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="240 480;240 480" dur="2.2s" repeatCount="indefinite" />
      </polyline>

      {/* Live pulse dot */}
      <circle cx="150" cy="125" r="3" fill="#22c55e">
        <animate attributeName="r" values="2;4;2" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite" />
      </circle>

      {/* Agent alert chip */}
      <g>
        <rect x="105" y="22" width="90" height="16" rx="8" fill="rgba(34,197,94,0.12)" stroke="rgba(34,197,94,0.35)" strokeWidth="1" />
        <text x="150" y="33" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="'Geist Mono', monospace" letterSpacing="0.05em">
          AGENT: BED 214 FREE
        </text>
      </g>
    </svg>
  );
}

function SignSyncVisual() {
  const [activeGif, setActiveGif] = useState(0);
  const gifs = ['/sign1.gif', '/sign2.gif'];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveGif(prev => (prev + 1) % gifs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [gifs.length]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      background: '#0a1525',
      overflow: 'hidden'
    }}>
      <AnimatePresence initial={false}>
        <motion.img
          key={activeGif}
          src={gifs[activeGif]}
          alt={`Sign translation ${activeGif + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </AnimatePresence>
    </div>
  );
}

const PROJECT_VISUALS: Record<string, () => ReactElement> = {
  nolan: NolanVisual,
  finverse: FinverseVisual,
  signsync: SignSyncVisual,
  healthsync: HealthSyncVisual,
};

const MOBILE_PROJECT_VIDEO_SOURCES: Record<string, string> = {};
const MOBILE_PROJECT_POSTERS: Record<string, string> = {
  nolan: '/videos/nolan-ai-studio-poster.jpg',
  finverse: '/videos/finverse-poster.jpg',
  signsync: '/videos/signsync-poster.jpg',
  healthsync: '/videos/healthsync-poster.jpg',
};
const MOBILE_SCENE_VIDEO = '';
const MOBILE_PROJECTS = [
  omkar.projects.find((project) => project.id === 'finverse')!,
  omkar.projects.find((project) => project.id === 'nolan')!,
  omkar.projects.find((project) => project.id === 'signsync')!,
  omkar.projects.find((project) => project.id === 'healthsync')!,
];

function projectHref(projectId: string) {
  if (projectId === 'nolan') return '/projects/nolan-studio';
  if (projectId === 'finverse') return '/projects/finverse';
  return omkar.projects.find((project) => project.id === projectId)?.github ?? '/projects';
}

function MobileProjectsScene() {
  const navigate = useNavigate();
  const sceneRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const backgroundVideoRef = useRef<HTMLVideoElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardTrackRef = useRef<HTMLDivElement>(null);
  const activeCardVideoRef = useRef<HTMLVideoElement>(null);
  const currentPositionRef = useRef(1);
  const targetPositionRef = useRef(1);
  const sensorTiltRef = useRef({ x: 0, y: 0 });
  const smoothedTiltRef = useRef({ x: 0, y: 0 });
  const sensorNeutralRef = useRef<{ gamma: number; beta: number } | null>(null);
  const latestOrientationRef = useRef<{ gamma: number; beta: number } | null>(null);
  const lastMotionAtRef = useRef(0);
  const hasSnappedRef = useRef(true);
  const frameRef = useRef(0);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);
  const activeIndexRef = useRef(1);
  const [activeIndex, setActiveIndex] = useState(1);
  const [hasEntered, setHasEntered] = useState(false);
  const [motionPermission, setMotionPermission] = useState<'checking' | 'required' | 'enabled' | 'denied' | 'unavailable'>('checking');
  const [sectionVisible, setSectionVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const projects = MOBILE_PROJECTS;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const section = sceneRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setSectionVisible(isMobile && entry.isIntersecting), { threshold: 0.05 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [isMobile]);

  useEffect(() => {
    const section = sceneRef.current;
    if (!section || !isMobile || reducedMotion) return;
    let running = false;
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    const renderFrame = () => {
      if (!running) return;
      smoothedTiltRef.current.x += (sensorTiltRef.current.x - smoothedTiltRef.current.x) * 0.075;
      smoothedTiltRef.current.y += (sensorTiltRef.current.y - smoothedTiltRef.current.y) * 0.075;
      currentPositionRef.current += (targetPositionRef.current - currentPositionRef.current) * 0.09;

      const x = smoothedTiltRef.current.x;
      const y = smoothedTiltRef.current.y;
      const position = clamp(currentPositionRef.current + x * 1.25, 0, projects.length - 1);
      backgroundRef.current?.style.setProperty('transform', `translate3d(${x * -18}px, ${y * -11}px, 0) scale(1.3)`);
      section.style.setProperty('--mobile-tilt-x', `${y * -2.8}deg`);
      section.style.setProperty('--mobile-tilt-y', `${x * 7}deg`);
      introRef.current?.style.setProperty('--intro-tilt-x', `${y * -3}deg`);
      introRef.current?.style.setProperty('--intro-tilt-y', `${x * 5}deg`);

      cardTrackRef.current?.querySelectorAll<HTMLElement>('[data-project-card]').forEach((card) => {
        const index = Number(card.dataset.projectCard);
        const delta = index - position;
        const distance = Math.abs(delta);
        card.style.transform = `translate3d(calc(-50% + ${delta * 63}vw), calc(-50% + ${Math.min(distance, 2) * 13}px), ${-distance * 145}px) rotateY(${-delta * 20}deg) scale(${1 - Math.min(distance, 2) * 0.14})`;
        card.style.opacity = String(Math.max(0.18, 1 - distance * 0.38));
        card.style.filter = `brightness(${Math.max(0.38, 1 - distance * 0.3)}) blur(${Math.max(0, distance - 0.75) * 0.65}px)`;
        card.style.zIndex = String(10 - Math.round(distance * 2));
        card.style.setProperty('--card-depth-shift', `${-x * (index % 2 ? 9 : 5)}px`);
      });

      const latest = latestOrientationRef.current;
      if (latest && performance.now() - lastMotionAtRef.current > 850 && !hasSnappedRef.current) {
        const snappedIndex = clamp(Math.round(activeIndexRef.current + smoothedTiltRef.current.x * 1.25), 0, projects.length - 1);
        if (snappedIndex !== activeIndexRef.current) {
          activeIndexRef.current = snappedIndex;
          setActiveIndex(snappedIndex);
        }
        targetPositionRef.current = snappedIndex;
        sensorNeutralRef.current = latest;
        sensorTiltRef.current = { x: 0, y: 0 };
        hasSnappedRef.current = true;
      }
      frameRef.current = requestAnimationFrame(renderFrame);
    };
    const start = () => {
      if (running) return;
      running = true;
      frameRef.current = requestAnimationFrame(renderFrame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frameRef.current);
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    }, { threshold: 0.02 });
    visibilityObserver.observe(section);
    if (sectionVisible) start();
    return () => {
      stop();
      visibilityObserver.disconnect();
    };
  }, [isMobile, projects.length, reducedMotion, sectionVisible]);

  const readOrientation = (event: DeviceOrientationEvent) => {
    if (event.gamma === null || event.beta === null) return;
    const reading = { gamma: event.gamma, beta: event.beta };
    if (!sensorNeutralRef.current) sensorNeutralRef.current = reading;
    latestOrientationRef.current = reading;
    const gammaDelta = Math.max(-25, Math.min(25, reading.gamma - sensorNeutralRef.current.gamma));
    const betaDelta = Math.max(-25, Math.min(25, reading.beta - sensorNeutralRef.current.beta));
    sensorTiltRef.current = { x: gammaDelta / 25, y: betaDelta / 25 };
    lastMotionAtRef.current = performance.now();
    hasSnappedRef.current = false;
  };

  useEffect(() => {
    const orientationEvent = window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (reducedMotion || !isMobile || !sectionVisible || !('DeviceOrientationEvent' in window)) {
      setMotionPermission('unavailable');
      return;
    }
    if (typeof orientationEvent.requestPermission === 'function' && motionPermission !== 'enabled') {
      setMotionPermission('required');
      return;
    }
    window.addEventListener('deviceorientation', readOrientation, { passive: true });
    if (typeof orientationEvent.requestPermission !== 'function') setMotionPermission('enabled');
    const unavailableTimeout = window.setTimeout(() => {
      if (!latestOrientationRef.current) setMotionPermission('unavailable');
    }, 1800);
    return () => {
      window.removeEventListener('deviceorientation', readOrientation);
      window.clearTimeout(unavailableTimeout);
    };
  }, [isMobile, motionPermission, reducedMotion, sectionVisible]);

  useEffect(() => {
    if (!isMobile || !sectionVisible || reducedMotion) {
      backgroundVideoRef.current?.pause();
      activeCardVideoRef.current?.pause();
      return;
    }
    if (MOBILE_SCENE_VIDEO) void backgroundVideoRef.current?.play().catch(() => undefined);
    if (MOBILE_PROJECT_VIDEO_SOURCES[projects[activeIndex]?.id]) {
      void activeCardVideoRef.current?.play().catch(() => undefined);
    }
    return () => {
      backgroundVideoRef.current?.pause();
      activeCardVideoRef.current?.pause();
    };
  }, [activeIndex, isMobile, reducedMotion, sectionVisible]);

  const moveTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(projects.length - 1, index));
    activeIndexRef.current = nextIndex;
    targetPositionRef.current = nextIndex;
    setActiveIndex(nextIndex);
  };

  const openProject = (index: number) => {
    moveTo(index);
    setHasEntered(true);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (!pointerStartRef.current) return;
    const dx = event.clientX - pointerStartRef.current.x;
    const dy = event.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      sensorTiltRef.current.x = 0;
      smoothedTiltRef.current.x = 0;
      moveTo(activeIndexRef.current + (dx < 0 ? 1 : -1));
    }
  };

  const enableMotion = async () => {
    const orientationEvent = window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    try {
      const permission = await orientationEvent.requestPermission?.();
      if (permission !== 'granted') {
        setMotionPermission('denied');
        return;
      }
      setMotionPermission('enabled');
    } catch {
      setMotionPermission('denied');
    }
  };

  return (
    <section
      ref={sceneRef}
      className={`mobile-project-scene${reducedMotion ? ' is-reduced-motion' : ''}${!sectionVisible ? ' is-offscreen' : ''}`}
      aria-label="Selected projects"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartRef.current = null; }}
      onLostPointerCapture={() => { pointerStartRef.current = null; }}
    >
      <div ref={backgroundRef} className="mobile-project-backdrop" aria-hidden="true">
        {MOBILE_SCENE_VIDEO && (
          <video ref={backgroundVideoRef} className="mobile-project-background-video" src={MOBILE_SCENE_VIDEO} autoPlay muted loop playsInline preload="none" />
        )}
        <div className="mobile-project-stars" />
        <div className="mobile-project-nebula" />
      </div>
      <div className="mobile-project-shade" aria-hidden="true" />
      {!hasEntered && (
        <div ref={introRef} className="mobile-project-intro">
          <button className="mobile-project-choice is-nolan" onClick={() => openProject(1)}>Nolan AI Studio</button>
          <button className="mobile-project-choice is-finverse" onClick={() => openProject(0)}>Finverse</button>
          <h1>PROJECTS</h1>
          <button className="mobile-project-choice is-signsync" onClick={() => openProject(2)}>SignSync</button>
          <button className="mobile-project-choice is-healthsync" onClick={() => openProject(3)}>HealthSync</button>
        </div>
      )}
      {hasEntered && <header className="mobile-project-heading"><h1>Projects</h1><span>DRAG TO EXPLORE</span></header>}
      {hasEntered && <div ref={cardTrackRef} className="mobile-project-stage" onClickCapture={(event) => {
        if (didSwipeRef.current) {
          didSwipeRef.current = false;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (pointerStartRef.current) return;
        const card = (event.target as HTMLElement).closest<HTMLElement>('[data-project-card]');
        if (card) moveTo(Number(card.dataset.projectCard));
      }}>
        {projects.map((project, index) => {
          const Preview = PROJECT_VISUALS[project.id];
          const videoSrc = MOBILE_PROJECT_VIDEO_SOURCES[project.id];
          const isActive = index === activeIndex;
          const href = projectHref(project.id);
          return (
            <article
              key={project.id}
              data-project-card={index}
              className={`mobile-project-card${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <div className="mobile-project-card-top"><span>{project.index}</span><span>{project.date}</span></div>
              <div className="mobile-project-preview">
                {videoSrc && isActive ? (
                  <video ref={activeCardVideoRef} src={videoSrc} autoPlay muted loop playsInline preload="none" poster={MOBILE_PROJECT_POSTERS[project.id]} />
                ) : Preview ? (
                  <Preview />
                ) : null}
                {!videoSrc && <span className="mobile-video-placeholder">VIDEO PREVIEW · ADD ASSET</span>}
              </div>
              <div className="mobile-project-card-copy">
                <h2>{project.name}</h2>
                <p>{project.tagline}</p>
                <div className="mobile-project-tech" aria-label="Technology stack">
                  {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <a className="mobile-project-link" href={href} target={project.id === 'nolan' || project.id === 'finverse' ? undefined : '_blank'} rel={project.id === 'nolan' || project.id === 'finverse' ? undefined : 'noreferrer'} onClick={(event) => {
                  if (project.id === 'nolan' || project.id === 'finverse') {
                    event.preventDefault();
                    navigate({ to: href });
                  }
                }}>
                  {project.id === 'nolan' || project.id === 'finverse' ? 'OPEN CASE STUDY' : 'GITHUB PROFILE'}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>}
      {(hasEntered || motionPermission === 'required') && <div className={`mobile-project-controls${!hasEntered ? ' is-intro-controls' : ''}`}>
        {hasEntered && <div className="mobile-project-pagination" aria-label={`Project ${activeIndex + 1} of ${projects.length}`}>
          {projects.map((project, index) => (
            <button key={project.id} className={index === activeIndex ? 'is-active' : ''} onClick={() => moveTo(index)} aria-label={`Show ${project.name}`} aria-current={index === activeIndex ? 'true' : undefined} />
          ))}
        </div>}
        {motionPermission === 'required' && <button className="mobile-motion-button" onClick={() => void enableMotion()}>Enable motion</button>}
        {hasEntered && motionPermission === 'denied' && <span className="mobile-motion-hint">Motion off · swipe to explore</span>}
        {hasEntered && motionPermission === 'unavailable' && !reducedMotion && <span className="mobile-motion-hint">Swipe to explore</span>}
        {hasEntered && reducedMotion && <span className="mobile-motion-hint">Swipe to explore</span>}
      </div>}
      <div className="mobile-tilt-tag"><span aria-hidden="true">↔</span> SLIDE YOUR PHONE TO VIEW PROJECTS</div>
    </section>
  );
}

function ProjectsPage() {
  const navigate = useNavigate();
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(true);

  useEffect(() => {
    setIsPointerFine(window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointerFine) return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const Visual = hoveredProjectId ? PROJECT_VISUALS[hoveredProjectId] : null;

  return (
    <div 
      className="projects-route"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => isPointerFine && setIsCursorVisible(true)}
      onMouseLeave={() => setIsCursorVisible(false)}
      style={{
        minHeight: '100vh',
        background: '#0a0a0a',
        color: '#f2f2f3',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'auto'
      }}
    >
      <MobileProjectsScene />
      <div className="projects-desktop">
      {/* Background Dots */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none', backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <Sidebar />

      {/* Sidebar Email */}
      <div className="sidebar-email-indicator" style={{ position: 'fixed', left: 24, top: '50%', transform: 'translateY(-50%) rotate(-90deg)', transformOrigin: 'left center', fontSize: 11, fontFamily: "'Geist Mono', monospace", color: '#505058', letterSpacing: '0.1em', pointerEvents: 'none', zIndex: 10 }}>
        omkarkudalkar23@gmail.com
      </div>

      {/* Header */}
      <header className="flex justify-between px-6 py-6 md:px-12 md:py-8 relative z-10">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Asterisk size={24} color="#a0a0a8" />
          </motion.div>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em' }}>SELECTED PROJECTS</span>
        </div>
        <Menu size={20} />
      </header>

      {/* Main List */}
      <main className="max-w-[1000px] mx-auto mt-12 md:mt-20 px-6 md:px-12 pb-24 relative z-10">
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          {omkar.projects.map((p) => {
            const isHovered = hoveredProjectId === p.id;
            const isAnyHovered = hoveredProjectId !== null;

            return (
              <motion.div
                key={p.id}
                tabIndex={0}
                onMouseEnter={() => setHoveredProjectId(p.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                onFocus={() => setHoveredProjectId(p.id)}
                onBlur={() => setHoveredProjectId(null)}
                onClick={() => navigate({ to: p.id === 'nolan' ? '/projects/nolan-studio' : p.id === 'finverse' ? '/projects/finverse' : '/projects' })}
                className="py-8 md:py-12 flex items-center w-full relative outline-none border-b border-[rgba(255,255,255,0.1)] transition-opacity duration-300"
                style={{
                  cursor: isPointerFine ? 'none' : 'pointer',
                  opacity: isAnyHovered ? (isHovered ? 1 : 0.3) : 1,
                }}
              >
                {/* Top Highlight Border */}
                <div style={{
                  position: 'absolute',
                  top: -1, // Overlay exactly on the border
                  left: 0,
                  right: 0,
                  height: 1,
                  background: 'rgba(255,255,255,0.5)',
                  opacity: isHovered ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 2,
                }} />
                {/* Bottom Highlight Border */}
                <div style={{
                  position: 'absolute',
                  bottom: -1, // Overlay exactly on the border
                  left: 0,
                  right: 0,
                  height: 1,
                  background: 'rgba(255,255,255,0.5)',
                  opacity: isHovered ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 2,
                }} />
                <div className="w-12 md:w-20 text-xs md:text-sm text-[#505058] font-mono flex-shrink-0">
                  _{p.index}.
                </div>
                <div>
                  <div style={{ position: 'relative', margin: '0 0 12px' }}>
                    <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, margin: 0, fontFamily: "'Geist', sans-serif", letterSpacing: '-0.03em', color: '#666' }}>
                      {p.name}
                    </h2>
                    <motion.h2
                      initial={false}
                      animate={{ clipPath: isHovered ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: 700,
                        margin: 0,
                        fontFamily: "'Geist', sans-serif",
                        letterSpacing: '-0.03em',
                        color: p.accent,
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {p.name}
                    </motion.h2>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12, fontFamily: "'Geist Mono', monospace", color: '#a0a0a8', flexWrap: 'wrap' }}>
                    {p.tech.map((t, i) => (
                      <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
                        {i > 0 && <span style={{ margin: '0 12px', color: '#505058' }}>•</span>}
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Thumbnail Preview */}
      <AnimatePresence>
        {isPointerFine && hoveredProjectId && Visual && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: '15%',
              right: '-5%', // Peeking off screen
              width: 440,
              height: 330,
              borderRadius: 24,
              overflow: 'hidden',
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              zIndex: 5,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Visual />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Cursor */}
      {isPointerFine && (
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: 150,
            height: 150,
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            pointerEvents: 'none',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isCursorVisible && hoveredProjectId ? 1 : 0,
            transition: 'opacity 0.2s ease',
          }}
        >
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'white',
            mixBlendMode: 'difference',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{ width: 6, height: 6, background: 'black', borderRadius: '50%' }} />
            {hoveredProjectId && (
               <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ position: 'absolute', color: 'black', fontSize: 10, fontFamily: "'Geist Mono', monospace", fontWeight: 700, letterSpacing: '0.1em' }}
               >
                 VIEW
               </motion.div>
            )}
          </div>
        </motion.div>
      )}
      </div>
    </div>
  );
}
