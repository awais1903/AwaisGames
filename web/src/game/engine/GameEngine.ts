import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { InputManager } from './InputManager';
import { PlayerCharacter } from '../entities/PlayerCharacter';
import { ArmyUnit } from '../entities/ArmyUnit';
import { DimensionalPortal } from '../world/Portal';
import { TerritoryEnvironment } from '../world/TerritoryEnvironment';
import { CombatSystem } from '../systems/CombatSystem';
import { RealmType, ArmyCommand, FloatingText } from '../../types/game';
import { useGameStore } from '../../state/useGameStore';

export class GameEngine {
  public renderer: THREE.WebGLRenderer;
  public scene: THREE.Scene;
  public cameraRig: CameraRig;
  public inputManager: InputManager;
  public player: PlayerCharacter;
  public environment: TerritoryEnvironment;
  public portal: DimensionalPortal;
  public combatSystem: CombatSystem;

  public friendlyUnits: ArmyUnit[] = [];
  public enemyUnits: ArmyUnit[] = [];

  private isRunning: boolean = false;
  private lastTime: number = 0;
  private animationFrameId: number = 0;
  private container: HTMLElement | null = null;
  private currentRealm: RealmType;

  // Callback to inform UI of floating texts and player status
  public onUpdateUI?: (data: {
    hp: number;
    maxHp: number;
    stamina: number;
    maxStamina: number;
    mana: number;
    maxMana: number;
    floatingTexts: FloatingText[];
  }) => void;

  constructor(container: HTMLElement, realm: RealmType) {
    this.container = container;
    this.currentRealm = realm;

    // 1. Scene & Renderer
    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Capped for mobile battery & performance
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // 2. Camera Rig & Inputs
    this.cameraRig = new CameraRig(60, width / height);
    this.inputManager = new InputManager();

    // 3. Environment & Portal
    this.environment = new TerritoryEnvironment(this.scene, realm);
    this.portal = new DimensionalPortal(new THREE.Vector3(0, 0, -18), realm);
    this.scene.add(this.portal.mesh);

    // 4. Combat System
    this.combatSystem = new CombatSystem(this.scene);

    // 5. Player Character
    const storeState = useGameStore.getState();
    this.player = new PlayerCharacter(storeState.stats);
    this.player.mesh.position.set(0, 0, 5);
    this.scene.add(this.player.mesh);

    // 6. Spawn Initial Units
    this.spawnSquads(realm);

    // Bind resize
    this.onWindowResize = this.onWindowResize.bind(this);
    window.addEventListener('resize', this.onWindowResize);

    // Connect Input Callbacks
    this.inputManager.setCallbacks(
      () => {
        useGameStore.getState().cycleActiveCommand();
      },
      () => {
        this.player.triggerAttack();
      }
    );
  }

  private spawnSquads(realm: RealmType): void {
    const isFantasy = realm === 'FANTASY_REALM';

    // Spawn 3 Friendly Vanguard units
    const friendlyFormations = [
      new THREE.Vector3(-2.2, 0, 2.5),
      new THREE.Vector3(2.2, 0, 2.5),
      new THREE.Vector3(0, 0, 4.0),
    ];

    friendlyFormations.forEach((offset, idx) => {
      const unit = new ArmyUnit(
        {
          id: `friendly_${idx}`,
          name: isFantasy ? 'Silverguard Footman' : 'Spec-Ops Vanguard',
          isFriendly: true,
          realm: realm,
          maxHp: 120,
          attackPower: 22,
          defense: 8,
          moveSpeed: 6.0,
          attackRange: 2.2,
          colorHex: isFantasy ? '#3b82f6' : '#06b6d4',
        },
        new THREE.Vector3(this.player.mesh.position.x + offset.x, 0, this.player.mesh.position.z + offset.z),
        offset
      );
      this.friendlyUnits.push(unit);
      this.scene.add(unit.mesh);
    });

    // Spawn 4 Enemy Invaders in the forward arena
    const enemyPositions = [
      new THREE.Vector3(-6, 0, -8),
      new THREE.Vector3(6, 0, -8),
      new THREE.Vector3(-2, 0, -12),
      new THREE.Vector3(2, 0, -12),
    ];

    enemyPositions.forEach((pos, idx) => {
      const enemy = new ArmyUnit(
        {
          id: `enemy_${idx}`,
          name: isFantasy ? 'Corrupted Void Raider' : 'Rogue Syndicate Android',
          isFriendly: false,
          realm: realm,
          maxHp: 110,
          attackPower: 16,
          defense: 5,
          moveSpeed: 4.8,
          attackRange: 2.2,
          colorHex: '#dc2626',
        },
        pos,
        new THREE.Vector3()
      );
      this.enemyUnits.push(enemy);
      this.scene.add(enemy.mesh);
    });
  }

