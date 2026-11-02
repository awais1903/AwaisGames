import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../state/useGameStore';
import { build3DCharacter, ArticulatedCharacter } from '../game/entities/Character3DBuilder';
import { soundSynth } from '../game/audio/SoundSynth';
import {
  Play,
  Shield,
  Zap,
  Award,
  FastForward,
  RotateCcw,
  Sparkles,
  Flame,
  Crosshair,
  User,
} from 'lucide-react';

export const Lobby3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { heroes, stats, setActiveHero } = useGameStore();

  const [currentAction, setCurrentAction] = useState<
    'IDLE' | 'WALK' | 'RUN' | 'ATTACK' | 'BLOCK' | 'DASH' | 'VICTORY' | 'SPECIAL'
  >('IDLE');
  const [fps, setFps] = useState<number>(60);
  const [selectedFactionFilter, setSelectedFactionFilter] = useState<'ALL' | 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION'>('ALL');

  const activeHero = heroes.find((h) => h.id === stats.activeCharacterId) || heroes[0];

  const charRef = useRef<ArticulatedCharacter | null>(null);
  const actionRef = useRef(currentAction);
  actionRef.current = currentAction;

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene & Antialiased Renderer
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Camera setup with cinematic Free Fire FOV
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.45, 4.4);
    camera.lookAt(0, 1.15, 0);

    // 3. Studio Stage Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Faction-reactive rim lights
    const isModern = activeHero.faction === 'MODERN_HUMAN';
    const rimColorLeft = isModern ? 0x06b6d4 : 0xa855f7;
    const rimColorRight = isModern ? 0x38bdf8 : 0xef4444;

    const rimLight1 = new THREE.PointLight(rimColorLeft, 3.0, 9);
    rimLight1.position.set(-3.2, 2.2, -2.5);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(rimColorRight, 3.0, 9);
    rimLight2.position.set(3.2, 2.2, -2.5);
    scene.add(rimLight2);

    // 4. Circular Futuristic Showcase Stage
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const stageGeo = new THREE.CylinderGeometry(1.85, 2.15, 0.35, 48);
    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.35,
      metalness: 0.85,
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.position.y = -0.18;
    stage.receiveShadow = true;
    stageGroup.add(stage);

    // Glowing stage neon perimeter rings
    const ringGeo = new THREE.TorusGeometry(1.9, 0.04, 16, 64);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: isModern ? 0x38bdf8 : 0xc084fc });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.01;
    stageGroup.add(ring);

    // Center holographic beacon
    const beaconGeo = new THREE.CircleGeometry(1.25, 48);
    beaconGeo.rotateX(-Math.PI / 2);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: isModern ? 0x38bdf8 : 0xa855f7,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.y = 0.02;
    stageGroup.add(beacon);

    // Floating particles
    const particleCount = 45;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.6 + Math.random() * 1.3;
      pPos[i * 3] = Math.cos(angle) * radius;
      pPos[i * 3 + 1] = Math.random() * 2.8;
      pPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: isModern ? 0x38bdf8 : 0xe879f9,
      size: 0.07,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    stageGroup.add(particles);

    // 5. Build High-Poly Character from Catalog
    const char = build3DCharacter(activeHero.modelType || 'RIFLEMAN', activeHero.armorColor);
    scene.add(char.root);
    charRef.current = char;

    // 6. Interactive 360 Drag-to-Rotate & Zoom
    let isDragging = false;
    let previousX = 0;
    let targetRotationY = 0;
    let cameraZ = 4.4;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      previousX = clientX;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const deltaX = clientX - previousX;
      previousX = clientX;
      targetRotationY += deltaX * 0.012;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      cameraZ = Math.min(6.5, Math.max(2.8, cameraZ + e.deltaY * 0.003));
      camera.position.z = cameraZ;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('wheel', onWheel, { passive: true });

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 7. Render Loop (60 FPS Smooth)
    let animId = 0;
    let clock = new THREE.Clock();
    let frameCount = 0;
    let lastFpsUpdate = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      // FPS calculation
      frameCount++;
      const now = performance.now();
      if (now - lastFpsUpdate >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastFpsUpdate)));
        frameCount = 0;
        lastFpsUpdate = now;
      }

      // Smooth auto-rotation when user is not touching
      if (!isDragging) {
        targetRotationY += 0.0025;
      }
      char.root.rotation.y = THREE.MathUtils.lerp(char.root.rotation.y, targetRotationY, 0.1);

      // Perform silky smooth procedural joint animation
      char.updateAnimation(actionRef.current, dt, elapsedTime);

      // Animate pedestal particles
      const posAttr = particles.geometry.getAttribute('position') as THREE.BufferAttribute;
      const pArray = posAttr.array as Float32Array;
      for (let i = 1; i < pArray.length; i += 3) {
        pArray[i] += 0.006;
        if (pArray[i] > 2.8) pArray[i] = 0.05;
      }
      posAttr.needsUpdate = true;
      ring.rotation.z += 0.008;

      renderer.render(scene, camera);
    };
    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      charRef.current = null;
    };
  }, [activeHero]);

  const handleActionClick = (action: typeof currentAction) => {
    setCurrentAction(action);
    if (action === 'ATTACK') soundSynth.swordSwing();
    else if (action === 'BLOCK') soundSynth.shieldBlock();
    else if (action === 'DASH') soundSynth.dash();
    else if (action === 'SPECIAL' || action === 'VICTORY') soundSynth.levelUp();
    else soundSynth.uiClick();
  };

  const filteredHeroes = heroes.filter((h) => {
    if (selectedFactionFilter === 'ALL') return true;
    return h.faction === selectedFactionFilter;
  });

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        cursor: 'grab',
        touchAction: 'none',
      }}
    >
      {/* Real-time FPS & Quality Indicator */}
      <div style={{
        position: 'absolute',
        top: '68px',
        left: '20px',
        zIndex: 15,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '4px 10px',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        borderRadius: '8px',
        fontSize: '0.72rem',
        fontWeight: 800,
        color: '#38bdf8',
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
        <span>{fps} FPS • SMOOTH 3D POLY ENGINE</span>
      </div>

      {/* Quick Character Lineup Selector Bar on Left */}
      <div style={{
        position: 'absolute',
        top: '110px',
        left: '20px',
        zIndex: 15,
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        maxWidth: '190px',
      }}>
        {/* Faction Switcher Chips */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
          {[
            { id: 'ALL', label: 'All' },
            { id: 'MODERN_HUMAN', label: 'Modern' },
            { id: 'FANTASY_CIVILIZATION', label: 'Fantasy' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                soundSynth.uiClick();
                setSelectedFactionFilter(f.id as any);
              }}
              style={{
                flex: 1,
                padding: '4px 6px',
                fontSize: '0.65rem',
                fontWeight: 800,
                borderRadius: '6px',
                border: selectedFactionFilter === f.id ? '1px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.2)',
                backgroundColor: selectedFactionFilter === f.id ? 'rgba(56, 189, 248, 0.3)' : 'rgba(15, 23, 42, 0.7)',
                color: selectedFactionFilter === f.id ? '#ffffff' : '#94a3b8',
                cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Character Thumbnails List */}
        <div style={{
          maxHeight: '260px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          paddingRight: '4px',
        }}>
          {filteredHeroes.map((hero) => {
            const isSelected = hero.id === activeHero.id;
            return (
              <button
                key={hero.id}
                onClick={() => {
                  soundSynth.uiClick();
                  setActiveHero(hero.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  backgroundColor: isSelected
                    ? 'rgba(56, 189, 248, 0.25)'
                    : 'rgba(15, 23, 42, 0.75)',
                  border: isSelected
                    ? '1.5px solid #38bdf8'
                    : '1px solid rgba(148, 163, 184, 0.2)',
                  color: isSelected ? '#ffffff' : '#cbd5e1',
                  cursor: 'pointer',
                  textAlign: 'left',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: hero.armorColor,
                  border: '1.5px solid #ffffff',
                }} />
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800 }}>{hero.name}</div>
                  <div style={{ fontSize: '0.62rem', color: '#94a3b8' }}>{hero.modelType}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Smooth Animation Action Bar (Bottom Center) */}
      <div style={{
        position: 'absolute',
        bottom: '88px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 15,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 14px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(250, 204, 21, 0.3)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      }}>
        {[
          { id: 'IDLE', label: 'Idle Stance', icon: RotateCcw, color: '#94a3b8' },
          { id: 'WALK', label: 'Walk', icon: FastForward, color: '#38bdf8' },
          { id: 'RUN', label: 'Sprint', icon: Play, color: '#22c55e' },
          { id: 'ATTACK', label: 'Attack / Shoot', icon: Crosshair, color: '#ef4444' },
          { id: 'BLOCK', label: 'Shield Guard', icon: Shield, color: '#3b82f6' },
          { id: 'DASH', label: 'Dive Dash', icon: Zap, color: '#f59e0b' },
          { id: 'VICTORY', label: 'Victory Emote', icon: Award, color: '#facc15' },
          { id: 'SPECIAL', label: 'Special Skill', icon: Sparkles, color: '#c084fc' },
        ].map((act) => {
          const Icon = act.icon;
          const isActive = currentAction === act.id;
          return (
            <button
              key={act.id}
              onClick={() => handleActionClick(act.id as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '8px',
                border: isActive ? `1.5px solid ${act.color}` : '1px solid rgba(148, 163, 184, 0.2)',
                backgroundColor: isActive ? `${act.color}35` : 'rgba(30, 41, 59, 0.6)',
                color: isActive ? '#ffffff' : '#cbd5e1',
                cursor: 'pointer',
                fontWeight: isActive ? 900 : 700,
                fontSize: '0.74rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                boxShadow: isActive ? `0 0 12px ${act.color}60` : 'none',
              }}
            >
              <Icon size={14} color={isActive ? act.color : '#94a3b8'} />
              <span>{act.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
