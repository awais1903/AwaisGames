import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../state/useGameStore';

export const Lobby3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { heroes, stats, activeRealm } = useGameStore();

  const activeHero = heroes.find((h) => h.id === stats.activeCharacterId) || heroes[0];

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // 1. Scene & Renderer
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 2. Camera focused on character
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.4, 4.2);
    camera.lookAt(0, 1.1, 0);

    // 3. Lighting (Free Fire Lobby style dramatic rim & spot lights)
    const ambientLight = new THREE.AmbientLight(0x38bdf8, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(4, 6, 4);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Cyan / Purple rim backlights
    const rimLight1 = new THREE.PointLight(0x06b6d4, 2.5, 8);
    rimLight1.position.set(-3, 2, -2);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0xa855f7, 2.5, 8);
    rimLight2.position.set(3, 2, -2);
    scene.add(rimLight2);

    // 4. Podium Showcase (Glowing futuristic circular pedestal)
    const podiumGroup = new THREE.Group();
    scene.add(podiumGroup);

    const podiumGeo = new THREE.CylinderGeometry(1.8, 2.1, 0.4, 32);
    const podiumMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4,
      metalness: 0.8,
    });
    const podium = new THREE.Mesh(podiumGeo, podiumMat);
    podium.position.y = -0.2;
    podium.receiveShadow = true;
    podiumGroup.add(podium);

    // Outer neon ring
    const ringGeo = new THREE.TorusGeometry(1.85, 0.05, 16, 64);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.01;
    podiumGroup.add(ring);

    // Center circular light beam
    const beamGeo = new THREE.CircleGeometry(1.2, 32);
    beamGeo.rotateX(-Math.PI / 2);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 0.02;
    podiumGroup.add(beam);

    // Floating particles around pedestal
    const particleCount = 40;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.8 + Math.random() * 1.2;
      pPos[i * 3] = Math.cos(angle) * radius;
      pPos[i * 3 + 1] = Math.random() * 2.5;
      pPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    podiumGroup.add(particles);

    // 5. 3D Character Model Assembly
    const charGroup = new THREE.Group();
    scene.add(charGroup);

    const armorColor = new THREE.Color(activeHero.armorColor);
    const darkMetal = new THREE.Color(0x1e293b);
    const goldAccent = new THREE.Color(0xf59e0b);

    const armorMat = new THREE.MeshStandardMaterial({
      color: armorColor,
      roughness: 0.35,
      metalness: 0.75,
    });

    const darkMat = new THREE.MeshStandardMaterial({
      color: darkMetal,
      roughness: 0.6,
      metalness: 0.8,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: goldAccent,
      roughness: 0.25,
      metalness: 0.9,
    });

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.5,
    });

    // Torso / Chestplate
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.45), armorMat);
    torso.position.y = 1.35;
    torso.castShadow = true;
    charGroup.add(torso);

    // Chest emblem
    const chestEmblem = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.48), accentMat);
    chestEmblem.position.y = 1.45;
    charGroup.add(chestEmblem);

    // Head / Helm
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.44, 0.42), darkMat);
    head.position.y = 1.95;
    head.castShadow = true;
    charGroup.add(head);

    // Visor
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.1), visorMat);
    visor.position.set(0, 1.97, 0.2);
    charGroup.add(visor);

    // Pauldrons
    const leftPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.38), accentMat);
    leftPauldron.position.set(-0.52, 1.68, 0);
    charGroup.add(leftPauldron);

    const rightPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.38), accentMat);
    rightPauldron.position.set(0.52, 1.68, 0);
    charGroup.add(rightPauldron);

    // Arms
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.65, 0.22), armorMat);
    leftArm.position.set(-0.48, 1.25, 0);
    charGroup.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.65, 0.22), armorMat);
    rightArm.position.set(0.48, 1.25, 0);
    charGroup.add(rightArm);

    // Shield on left arm
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.65, 0.5), accentMat);
    shield.position.set(-0.64, 1.15, 0.1);
    charGroup.add(shield);

    // Weapon on right arm
    const weaponGroup = new THREE.Group();
    weaponGroup.position.set(0.55, 1.0, 0.2);

    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.35, 8),
      darkMat
    );
    hilt.rotation.x = Math.PI / 2;
    weaponGroup.add(hilt);

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.4,
      metalness: 0.9,
    });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.04), bladeMat);
    blade.position.set(0, 0.6, 0.16);
    weaponGroup.add(blade);
    charGroup.add(weaponGroup);

    // Legs
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.8, 0.26), darkMat);
    leftLeg.position.set(-0.2, 0.45, 0);
    charGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.8, 0.26), darkMat);
    rightLeg.position.set(0.2, 0.45, 0);
    charGroup.add(rightLeg);

    // 6. Interactive 360 Drag-to-Rotate Controls
    let isDragging = false;
    let previousX = 0;
    let targetRotationY = 0;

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

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 7. Render Loop
    let animId = 0;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Idle breathing bob
      charGroup.position.y = Math.sin(elapsedTime * 2.5) * 0.025;
      torso.rotation.x = Math.sin(elapsedTime * 2.5) * 0.015;
      rightArm.rotation.x = Math.sin(elapsedTime * 2.5) * 0.03;

      // Soft auto-rotation when not dragging
      if (!isDragging) {
        targetRotationY += 0.003;
      }
      charGroup.rotation.y = THREE.MathUtils.lerp(charGroup.rotation.y, targetRotationY, 0.1);

      // Rotate podium ring & float particles
      ring.rotation.z += 0.01;
      const posAttr = particles.geometry.getAttribute('position') as THREE.BufferAttribute;
      const pArray = posAttr.array as Float32Array;
      for (let i = 1; i < pArray.length; i += 3) {
        pArray[i] += 0.005;
        if (pArray[i] > 2.5) pArray[i] = 0.1;
      }
      posAttr.needsUpdate = true;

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
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [activeHero]);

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
    />
  );
};
