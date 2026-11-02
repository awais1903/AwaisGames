import * as THREE from 'three';
import { RealmType } from '../../types/game';

export class TerritoryEnvironment {
  public group: THREE.Group;
  public realm: RealmType;
  private torchLights: THREE.PointLight[] = [];
  private animTimer: number = 0;

  constructor(scene: THREE.Scene, realm: RealmType) {
    this.realm = realm;
    this.group = new THREE.Group();
    scene.add(this.group);

    this.setupLighting(scene);
    this.buildTerrain();
    this.buildFortifications();
    this.buildProps();
  }

  private setupLighting(scene: THREE.Scene): void {
    const isFantasy = this.realm === 'FANTASY_REALM';

    // 1. Atmosphere Fog
    const fogColor = isFantasy ? 0x0f172a : 0x050814;
    scene.fog = new THREE.FogExp2(fogColor, 0.016);
    scene.background = new THREE.Color(fogColor);

    // 2. Hemisphere ambient light
    const skyColor = isFantasy ? 0x60a5fa : 0x38bdf8;
    const groundColor = isFantasy ? 0x1e293b : 0x020617;
    const hemiLight = new THREE.HemisphereLight(skyColor, groundColor, 0.65);
    this.group.add(hemiLight);

    // 3. Directional sun/moonlight
    const dirLightColor = isFantasy ? 0xfef08a : 0x93c5fd;
    const dirLight = new THREE.DirectionalLight(dirLightColor, 1.2);
    dirLight.position.set(35, 50, 30);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 120;
    const d = 35;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    this.group.add(dirLight);
  }

  private buildTerrain(): void {
    const isFantasy = this.realm === 'FANTASY_REALM';

    // Main Ground Arena
    const groundGeo = new THREE.PlaneGeometry(120, 120, 48, 48);
    groundGeo.rotateX(-Math.PI / 2);

    // Add subtle procedural undulations
    const pos = groundGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Flat battle ring in center, gentle hills around perimeter
      const dist = Math.sqrt(x * x + z * z);
      if (dist > 18) {
        const hill = Math.sin(x * 0.1) * Math.cos(z * 0.1) * 2.2 + (dist - 18) * 0.08;
        pos.setY(i, hill);
      }
    }
    groundGeo.computeVertexNormals();

    const groundMat = new THREE.MeshStandardMaterial({
      color: isFantasy ? 0x1e3a2f : 0x0f172a, // Dark pine moss grass or Cyber asphalt
      roughness: 0.85,
      metalness: isFantasy ? 0.1 : 0.4,
    });

    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    this.group.add(ground);

