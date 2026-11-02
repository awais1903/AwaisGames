import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Shield,
  Zap,
  Flame,
  TreePine,
  Crosshair,
  Volume2,
  VolumeX,
  FastForward,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

interface Props {
  onComplete?: () => void;
}

interface GameTip {
  category: string;
  categoryColor: string;
  iconType: 'MODERN' | 'FANTASY' | 'HYBRID' | 'COMMAND';
  title: string;
  tip: string;
}

const GAME_TIPS: GameTip[] = [
  {
    category: 'MODERN COMBAT DOCTRINE',
    categoryColor: '#38bdf8',
    iconType: 'MODERN',
    title: 'BALLISTIC RANGE SUPERIORITY',
    tip: 'Main Battle Tanks and BMPT Terminators deal immense kinetic damage from afar. Pair them with sniper escorts to guard flanks against elven infiltrators.',
  },
  {
    category: 'ARCANE COVENANT',
    categoryColor: '#c084fc',
    iconType: 'FANTASY',
    title: 'WORLD TREE LEY-LINE SHIELDS',
    tip: 'Ancient Druids and High Mages channel Ley-Line barriers. Destroy magical conduits first to disrupt frontline Paladin invulnerability.',
  },
  {
    category: 'REVERSE ENGINEERING',
    categoryColor: '#4ade80',
    iconType: 'HYBRID',
    title: 'CAPTURE & HYBRID SYNTHESIS',
    tip: 'Recover damaged enemy units from the field to unlock experimental hybrid weapons—like mana-shielded tanks and runic auto-cannons.',
  },
  {
    category: 'AIRSPACE CONTROL',
    categoryColor: '#facc15',
    iconType: 'MODERN',
    title: 'SURFACE-TO-AIR PROTOCOLS',
    tip: 'Ancient Dragons boast devastating aerial flame breath. Deploy Anti-Air radar missile batteries to engage dragons beyond their visual flame range.',
  },
  {
    category: 'ANCIENT BEAST MASTERY',
    categoryColor: '#f43f5e',
    iconType: 'FANTASY',
    title: 'DRAGON FLAME DIVE',
    tip: 'Dragons can bypass kinetic defensive barricades by soaring high, unleashing scorched-earth infernos directly onto artillery emplacements.',
  },
  {
    category: 'TACTICAL COMMAND',
    categoryColor: '#38bdf8',
    iconType: 'COMMAND',
    title: 'CUSTOM HUD & 3D CONTROLS',
    tip: 'Open the 3D Commander Lobby from the main menu to freely reposition your combat buttons, swap skins, and inspect all articulated poly models.',
  },
];

const PRELOAD_ASSETS = [
  './assets/IMG-20261102-WA0004_cf33fbdb.jpg',
  './assets/IMG-20261102-WA0003_0b6d6930.jpg',
  './assets/IMG-20261102-WA0001_a89a6db9.jpg',
  './assets/IMG-20261102-WA0007_a7a0a521.jpg',
  './assets/IMG-20261102-WA0008_ae1edaa7.jpg',
  './assets/IMG-20261102-WA0009_b3bf3bee.jpg',
];