  public respawnEnemies(): void {
    // Clear dead enemies
    for (const enemy of this.enemyUnits) {
      this.scene.remove(enemy.mesh);
    }
    this.enemyUnits = [];

    const spawnOffsets = [
      new THREE.Vector3(-8, 0, -10),
      new THREE.Vector3(8, 0, -10),
      new THREE.Vector3(-3, 0, -14),
      new THREE.Vector3(3, 0, -14),
    ];

    spawnOffsets.forEach((pos, idx) => {
      const enemy = new ArmyUnit(
        {
          id: `enemy_wave_${Date.now()}_${idx}`,
          name: this.currentRealm === 'FANTASY_REALM' ? 'Corrupted Dread Knight' : 'Heavy Enforcer Mech',
          isFriendly: false,
          realm: this.currentRealm,
          maxHp: 140,
          attackPower: 20,
          defense: 8,
          moveSpeed: 5.0,
          attackRange: 2.2,
          colorHex: '#e11d48',
        },
        pos,
        new THREE.Vector3()
      );
      this.enemyUnits.push(enemy);
      this.scene.add(enemy.mesh);
    });
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.loop();
  }

  public stop(): void {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private loop = (): void => {
    if (!this.isRunning) return;
    this.animationFrameId = requestAnimationFrame(this.loop);

    const now = performance.now();
    const deltaTime = Math.min((now - this.lastTime) / 1000, 0.1); // Cap delta to prevent tunneling
    this.lastTime = now;

    this.update(deltaTime);
    this.render();
  };

  private update(deltaTime: number): void {
    const store = useGameStore.getState();

    // 1. Handle Input
    const movement = this.inputManager.getMovement();
    const lookDelta = this.inputManager.consumeLookDelta();

    if (this.inputManager.isDashing()) {
      this.player.triggerDash();
    }
    this.player.setBlock(this.inputManager.isBlocking());

    // Stamina regeneration
    if (this.player.stats.stamina < this.player.stats.maxStamina) {
      this.player.stats.stamina = Math.min(
        this.player.stats.maxStamina,
        this.player.stats.stamina + 20 * deltaTime
      );
    }

    // 2. Camera & Player Movement
    const camFwd = this.cameraRig.getForwardVector();
    const camRight = this.cameraRig.getRightVector();
    this.player.update(deltaTime, movement, camFwd, camRight);
    this.cameraRig.update(lookDelta, this.player.getPosition(), deltaTime);

    // 3. Combat System
    this.combatSystem.checkPlayerAttack(this.player, this.enemyUnits, (deadEnemy) => {
      store.enemyDefeatedReward();
      // Check if all enemies defeated -> auto respawn wave
      const livingEnemies = this.enemyUnits.filter((e) => !e.isDead);
      if (livingEnemies.length === 0) {
        setTimeout(() => this.respawnEnemies(), 2500);
      }
    });

    this.combatSystem.handleUnitCombat(
      this.friendlyUnits,
      this.enemyUnits,
      this.player,
      store.activeCommand,
      this.cameraRig.camera.position,
      deltaTime,
      () => {
        store.enemyDefeatedReward();
      }
    );

    this.combatSystem.update(deltaTime);

    // 4. World Environment & Portal
    this.environment.update(deltaTime);
    this.portal.update(deltaTime);

    // Check Dimensional Portal Proximity
    const isNear = this.portal.checkPlayerProximity(this.player.getPosition());
    store.setPortalNearby(isNear);

    // 5. Update UI state
    if (this.onUpdateUI) {
      this.onUpdateUI({
        hp: this.player.stats.hp,
        maxHp: this.player.stats.maxHp,
        stamina: this.player.stats.stamina,
        maxStamina: this.player.stats.maxStamina,
        mana: this.player.stats.mana,
        maxMana: this.player.stats.maxMana,
        floatingTexts: this.combatSystem.floatingTexts,
      });
    }
  }

  private render(): void {
    this.renderer.render(this.scene, this.cameraRig.camera);
  }

  private onWindowResize(): void {
    if (!this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.renderer.setSize(width, height);
    this.cameraRig.setAspect(width / height);
  }

  public travelThroughPortal(): void {
    const nextRealm = this.portal.targetRealm;
    const store = useGameStore.getState();
    store.setRealm(nextRealm);

    // Relocate player back to entry of new realm
    this.player.mesh.position.set(0, 0, 5);

    // Rebuild environment for new realm
    this.scene.remove(this.environment.group);
    this.environment = new TerritoryEnvironment(this.scene, nextRealm);

    // Recreate portal for opposing realm
    this.scene.remove(this.portal.mesh);
    this.portal = new DimensionalPortal(new THREE.Vector3(0, 0, -18), nextRealm);
    this.scene.add(this.portal.mesh);

    this.currentRealm = nextRealm;
    this.respawnEnemies();
  }

  public destroy(): void {
    this.stop();
    window.removeEventListener('resize', this.onWindowResize);
    if (this.renderer.domElement && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
    this.renderer.dispose();
  }
}
