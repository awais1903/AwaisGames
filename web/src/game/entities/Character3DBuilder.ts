import * as THREE from 'three';
import { CharacterModelType } from '../../types/game';

export interface ArticulatedCharacter {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftForearm: THREE.Group;
  rightForearm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftShin: THREE.Group;
  rightShin: THREE.Group;
  weapon: THREE.Group;
  shield?: THREE.Group;
  wings?: THREE.Group;
  tail?: THREE.Group;
  muzzleFlash?: THREE.Mesh;
  slashTrail?: THREE.Mesh;
  magicAura?: THREE.Group;
  modelType: CharacterModelType;
  updateAnimation: (
    action: 'IDLE' | 'WALK' | 'RUN' | 'ATTACK' | 'BLOCK' | 'DASH' | 'VICTORY' | 'SPECIAL',
    dt: number,
    animTime: number
  ) => void;
}

export function build3DCharacter(
  modelType: CharacterModelType = 'RIFLEMAN',
  primaryColorHex: string = '#2563eb'
): ArticulatedCharacter {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const primaryCol = new THREE.Color(primaryColorHex);
  const darkMetal = new THREE.Color(0x1e293b);
  const camoGreen = new THREE.Color(0x3f4f38);
  const goldMetal = new THREE.Color(0xf59e0b);
  const cyberCyan = new THREE.Color(0x06b6d4);
  const demonRed = new THREE.Color(0xef4444);
  const orcGreen = new THREE.Color(0x4d7c0f);
  const royalSilver = new THREE.Color(0xe2e8f0);

  // Materials
  const armorMat = new THREE.MeshStandardMaterial({
    color: primaryCol,
    roughness: 0.35,
    metalness: 0.7,
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: darkMetal,
    roughness: 0.6,
    metalness: 0.75,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: goldMetal,
    roughness: 0.25,
    metalness: 0.9,
  });

  const silverMat = new THREE.MeshStandardMaterial({
    color: royalSilver,
    roughness: 0.2,
    metalness: 0.95,
  });

  const glowCyanMat = new THREE.MeshStandardMaterial({
    color: cyberCyan,
    emissive: cyberCyan,
    emissiveIntensity: 1.6,
  });

  const glowRedMat = new THREE.MeshStandardMaterial({
    color: demonRed,
    emissive: demonRed,
    emissiveIntensity: 1.8,
  });

  const skinMat = new THREE.MeshStandardMaterial({
    color: modelType === 'ORC_WARRIOR' ? orcGreen : (modelType === 'DEMON_LORD' ? 0x991b1b : 0xfbcfe8),
    roughness: 0.8,
  });

  // Torso / Chest
  const torsoWidth = modelType === 'ORC_WARRIOR' || modelType === 'HEAVY_TROOPER' ? 0.85 : 0.68;
  const torsoHeight = 0.85;
  const torsoDepth = modelType === 'TERMINATOR' || modelType === 'HEAVY_TROOPER' ? 0.55 : 0.44;

  const torsoMesh = new THREE.Mesh(
    new THREE.BoxGeometry(torsoWidth, torsoHeight, torsoDepth),
    modelType === 'RIFLEMAN' || modelType === 'SNIPER'
      ? new THREE.MeshStandardMaterial({ color: camoGreen, roughness: 0.7 })
      : (modelType === 'PALADIN' ? silverMat : (modelType === 'DEMON_LORD' ? darkMat : armorMat))
  );
  torsoMesh.position.y = 1.35;
  torsoMesh.castShadow = true;
  body.add(torsoMesh);

  // Tactical Vest / Heraldic Crest / Magma Core
  if (modelType === 'RIFLEMAN' || modelType === 'SNIPER') {
    // Plate carrier pouches
    for (let i = -1; i <= 1; i++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.12), darkMat);
      pouch.position.set(i * 0.2, 1.3, 0.24);
      body.add(pouch);
    }
  } else if (modelType === 'PALADIN') {
    // Holy Sun Cross
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.4, 0.46), goldMat);
    crest.position.set(0, 1.4, 0.02);
    body.add(crest);
  } else if (modelType === 'DEMON_LORD') {
    // Fiery Magma Core
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.46), glowRedMat);
    core.position.set(0, 1.4, 0.02);
    body.add(core);
  } else if (modelType === 'TERMINATOR') {
    // Arcane Reactor Core
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.48, 16), glowCyanMat);
    core.rotation.x = Math.PI / 2;
    core.position.set(0, 1.42, 0.02);
    body.add(core);
  }

  // Head Group
  const head = new THREE.Group();
  head.position.set(0, 1.9, 0);
  body.add(head);

  if (modelType === 'RIFLEMAN' || modelType === 'PILOT') {
    // Tactical Helmet + NVG Goggles
    const helm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.44), darkMat);
    helm.castShadow = true;
    head.add(helm);

    const nvg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.15), glowCyanMat);
    nvg.position.set(0, 0.04, 0.24);
    head.add(nvg);
  } else if (modelType === 'SNIPER') {
    // Ghillie Hood
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.46, 0.46), new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.9 }));
    head.add(hood);

    const mask = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.26), darkMat);
    mask.position.set(0, -0.06, 0.16);
    head.add(mask);
  } else if (modelType === 'PALADIN') {
    // Winged Golden Crowned Helmet
    const helm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.46, 0.42), silverMat);
    head.add(helm);

    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.25, 0.48), goldMat);
    crown.position.set(0, 0.25, 0);
    head.add(crown);
  } else if (modelType === 'MAGE') {
    // Wizard Hood & Circlet
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 8), armorMat);
    hood.position.set(0, 0.2, -0.05);
    hood.rotation.x = -0.2;
    head.add(hood);

    const face = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.34), skinMat);
    head.add(face);
  } else if (modelType === 'ELF_ARCHER') {
    // Elven Ears & Circlet
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.36), skinMat);
    head.add(headMesh);

    // Pointed ears
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 5), skinMat);
    earL.position.set(-0.25, 0.05, -0.05);
    earL.rotation.z = Math.PI / 3;
    head.add(earL);

    const earR = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 5), skinMat);
    earR.position.set(0.25, 0.05, -0.05);
    earR.rotation.z = -Math.PI / 3;
    head.add(earR);
  } else if (modelType === 'ORC_WARRIOR') {
    // Bulky Orc Head + Tusks
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.46, 0.48), skinMat);
    head.add(headMesh);

    // Tusks
    const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 5), silverMat);
    tuskL.position.set(-0.14, -0.12, 0.24);
    tuskL.rotation.x = Math.PI;
    head.add(tuskL);

    const tuskR = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 5), silverMat);
    tuskR.position.set(0.14, -0.12, 0.24);
    tuskR.rotation.x = Math.PI;
    head.add(tuskR);
  } else if (modelType === 'DEMON_LORD') {
    // Horned Obsidian Helm
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.42), darkMat);
    head.add(headMesh);

    // Massive curved horns
    const hornL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.08, 0.5, 6), glowRedMat);
    hornL.position.set(-0.28, 0.32, 0);
    hornL.rotation.z = Math.PI / 4;
    head.add(hornL);

    const hornR = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.08, 0.5, 6), glowRedMat);
    hornR.position.set(0.28, 0.32, 0);
    hornR.rotation.z = -Math.PI / 4;
    head.add(hornR);
  } else {
    // General Commander Helm
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.44, 0.42), darkMat);
    head.add(headMesh);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.1), glowCyanMat);
    visor.position.set(0, 0.02, 0.2);
    head.add(visor);
  }

  // Left Arm Joint
  const leftArm = new THREE.Group();
  leftArm.position.set(-torsoWidth * 0.65, 1.68, 0);
  body.add(leftArm);

  const leftPauldron = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.28, 0.38),
    modelType === 'PALADIN' ? goldMat : (modelType === 'ORC_WARRIOR' ? darkMat : armorMat)
  );
  leftArm.add(leftPauldron);

  const leftBicep = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, 0.22), darkMat);
  leftBicep.position.y = -0.22;
  leftArm.add(leftBicep);

  const leftForearm = new THREE.Group();
  leftForearm.position.set(0, -0.42, 0);
  leftArm.add(leftForearm);

  const leftForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.2), armorMat);
  leftForearmMesh.position.y = -0.18;
  leftForearm.add(leftForearmMesh);

  // Right Arm Joint
  const rightArm = new THREE.Group();
  rightArm.position.set(torsoWidth * 0.65, 1.68, 0);
  body.add(rightArm);

  const rightPauldron = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.28, 0.38),
    modelType === 'PALADIN' ? goldMat : (modelType === 'ORC_WARRIOR' ? darkMat : armorMat)
  );
  rightArm.add(rightPauldron);

  const rightBicep = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, 0.22), darkMat);
  rightBicep.position.y = -0.22;
  rightArm.add(rightBicep);

  const rightForearm = new THREE.Group();
  rightForearm.position.set(0, -0.42, 0);
  rightArm.add(rightForearm);

  const rightForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.2), armorMat);
  rightForearmMesh.position.y = -0.18;
  rightForearm.add(rightForearmMesh);

  // Left Leg Joint
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.2, 0.9, 0);
  body.add(leftLeg);

  const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.24), darkMat);
  leftThigh.position.y = -0.22;
  leftLeg.add(leftThigh);

  const leftShin = new THREE.Group();
  leftShin.position.set(0, -0.44, 0);
  leftLeg.add(leftShin);

  const leftShinMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.26), armorMat);
  leftShinMesh.position.y = -0.22;
  leftShin.add(leftShinMesh);

  // Right Leg Joint
  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.2, 0.9, 0);
  body.add(rightLeg);

  const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.24), darkMat);
  rightThigh.position.y = -0.22;
  rightLeg.add(rightThigh);

  const rightShin = new THREE.Group();
  rightShin.position.set(0, -0.44, 0);
  rightLeg.add(rightShin);

  const rightShinMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.26), armorMat);
  rightShinMesh.position.y = -0.22;
  rightShin.add(rightShinMesh);

  // ==========================================
  // WEAPONS (Matching Image Roster)
  // ==========================================
  const weapon = new THREE.Group();
  rightForearm.add(weapon);
  weapon.position.set(0.05, -0.36, 0.12);

  let muzzleFlash: THREE.Mesh | undefined;
  let slashTrail: THREE.Mesh | undefined;
  let shield: THREE.Group | undefined;
  let wings: THREE.Group | undefined;

  if (modelType === 'RIFLEMAN') {
    // Tactical Assault Rifle
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.65), darkMat);
    weapon.add(receiver);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 8), darkMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.04, 0.45);
    weapon.add(barrel);

    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.12), darkMat);
    mag.position.set(0, -0.16, 0.08);
    weapon.add(mag);

    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.15), glowCyanMat);
    sight.position.set(0, 0.12, 0.05);
    weapon.add(sight);

    // Muzzle flash
    const mfGeo = new THREE.ConeGeometry(0.08, 0.28, 6);
    mfGeo.rotateX(Math.PI / 2);
    muzzleFlash = new THREE.Mesh(
      mfGeo,
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0 })
    );
    muzzleFlash.position.set(0, 0.04, 0.75);
    weapon.add(muzzleFlash);
  } else if (modelType === 'SNIPER') {
    // Long Barrett 50-Cal Sniper Rifle
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.18, 0.85), darkMat);
    weapon.add(receiver);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 8), darkMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.05, 0.68);
    weapon.add(barrel);

    // Scope
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.38, 8), darkMat);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.14, 0.1);
    weapon.add(scope);
  } else if (modelType === 'TERMINATOR') {
    // Dual Heavy Gatling Cannons
    const canonL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.7), darkMat);
    canonL.position.set(-0.1, 0, 0.25);
    weapon.add(canonL);

    const canonR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.7), darkMat);
    canonR.position.set(0.1, 0, 0.25);
    weapon.add(canonR);

    // Shoulder Missile Pods on Torso
    const podL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.4), darkMat);
    podL.position.set(-0.46, 1.82, 0.05);
    body.add(podL);

    const podR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.4), darkMat);
    podR.position.set(0.46, 1.82, 0.05);
    body.add(podR);
  } else if (modelType === 'HEAVY_TROOPER') {
    // Shoulder Anti-Tank Missile Launcher
    const launcher = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.1, 12), darkMat);
    launcher.rotation.x = Math.PI / 2;
    launcher.position.set(0, 0.15, 0.3);
    weapon.add(launcher);
  } else if (modelType === 'PALADIN') {
    // Royal Holy Greatsword
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), goldMat);
    weapon.add(hilt);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 0.1), goldMat);
    guard.position.set(0, 0.18, 0);
    weapon.add(guard);

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x3b82f6,
      emissiveIntensity: 1.2,
      metalness: 0.9,
    });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.04), bladeMat);
    blade.position.set(0, 0.85, 0);
    weapon.add(blade);

    // Radiant slash trail arc
    const trailGeo = new THREE.RingGeometry(0.7, 1.4, 16, 1, 0, Math.PI);
    slashTrail = new THREE.Mesh(
      trailGeo,
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    slashTrail.rotation.x = Math.PI / 2;
    slashTrail.position.set(0, 0.8, 0.5);
    body.add(slashTrail);

    // Heraldic Kite Shield on Left Arm
    shield = new THREE.Group();
    leftForearm.add(shield);
    shield.position.set(-0.16, -0.15, 0.12);
    const shieldPlate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.55), silverMat);
    shield.add(shieldPlate);
    const shieldCross = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.5, 0.3), goldMat);
    shield.add(shieldCross);
  } else if (modelType === 'MAGE') {
    // Arcane Staff with Levitating Mana Orb
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 8), darkMat);
    staff.position.set(0, 0.4, 0);
    weapon.add(staff);

    const headProngs = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.24), goldMat);
    headProngs.position.set(0, 1.25, 0);
    weapon.add(headProngs);

    // Floating glowing mana orb
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0xa855f7,
        emissiveIntensity: 2.2,
      })
    );
    orb.position.set(0, 1.35, 0);
    weapon.add(orb);
  } else if (modelType === 'ELF_ARCHER') {
    // Elven Curved Longbow
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.03, 8, 24, Math.PI), goldMat);
    bow.rotation.y = Math.PI / 2;
    weapon.add(bow);

    // Quiver on Back
    const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.7, 8), darkMat);
    quiver.position.set(-0.15, 1.45, -0.28);
    quiver.rotation.z = -0.3;
    body.add(quiver);
  } else if (modelType === 'ORC_WARRIOR') {
    // Massive Spiked Waraxe in Right Hand
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8), darkMat);
    handle.position.y = 0.3;
    weapon.add(handle);

    const axeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.08), silverMat);
    axeBlade.position.set(0.22, 0.65, 0);
    weapon.add(axeBlade);

    // Second Waraxe in Left Hand
    const axeL = new THREE.Group();
    leftForearm.add(axeL);
    axeL.position.set(-0.05, -0.36, 0.12);
    const handleL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), darkMat);
    handleL.position.y = 0.25;
    axeL.add(handleL);
    const axeBladeL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.08), silverMat);
    axeBladeL.position.set(-0.18, 0.55, 0);
    axeL.add(axeBladeL);
  } else if (modelType === 'DEMON_LORD') {
    // Fiery Hellfire Scythe / Trident
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 8), darkMat);
    shaft.position.y = 0.5;
    weapon.add(shaft);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.3, 0.08), glowRedMat);
    blade.position.set(0.3, 1.35, 0);
    weapon.add(blade);

    // Large Bat Wings on Back
    wings = new THREE.Group();
    body.add(wings);
    wings.position.set(0, 1.55, -0.25);

    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.06), darkMat);
    wingL.position.set(-0.7, 0.2, -0.2);
    wingL.rotation.y = -0.5;
    wings.add(wingL);

    const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.06), darkMat);
    wingR.position.set(0.7, 0.2, -0.2);
    wingR.rotation.y = 0.5;
    wings.add(wingR);
  }

  // ==========================================
  // PROCEDURAL ANIMATION CONTROLLER (60 FPS SMOOTH)
  // ==========================================
  const updateAnimation = (
    action: 'IDLE' | 'WALK' | 'RUN' | 'ATTACK' | 'BLOCK' | 'DASH' | 'VICTORY' | 'SPECIAL',
    dt: number,
    animTime: number
  ) => {
    const lerpSpeed = Math.min(1.0, dt * 14);

    // Breathing base
    const breath = Math.sin(animTime * 2.8);
    const runCycle = Math.sin(animTime * 11);
    const runCos = Math.cos(animTime * 11);

    // Reset default targets
    let targetBodyY = 0;
    let targetBodyRotX = 0;
    let targetBodyRotY = 0;
    let targetHeadRotY = 0;

    let targetLeftArmRotX = 0;
    let targetRightArmRotX = 0;
    let targetLeftArmRotZ = 0;
    let targetRightArmRotZ = 0;

    let targetLeftLegRotX = 0;
    let targetRightLegRotX = 0;
    let targetLeftShinRotX = 0;
    let targetRightShinRotX = 0;

    if (action === 'IDLE') {
      // Natural organic stance & weight shift
      targetBodyY = breath * 0.035;
      targetBodyRotX = breath * 0.015;
      targetHeadRotY = Math.sin(animTime * 1.2) * 0.08;

      // Arms gently rest at sides
      targetLeftArmRotX = breath * 0.04;
      targetRightArmRotX = -0.3 + breath * 0.05;
      targetRightArmRotZ = -0.1;
      targetLeftArmRotZ = 0.1;

      // Subtle wing flap if demon
      if (wings) {
        wings.children[0].rotation.y = -0.4 + Math.sin(animTime * 2.0) * 0.15;
        wings.children[1].rotation.y = 0.4 - Math.sin(animTime * 2.0) * 0.15;
      }
    } else if (action === 'WALK' || action === 'RUN') {
      // Smooth 8-phase sprint cycle
      const stride = action === 'RUN' ? 1.0 : 0.55;
      targetBodyY = Math.abs(runCycle) * 0.08;
      targetBodyRotX = action === 'RUN' ? 0.22 : 0.1;

      // Alternating legs
      targetLeftLegRotX = runCycle * stride * 0.9;
      targetRightLegRotX = -runCycle * stride * 0.9;

      // Knee bend when leg sweeps backward
      targetLeftShinRotX = runCycle > 0 ? runCycle * 0.8 : 0.05;
      targetRightShinRotX = runCycle < 0 ? -runCycle * 0.8 : 0.05;

      // Arm counter-swing
      targetLeftArmRotX = -runCycle * stride * 0.8;
      targetRightArmRotX = runCycle * stride * 0.8 - 0.2;

      if (wings) {
        wings.children[0].rotation.y = -0.6 + Math.sin(animTime * 8.0) * 0.3;
        wings.children[1].rotation.y = 0.6 - Math.sin(animTime * 8.0) * 0.3;
      }
    } else if (action === 'ATTACK') {
      // Weapon strike / Fireburst
      const strikeProgress = (animTime * 4.5) % Math.PI;
      const strikeSin = Math.sin(strikeProgress);

      if (modelType === 'RIFLEMAN' || modelType === 'SNIPER' || modelType === 'HEAVY_TROOPER') {
        // High-ready shoulder aim + recoil kick
        targetRightArmRotX = -1.55 + Math.sin(animTime * 25) * 0.06;
        targetLeftArmRotX = -1.4;
        targetBodyRotX = -0.05;

        // Flash burst
        if (muzzleFlash) {
          (muzzleFlash.material as THREE.MeshBasicMaterial).opacity = Math.sin(animTime * 30) > 0.3 ? 0.9 : 0;
        }
      } else {
        // Melee slash sweep
        targetRightArmRotX = -2.2 + strikeSin * 1.8;
        targetRightArmRotZ = -0.4;
        targetBodyRotY = -strikeSin * 0.8;

        if (slashTrail) {
          (slashTrail.material as THREE.MeshBasicMaterial).opacity = Math.max(0, strikeSin * 0.8);
        }
      }
    } else if (action === 'BLOCK') {
      // Defensive guard
      targetLeftArmRotX = -1.45;
      targetLeftArmRotZ = 0.45;
      targetRightArmRotX = -1.1;
      targetBodyRotX = 0.15;
      targetLeftLegRotX = -0.25;
      targetRightLegRotX = 0.35;
    } else if (action === 'DASH') {
      // Dynamic forward dive
      targetBodyY = -0.2;
      targetBodyRotX = 0.55;
      targetLeftArmRotX = 1.0;
      targetRightArmRotX = 1.0;
      targetLeftLegRotX = -0.8;
      targetRightLegRotX = 0.8;
    } else if (action === 'VICTORY') {
      // Celebratory weapon raised to the skies
      targetBodyY = 0.1 + breath * 0.02;
      targetRightArmRotX = -3.0; // Straight up
      targetRightArmRotZ = -0.2;
      targetLeftArmRotX = -0.8;
      targetHeadRotY = 0;
      head.rotation.x = -0.3; // Looking up proudly
    } else if (action === 'SPECIAL') {
      // Channeling signature ultimate
      targetBodyY = 0.15 + Math.sin(animTime * 6.0) * 0.04;
      targetLeftArmRotX = -2.4;
      targetRightArmRotX = -2.4;
      targetLeftArmRotZ = 0.4;
      targetRightArmRotZ = -0.4;

      if (wings) {
        wings.children[0].rotation.y = -0.8 + Math.sin(animTime * 12.0) * 0.4;
        wings.children[1].rotation.y = 0.8 - Math.sin(animTime * 12.0) * 0.4;
      }
    }

    // Smooth Interpolation into Joints
    body.position.y = THREE.MathUtils.lerp(body.position.y, targetBodyY, lerpSpeed);
    body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, targetBodyRotX, lerpSpeed);
    body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, targetBodyRotY, lerpSpeed);
    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetHeadRotY, lerpSpeed);

    leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, targetLeftArmRotX, lerpSpeed);
    leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, targetLeftArmRotZ, lerpSpeed);
    rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, targetRightArmRotX, lerpSpeed);
    rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, targetRightArmRotZ, lerpSpeed);

    leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, targetLeftLegRotX, lerpSpeed);
    rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, targetRightLegRotX, lerpSpeed);
    leftShin.rotation.x = THREE.MathUtils.lerp(leftShin.rotation.x, targetLeftShinRotX, lerpSpeed);
    rightShin.rotation.x = THREE.MathUtils.lerp(rightShin.rotation.x, targetRightShinRotX, lerpSpeed);
  };

  return {
    root,
    body,
    head,
    leftArm,
    rightArm,
    leftForearm,
    rightForearm,
    leftLeg,
    rightLeg,
    leftShin,
    rightShin,
    weapon,
    shield,
    wings,
    muzzleFlash,
    slashTrail,
    modelType,
    updateAnimation,
  };
}