export const CinematicLoadingScreen: React.FC<Props> = ({ onComplete }) => {
  const { isSoundEnabled, toggleSound, setScreen } = useRealmsAtWarStore();
  const [progress, setProgress] = useState(0);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [tipFade, setTipFade] = useState(true);
  const [stageName, setStageName] = useState('ALLOCATING MEMORY');
  const [statusDetail, setStatusDetail] = useState('Initializing War Engine & Audio Synth...');
  const [isReady, setIsReady] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasTriggeredCompleteRef = useRef(false);

  // SVG circular geometry
  const radius = 68;
  const strokeWidth = 8;
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);
  const strokeDashoffset = useMemo(
    () => circumference - (Math.min(100, Math.max(0, progress)) / 100) * circumference,
    [circumference, progress]
  );

  // Background asset preloading
  useEffect(() => {
    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Ambient dual-faction particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      fade: number;
    }

    const particles: Particle[] = [];
    const count = 40;

    for (let i = 0; i < count; i++) {
      const isModern = Math.random() < 0.5;
      particles.push({
        x: isModern ? Math.random() * (width * 0.45) : width * 0.55 + Math.random() * (width * 0.45),
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.5 - Math.random() * 0.9,
        size: Math.random() * 2.2 + 0.8,
        color: isModern ? '#38bdf8' : '#c084fc',
        alpha: Math.random() * 0.6 + 0.3,
        fade: 0.004 + Math.random() * 0.006,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.fade;

        if (p.alpha <= 0 || p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() < 0.5 ? Math.random() * (width * 0.45) : width * 0.55 + Math.random() * (width * 0.45);
          p.alpha = Math.random() * 0.6 + 0.3;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Dynamic game-tip rotation with smooth cross-fade
  useEffect(() => {
    const tipTimer = setInterval(() => {
      setTipFade(false);
      setTimeout(() => {
        setCurrentTipIndex((prev) => (prev + 1) % GAME_TIPS.length);
        setTipFade(true);
      }, 250);
    }, 2800);

    return () => clearInterval(tipTimer);
  }, []);

  // Smooth progress animation & asset initialization simulation
  useEffect(() => {
    let current = 0;
    const progressTimer = setInterval(() => {
      // Natural non-linear increments
      const step = current < 40 ? Math.floor(Math.random() * 6) + 4
        : current < 80 ? Math.floor(Math.random() * 4) + 3
        : Math.floor(Math.random() * 5) + 2;

      current = Math.min(100, current + step);
      setProgress(current);

      if (current < 25) {
        setStageName('SYSTEM BOOT');
        setStatusDetail('Calibrating Audio Matrix & Procedural Synthesizers...');
      } else if (current < 50) {
        setStageName('MODERN ARMORY');
        setStatusDetail('Arming Main Battle Tanks, Fighter Jets & Heavy Troops...');
      } else if (current < 75) {
        setStageName('FANTASY LEY-LINES');
        setStatusDetail('Synthesizing World Tree Magic & Dragon Flight Paths...');
      } else if (current < 95) {
        setStageName('3D MESH PIPELINE');
        setStatusDetail('Loading Articulated Poly Models & 60 FPS Kinematics...');
      } else if (current < 100) {
        setStageName('DIMENSIONAL GATE');
        setStatusDetail('Opening Dimensional Invasion Portal across Realities...');
      } else {
        setStageName('READY');
        setStatusDetail('Assets Initialized • Entering Realms at War...');
        setIsReady(true);
        clearInterval(progressTimer);

        // Once 100% is reached, hold briefly then trigger smooth fade-out
        setTimeout(() => {
          triggerSmoothFadeOut();
        }, 500);
      }
    }, 55);

    return () => clearInterval(progressTimer);
  }, []);

  const triggerSmoothFadeOut = () => {
    if (hasTriggeredCompleteRef.current) return;
    hasTriggeredCompleteRef.current = true;

    try {
      rtsAudio.playChime();
    } catch {
      // Audio context might be restricted before first click
    }

    setIsFadingOut(true);

    // After fade-out animation completes (750ms), call onComplete
    setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else {
        setScreen('MAIN_MENU');
      }
    }, 750);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      rtsAudio.playUiClick();
    } catch {
      // ignore
    }
    triggerSmoothFadeOut();
  };

  const currentTip = GAME_TIPS[currentTipIndex];

  return (
    <div
      onClick={isReady ? triggerSmoothFadeOut : undefined}
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#020617',
        backgroundImage: `radial-gradient(circle at center, rgba(15,23,42,0.3) 0%, rgba(2,6,23,0.92) 100%), url('./assets/IMG-20261102-WA0004_cf33fbdb.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '18px 28px',
        color: '#f8fafc',
        userSelect: 'none',
        overflow: 'hidden',
        zIndex: 9999,
        // Smooth fade-out & scale transition
        opacity: isFadingOut ? 0 : 1,
        transform: isFadingOut ? 'scale(1.04)' : 'scale(1)',
        filter: isFadingOut ? 'blur(4px)' : 'none',
        transition: 'opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1), transform 0.75s ease-out, filter 0.75s ease-out',
        pointerEvents: isFadingOut ? 'none' : 'auto',
        cursor: isReady ? 'pointer' : 'default',
      }}
    >
      {/* Background Ambience Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Top Header Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'linear-gradient(180deg, rgba(2,6,23,0.8) 0%, rgba(2,6,23,0) 100%)',
        }}
      >
        {/* Left: Modern Faction Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              padding: '5px 12px',
              backgroundColor: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.6)',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Crosshair size={15} color="#38bdf8" />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#e0f2fe' }}>
              MODERN CIVILIZATION
            </span>
          </div>
          <span style={{ fontSize: '0.68rem', color: '#94a3b8', letterSpacing: '0.04em' }}>
            [MILITARY GRID ACTIVE]
          </span>
        </div>

        {/* Center: Realms at War Engine Badge */}
        <div
          style={{
            padding: '4px 16px',
            background: 'linear-gradient(90deg, rgba(56,189,248,0.15) 0%, rgba(250,204,21,0.2) 50%, rgba(192,132,252,0.15) 100%)',
            border: '1px solid rgba(250,204,21,0.4)',
            borderRadius: '20px',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#fef08a',
            textShadow: '0 0 10px rgba(250,204,21,0.5)',
          }}
        >
          ⚔️ REALMS AT WAR • INITIALIZING ASSETS ⚔️
        </div>

        {/* Right: Audio toggle & Skip button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            style={{
              background: 'rgba(15,23,42,0.85)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '6px',
              padding: '5px 10px',
              color: isSoundEnabled ? '#38bdf8' : '#94a3b8',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.72rem',
              fontWeight: 700,
            }}
            title="Toggle Sound"
          >
            {isSoundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{isSoundEnabled ? 'AUDIO ON' : 'MUTED'}</span>
          </button>

          <button
            onClick={handleSkip}
            style={{
              background: 'rgba(234, 179, 8, 0.15)',
              border: '1px solid rgba(234, 179, 8, 0.5)',
              borderRadius: '6px',
              padding: '5px 12px',
              color: '#fef08a',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            <span>SKIP</span>
            <FastForward size={13} />
          </button>

          <div
            style={{
              padding: '5px 12px',
              backgroundColor: 'rgba(192, 132, 252, 0.15)',
              border: '1px solid rgba(192, 132, 252, 0.6)',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <TreePine size={15} color="#c084fc" />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#f3e8ff' }}>
              FANTASY CIVILIZATION
            </span>
          </div>
        </div>
      </div>

      {/* Center Cinematic Section: Circular Progress Bar + Title */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 'auto 0',
          gap: '12px',
        }}
      >
        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontSize: '2.8rem',
              fontWeight: 950,
              letterSpacing: '0.14em',
              margin: '0 0 2px 0',
              textTransform: 'uppercase',
              background: 'linear-gradient(180deg, #ffffff 0%, #fef08a 35%, #eab308 65%, #ca8a04 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.95)) drop-shadow(0 0 30px rgba(234,179,8,0.45))',
              lineHeight: 1.1,
            }}
          >
            REALMS AT WAR
          </h1>
          <div
            style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              letterSpacing: '0.22em',
              color: '#e2e8f0',
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            MODERN CIVILIZATION <span style={{ color: '#ef4444' }}>VS.</span> FANTASY
          </div>
        </div>

        {/* Circular Progress Bar Component */}
        <div
          style={{
            position: 'relative',
            width: '180px',
            height: '180px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            style={{
              position: 'absolute',
              width: '190px',
              height: '190px',
              borderRadius: '50%',
              background: isReady
                ? 'radial-gradient(circle, rgba(74,222,128,0.25) 0%, rgba(0,0,0,0) 70%)'
                : 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(234,179,8,0.15) 50%, rgba(0,0,0,0) 75%)',
              filter: 'blur(10px)',
              pointerEvents: 'none',
              transition: 'background 0.5s ease',
            }}
          />

          {/* SVG Circular Progress Graphic */}
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            style={{
              transform: 'rotate(-90deg)',
              overflow: 'visible',
            }}
          >
            <defs>
              {/* Dual-Faction Glowing Gradient */}
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>

              {/* Ready Green Gradient */}
              <linearGradient id="readyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>

              {/* Drop Shadow Filter */}
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Decorative Outer Tech Ring (ticks) */}
            <circle
              cx="90"
              cy="90"
              r={radius + 12}
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            {/* Background Track Circle */}
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="rgba(15, 23, 42, 0.75)"
              stroke="rgba(30, 41, 59, 0.9)"
              strokeWidth={strokeWidth}
            />

            {/* Active Animated Progress Arc */}
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke={isReady ? 'url(#readyGradient)' : 'url(#progressGradient)'}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              filter="url(#glow)"
              style={{
                transition: 'stroke-dashoffset 0.15s ease-out, stroke 0.4s ease',
              }}
            />

            {/* Inner Decorative Accent Ring */}
            <circle
              cx="90"
              cy="90"
              r={radius - 12}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
          </svg>

          {/* Central Inside Content: Percentage & Status */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            {isReady ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  animation: 'pulse 1s infinite',
                }}
              >
                <CheckCircle2 size={32} color="#4ade80" />
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    letterSpacing: '0.1em',
                    color: '#4ade80',
                    marginTop: '4px',
                    textShadow: '0 0 10px rgba(74,222,128,0.7)',
                  }}
                >
                  READY
                </span>
              </div>
            ) : (
              <>
                <div
                  style={{
                    fontSize: '2.1rem',
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    color: '#f8fafc',
                    fontVariantNumeric: 'tabular-nums',
                    textShadow: '0 0 12px rgba(250,204,21,0.6)',
                    lineHeight: 1,
                  }}
                >
                  {progress}%
                </div>
                <div
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#94a3b8',
                    marginTop: '3px',
                    textTransform: 'uppercase',
                  }}
                >
                  {stageName}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Detailed Loading Pipeline Description */}
        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: isReady ? '#4ade80' : '#cbd5e1',
            textShadow: '0 1px 4px rgba(0,0,0,0.8)',
            maxWidth: '520px',
            textAlign: 'center',
            minHeight: '20px',
          }}
        >
          {statusDetail}
        </div>
      </div>

      {/* Bottom Section: Dynamic Game-Tip Carousel */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '860px',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderLeft: `4px solid ${currentTip.categoryColor}`,
            borderRadius: '10px',
            padding: '10px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
            opacity: tipFade ? 1 : 0.2,
            transform: tipFade ? 'translateY(0)' : 'translateY(2px)',
            transition: 'opacity 0.25s ease, transform 0.25s ease',
          }}
        >
          {/* Tip Category Icon */}
          <div
            style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: `${currentTip.categoryColor}22`,
              border: `1px solid ${currentTip.categoryColor}55`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {currentTip.iconType === 'MODERN' && <Crosshair size={20} color={currentTip.categoryColor} />}
            {currentTip.iconType === 'FANTASY' && <Flame size={20} color={currentTip.categoryColor} />}
            {currentTip.iconType === 'HYBRID' && <Zap size={20} color={currentTip.categoryColor} />}
            {currentTip.iconType === 'COMMAND' && <Sparkles size={20} color={currentTip.categoryColor} />}
          </div>

          {/* Tip Details */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '2px',
              }}
            >
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  letterSpacing: '0.1em',
                  color: currentTip.categoryColor,
                }}
              >
                💡 {currentTip.category}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>•</span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  letterSpacing: '0.04em',
                }}
              >
                {currentTip.title}
              </span>
            </div>

            <div
              style={{
                fontSize: '0.8rem',
                color: '#cbd5e1',
                lineHeight: 1.35,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {currentTip.tip}
            </div>
          </div>
        </div>

        {/* Bottom Helper Footer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '8px',
            fontSize: '0.7rem',
            color: isReady ? '#4ade80' : '#64748b',
            letterSpacing: '0.06em',
            fontWeight: 600,
          }}
        >
          {isReady
            ? '✨ INITIALIZATION COMPLETE — TAP ANYWHERE OR WAIT TO ENTER'
            : 'ASSETS INITIALIZING IN REAL TIME • LOCKED TO HORIZONTAL VIEW'}
        </div>
      </div>
    </div>
  );
};
