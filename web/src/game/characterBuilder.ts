import * as THREE from 'three';

// ------------------------------------------------------------
// Low-poly commander built from simple shapes.
// Beginner Bundle items toggle visibility / colours:
//   cap, vest, pants, boots
// Later: replace this whole file with a GLTFLoader that loads a
// real .glb model (see README).
// ------------------------------------------------------------

export interface LobbyCharacter {
  group: THREE.Group;
  update: (t: number) => void;
  setOutfit: (equipped: string[]) => void;
}

const mat = (color: number, rough = 0.7, metal = 0.05) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

export function buildLobbyCharacter(): LobbyCharacter {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // materials (colours change when outfit is equipped)
  const skin = mat(0xe0ac84, 0.75);
  const shirt = mat(0xcfd3da, 0.9);
  const pants = mat(0x2f4a7a, 0.85);
  const boots = mat(0xe8e8e8, 0.6);
  const hair = mat(0x15110f, 0.9);
  const vestMat = mat(0x3d4a2f, 0.8, 0.1);
  const strapMat = mat(0x20261a, 0.8);
  const capMat = mat(0x4a5a33, 0.85);
  const gold = new THREE.MeshStandardMaterial({ color: 0xf5c451, roughness: 0.35, metalness: 0.3, emissive: 0x6b4a00 });
  const dark = mat(0x0b0b0e, 0.5);

  const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  const cyl = (rt: number, rb: number, h: number) => new THREE.CylinderGeometry(rt, rb, h, 14);
  const sph = (r: number) => new THREE.SphereGeometry(r, 18, 14);

  // ---- torso / pelvis ----
  const torso = new THREE.Group();
  torso.position.y = 1.3;
  body.add(torso);
  add(torso, box(0.5, 0.62, 0.28), shirt, 0, 0, 0);
  add(torso, box(0.46, 0.22, 0.26), pants, 0, -0.4, 0);   // hips
  add(body, cyl(0.07, 0.08, 0.1), skin, 0, 1.66, 0);      // neck

  // ---- head ----
  const head = new THREE.Group();
  head.position.y = 1.8;
  body.add(head);
  add(head, sph(0.17), skin);
  add(head, sph(0.02), dark, -0.065, 0.02, 0.155);        // eyes
  add(head, sph(0.02), dark, 0.065, 0.02, 0.155);
  add(head, box(0.05, 0.012, 0.01), dark, 0, -0.07, 0.165); // mouth
  const hairMesh = add(head, new THREE.SphereGeometry(0.178, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 0.012, -0.012);
  hairMesh.rotation.x = -0.25;

  // ---- cap (bundle) ----
  const cap = new THREE.Group();
  head.add(cap);
  add(cap, new THREE.SphereGeometry(0.19, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), capMat, 0, 0.045, 0).rotation.x = -0.1;
  add(cap, box(0.26, 0.015, 0.16), capMat, 0, 0.055, 0.2);   // brim
  add(cap, box(0.05, 0.05, 0.01), gold, 0, 0.14, 0.18);      // badge

  // ---- arms ----
  const makeArm = (side: number) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.33, 0.25, 0);
    shoulder.rotation.z = side * 0.1;
    torso.add(shoulder);
    add(shoulder, sph(0.075), shirt, 0, 0, 0);
    add(shoulder, cyl(0.065, 0.058, 0.3), shirt, 0, -0.16, 0);
    const elbow = new THREE.Group();
    elbow.position.y = -0.32;
    elbow.rotation.x = -0.25;
    shoulder.add(elbow);
    add(elbow, cyl(0.052, 0.045, 0.3), skin, 0, -0.15, 0);
    add(elbow, sph(0.055), skin, 0, -0.32, 0);
    return { shoulder, elbow };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // ---- legs ----
  const makeLeg = (side: number) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.12, 0.92, 0);
    body.add(hip);
    add(hip, cyl(0.1, 0.075, 0.46), pants, 0, -0.22, 0);
    const knee = new THREE.Group();
    knee.position.y = -0.45;
    hip.add(knee);
    add(knee, cyl(0.072, 0.06, 0.4), pants, 0, -0.2, 0);
    add(knee, box(0.14, 0.11, 0.29), boots, 0, -0.43, 0.05);
    return hip;
  };
  makeLeg(-1);
  makeLeg(1);

  // ---- vest + backpack (bundle) ----
  const vest = new THREE.Group();
  torso.add(vest);
  add(vest, box(0.55, 0.5, 0.33), vestMat, 0, 0.04, 0);
  add(vest, box(0.12, 0.62, 0.34), strapMat, -0.19, 0.0, 0);
  add(vest, box(0.12, 0.62, 0.34), strapMat, 0.19, 0.0, 0);
  [-0.14, 0, 0.14].forEach((x) => add(vest, box(0.1, 0.1, 0.06), strapMat, x, -0.12, 0.18));
  add(vest, box(0.07, 0.07, 0.015), gold, -0.14, 0.14, 0.175);   // chest emblem
  add(vest, box(0.38, 0.44, 0.16), strapMat, 0, 0.02, -0.24);    // backpack

  // ---- sparkles floating around ----
  const N = 50;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.5 + Math.random() * 0.8;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = Math.random() * 2.2;
    pos[i * 3 + 2] = Math.sin(a) * r;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({ color: 0xc4b5fd, size: 0.04, transparent: true, opacity: 0.85, depthWrite: false })
  );
  group.add(sparks);

  const setOutfit = (equipped: string[]) => {
    const has = (id: string) => equipped.includes(id);
    cap.visible = has('cap');
    vest.visible = has('vest');
    pants.color.setHex(has('pants') ? 0x8a7a52 : 0x2f4a7a);
    boots.color.setHex(has('boots') ? 0x3b2a1c : 0xe8e8e8);
    shirt.color.setHex(has('vest') ? 0x55633f : 0xcfd3da);
  };
  setOutfit([]);

  const update = (t: number) => {
    const b = Math.sin(t * 1.8);
    torso.scale.y = 1 + b * 0.012;
    torso.rotation.z = Math.sin(t * 0.9) * 0.012;
    head.rotation.y = Math.sin(t * 0.55) * 0.2;
    head.rotation.x = Math.sin(t * 0.8) * 0.03;
    armL.shoulder.rotation.x = b * 0.03;
    armR.shoulder.rotation.x = -b * 0.03;
    armL.elbow.rotation.x = -0.25 + b * 0.02;
    armR.elbow.rotation.x = -0.25 - b * 0.02;
    const p = sparkGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      let y = p.getY(i) + 0.004;
      if (y > 2.3) y = 0;
      p.setY(i, y);
    }
    p.needsUpdate = true;
  };

  return { group, update, setOutfit };
}