    // Stone pathway / Energy grid runner through the center
    const pathGeo = new THREE.PlaneGeometry(8, 70);
    pathGeo.rotateX(-Math.PI / 2);
    const pathMat = new THREE.MeshStandardMaterial({
      color: isFantasy ? 0x475569 : 0x1e293b,
      roughness: 0.7,
      metalness: isFantasy ? 0.2 : 0.6,
    });
    const path = new THREE.Mesh(pathGeo, pathMat);
    path.position.set(0, 0.02, 0);
    path.receiveShadow = true;
    this.group.add(path);
  }

  private buildFortifications(): void {
    const isFantasy = this.realm === 'FANTASY_REALM';
    const fortColor = isFantasy ? 0x334155 : 0x1e293b;
    const accentColor = isFantasy ? 0xf59e0b : 0x06b6d4;

    const stoneMat = new THREE.MeshStandardMaterial({
      color: fortColor,
      roughness: 0.8,
      metalness: 0.3,
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.5,
      roughness: 0.3,
    });

    // 4 Corner Fortress Towers
    const towerPositions = [
      { x: -22, z: -22 },
      { x: 22, z: -22 },
      { x: -22, z: 22 },
      { x: 22, z: 22 },
    ];

    towerPositions.forEach((tp) => {
      // Main tower cylinder
      const towerGeo = new THREE.CylinderGeometry(2.4, 2.8, 11, 16);
      const tower = new THREE.Mesh(towerGeo, stoneMat);
      tower.position.set(tp.x, 5.5, tp.z);
      tower.castShadow = true;
      tower.receiveShadow = true;
      this.group.add(tower);

      // Tower Battlement Crown
      const crownGeo = new THREE.CylinderGeometry(2.8, 2.6, 1.4, 16);
      const crown = new THREE.Mesh(crownGeo, stoneMat);
      crown.position.set(tp.x, 11.5, tp.z);
      this.group.add(crown);

      // Accent glowing ring
      const ringGeo = new THREE.TorusGeometry(2.7, 0.12, 8, 32);
      ringGeo.rotateX(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, trimMat);
      ring.position.set(tp.x, 10.5, tp.z);
      this.group.add(ring);

      // Tower Torch / Beacon Light
      const torchLight = new THREE.PointLight(accentColor, 1.8, 14);
      torchLight.position.set(tp.x, 12.5, tp.z);
      this.torchLights.push(torchLight);
      this.group.add(torchLight);
    });

    // Defensive Boundary Walls
    const wallSegments = [
      { x: 0, z: -22, w: 38, d: 2 },
      { x: 0, z: 22, w: 38, d: 2 },
      { x: -22, z: 0, w: 2, d: 38 },
      { x: 22, z: 0, w: 2, d: 38 },
    ];

    wallSegments.forEach((w) => {
      const wallGeo = new THREE.BoxGeometry(w.w, 4.5, w.d);
      const wall = new THREE.Mesh(wallGeo, stoneMat);
      wall.position.set(w.x, 2.25, w.z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.group.add(wall);
    });
  }

  private buildProps(): void {
    const isFantasy = this.realm === 'FANTASY_REALM';

    if (isFantasy) {
      // Mystical Glowing Mana Crystals
      const crystalMat = new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x9333ea,
        emissiveIntensity: 1.2,
        roughness: 0.1,
        metalness: 0.9,
      });

      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 14 + (i % 2) * 3;
        const cx = Math.cos(angle) * radius;
        const cz = Math.sin(angle) * radius;

        const crystalGeo = new THREE.ConeGeometry(0.5, 2.4, 6);
        const crystal = new THREE.Mesh(crystalGeo, crystalMat);
        crystal.position.set(cx, 1.2, cz);
        crystal.rotation.z = (Math.random() - 0.5) * 0.4;
        crystal.rotation.x = (Math.random() - 0.5) * 0.4;
        this.group.add(crystal);
      }

      // Pine Trees
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d2817 });
      const leavesMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.8 });

      for (let i = 0; i < 16; i++) {
        const tx = (Math.random() - 0.5) * 80;
        const tz = (Math.random() - 0.5) * 80;
        if (Math.abs(tx) < 18 && Math.abs(tz) < 18) continue; // Keep battle center clear

        const treeGroup = new THREE.Group();
        treeGroup.position.set(tx, 0, tz);

        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 2.5, 8), trunkMat);
        trunk.position.y = 1.25;
        treeGroup.add(trunk);

        const crown1 = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.2, 8), leavesMat);
        crown1.position.y = 3.5;
        crown1.castShadow = true;
        treeGroup.add(crown1);

        const crown2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.5, 8), leavesMat);
        crown2.position.y = 5.0;
        crown2.castShadow = true;
        treeGroup.add(crown2);

        this.group.add(treeGroup);
      }
    } else {
      // Modern Cyber Containers & Holographic Conduits
      const containerMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.5,
        metalness: 0.8,
      });

      const neonMat = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x06b6d4,
        emissiveIntensity: 1.5,
      });

      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 13 + (i % 2) * 4;
        const bx = Math.cos(angle) * radius;
        const bz = Math.sin(angle) * radius;

        const box = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.0, 4.0), containerMat);
        box.position.set(bx, 1.0, bz);
        box.rotation.y = angle;
        box.castShadow = true;
        this.group.add(box);

        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 3.8), neonMat);
        strip.position.set(bx + 1.26 * Math.cos(angle), 1.0, bz + 1.26 * Math.sin(angle));
        strip.rotation.y = angle;
        this.group.add(strip);
      }
    }
  }

  public update(deltaTime: number): void {
    this.animTimer += deltaTime;

    // Torch flicker
    this.torchLights.forEach((light, idx) => {
      light.intensity = 1.8 + Math.sin(this.animTimer * 8.0 + idx) * 0.35;
    });
  }
}
