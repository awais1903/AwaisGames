import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildLobbyCharacter, LobbyCharacter } from '../game/characterBuilder';
import { useStage } from './Stage';

interface Props {
  equipped: string[];
  /** bump this number to play the "outfit changed" flash */
  flashKey?: number;
}

/**
 * Full-area 3D canvas showing the player's character on a glowing platform.
 * Drag with finger / mouse to rotate. Falls back to a 2D picture if WebGL fails.
 */
export const CharacterStage: React.FC<Props> = ({ equipped, flashKey = 0 }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<LobbyCharacter | null>(null);
  const flashRef = useRef(0);
  const { scale } = useStage();
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  const [failed, setFailed] = useState(false);

  // outfit changes
  useEffect(() => {
    charRef.current?.setOutfit(equipped);
  }, [equipped]);
  useEffect(() => {
    if (flashKey > 0) flashRef.current = 1;
  }, [flashKey]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      console.warn('WebGL not available, using 2D fallback', e);
      setFailed(true);
      return;
    }
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 1.2, 4.3);
    camera.lookAt(0, 0.8, 0);

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    scene.add(new THREE.HemisphereLight(0xc7d2fe, 0x2a1850, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(2.5, 5, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rimA = new THREE.PointLight(0x38bdf8, 40, 10);
    rimA.position.set(-2.5, 2, -2);
    scene.add(rimA);
    const rimB = new THREE.PointLight(0xa855f7, 40, 10);
    rimB.position.set(2.5, 2, -2);
    scene.add(rimB);
    const flash = new THREE.PointLight(0xffffff, 0, 8);
    flash.position.set(0, 1.4, 2);
    scene.add(flash);

    // platform
    const disk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.0, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x1a0f33, roughness: 0.5, metalness: 0.2 })
    );
    disk.position.y = -0.04;
    disk.receiveShadow = true;
    scene.add(disk);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.97, 0.025, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xf5c451, emissiveIntensity: 0.9, roughness: 0.4, metalness: 0.3 })
    );
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.012, 8, 64),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 1.2 })
    );
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 0.01;
    scene.add(ring2);

    // character
    const character = buildLobbyCharacter();
    character.setOutfit(equipped);
    character.group.scale.setScalar(0.94);
    charRef.current = character;
    scene.add(character.group);

    // drag to rotate
    let dragging = false;
    let lastX = 0;
    let targetRot = 0;
    let rot = 0;
    let lastRelease = 0;
    const el = renderer.domElement;
    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      targetRot += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const up = () => { dragging = false; lastRelease = performance.now(); };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);

    // sizing
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio * scaleRef.current, 2.5));
      renderer.setSize(w, h, false);
      el.style.width = '100%';
      el.style.height = '100%';
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // loop
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = (performance.now() - t0) / 1000;
      if (!dragging && performance.now() - lastRelease > 2200) targetRot *= 0.94;
      const idleSway = dragging ? 0 : Math.sin(t * 0.5) * 0.25;
      rot += (targetRot + idleSway - rot) * 0.12;
      character.group.rotation.y = rot;
      character.update(t);
      ring2.rotation.z = t * 0.6;
      (ring.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.8 + Math.sin(t * 2) * 0.25;
      if (flashRef.current > 0) {
        flash.intensity = flashRef.current * 160;
        flashRef.current = Math.max(0, flashRef.current - 0.02);
      } else {
        flash.intensity = 0;
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mt = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mt)) mt.forEach((x) => x.dispose());
        else if (mt) mt.dispose();
      });
      renderer.dispose();
      if (el.parentElement === mount) mount.removeChild(el);
      charRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={mountRef} className="char-stage">
      {failed && <div className="char-fallback" />}
    </div>
  );
};
