import * as THREE from 'three';
import { RealmType } from '../../types/game';
import { soundSynth } from '../audio/SoundSynth';

export class DimensionalPortal {
  public mesh: THREE.Group;
  public targetRealm: RealmType;
  private innerRing1: THREE.Mesh;
  private innerRing2: THREE.Mesh;
  private vortexDisk: THREE.Mesh;
  private particles: THREE.Points;
  private portalLight: THREE.PointLight;
  private animTimer: number = 0;
  public activationRadius: number = 3.5;

  constructor(position: THREE.Vector3, currentRealm: RealmType) {
    this.targetRealm = currentRealm === 'FANTASY_REALM' ? 'MODERN_SECTOR' : 'FANTASY_REALM';
    this.mesh = new THREE.Group();
    this.mesh.position.copy(position);

    const isTargetModern = this.targetRealm === 'MODERN_SECTOR';
    const primaryGlow = isTargetModern ? 0x06b6d4 : 0xa855f7; // Cyan cyber or Purple arcane
    const accentGlow = isTargetModern ? 0x3b82f6 : 0xec4899;

    // 1. Megalith Stone Archway Pillars
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.8,
      metalness: 0.2,
    });

    const runeMat = new THREE.MeshStandardMaterial({
      color: primaryGlow,
      emissive: primaryGlow,
      emissiveIntensity: 1.5,
      roughness: 0.1,
    });

    // Left Pillar
    const pillarGeo = new THREE.BoxGeometry(0.8, 6.0, 0.8);
    const leftPillar = new THREE.Mesh(pillarGeo, stoneMat);
    leftPillar.position.set(-3.2, 3.0, 0);
    this.mesh.add(leftPillar);

    // Right Pillar
    const rightPillar = new THREE.Mesh(pillarGeo, stoneMat);
    rightPillar.position.set(3.2, 3.0, 0);
    this.mesh.add(rightPillar);

    // Top Arch Lintel
    const lintelGeo = new THREE.BoxGeometry(7.6, 0.9, 1.0);
    const lintel = new THREE.Mesh(lintelGeo, stoneMat);
    lintel.position.set(0, 6.2, 0);
    this.mesh.add(lintel);

    // Glowing runic inlays on pillars
    for (let y = 1.0; y < 5.5; y += 1.2) {
      const runeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.15, 0.84), runeMat);
      runeLeft.position.set(-3.2, y, 0);
      this.mesh.add(runeLeft);

      const runeRight = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.15, 0.84), runeMat);
      runeRight.position.set(3.2, y, 0);
      this.mesh.add(runeRight);
    }

    // 2. Spinning Energy Rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: primaryGlow,
      emissive: primaryGlow,
      emissiveIntensity: 2.0,
      roughness: 0.1,
      metalness: 0.8,
    });

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: accentGlow,
      emissive: accentGlow,
      emissiveIntensity: 1.8,
      roughness: 0.1,
      metalness: 0.8,
    });

    const ringGeo1 = new THREE.TorusGeometry(2.6, 0.08, 16, 64);
    this.innerRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    this.innerRing1.position.y = 3.2;
    this.mesh.add(this.innerRing1);

    const ringGeo2 = new THREE.TorusGeometry(2.3, 0.06, 16, 64);
    this.innerRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    this.innerRing2.position.y = 3.2;
    this.mesh.add(this.innerRing2);

    // 3. Central Vortex Dimensional Disk
    const vortexGeo = new THREE.CircleGeometry(2.4, 48);
    const vortexMat = new THREE.MeshBasicMaterial({
      color: primaryGlow,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    this.vortexDisk = new THREE.Mesh(vortexGeo, vortexMat);
    this.vortexDisk.position.y = 3.2;
    this.mesh.add(this.vortexDisk);

    // 4. Orbiting Dimensional Particle Vortex
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 1.2 + Math.random() * 1.5;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 3.2 + (Math.random() - 0.5) * 2.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: primaryGlow,
      size: 0.15,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    this.particles = new THREE.Points(particleGeo, particleMat);
    this.mesh.add(this.particles);

    // 5. Dynamic Pulsing Light
    this.portalLight = new THREE.PointLight(primaryGlow, 3, 16);
    this.portalLight.position.set(0, 3.2, 0.5);
    this.mesh.add(this.portalLight);
  }

  public update(deltaTime: number): void {
    this.animTimer += deltaTime;

    // Rotate rings in opposing directions
    this.innerRing1.rotation.z += deltaTime * 1.2;
    this.innerRing2.rotation.z -= deltaTime * 1.6;

    // Pulsate vortex disk scale and opacity
    const pulse = 1.0 + Math.sin(this.animTimer * 4.0) * 0.04;
    this.vortexDisk.scale.set(pulse, pulse, 1.0);
    this.portalLight.intensity = 2.5 + Math.sin(this.animTimer * 5.0) * 1.0;

    // Swirl particles into vortex
    const posAttr = this.particles.geometry.getAttribute('position') as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < array.length; i += 3) {
      let x = array[i];
      let y = array[i + 1] - 3.2; // center relative
      const currentRadius = Math.sqrt(x * x + y * y);
      let angle = Math.atan2(y, x) + deltaTime * 2.5;

      const newRadius = currentRadius - deltaTime * 0.35;
      if (newRadius < 0.3) {
        // Respawn on outer edge
        const resetRadius = 2.4 + Math.random() * 0.4;
        array[i] = Math.cos(angle) * resetRadius;
        array[i + 1] = 3.2 + Math.sin(angle) * resetRadius;
      } else {
        array[i] = Math.cos(angle) * newRadius;
        array[i + 1] = 3.2 + Math.sin(angle) * newRadius;
      }
    }
    posAttr.needsUpdate = true;
  }

  public checkPlayerProximity(playerPos: THREE.Vector3): boolean {
    const dist = this.mesh.position.distanceTo(playerPos);
    if (dist <= this.activationRadius) {
      soundSynth.portalHum();
      return true;
    }
    return false;
  }
}
