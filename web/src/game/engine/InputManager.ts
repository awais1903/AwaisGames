import { ArmyCommand } from '../../types/game';

export interface MovementInput {
  forward: number; // -1 to 1
  right: number;   // -1 to 1
  sprint: boolean;
  jump: boolean;
}

export class InputManager {
  private keys: Record<string, boolean> = {};
  public mouseLookDelta = { x: 0, y: 0 };
  public isPointerLocked: boolean = false;

  // Touch virtual inputs
  public touchMovement = { x: 0, y: 0 };
  public touchLookDelta = { x: 0, y: 0 };
  public touchAttackRequested: boolean = false;
  public touchBlockRequested: boolean = false;
  public touchDashRequested: boolean = false;
  public touchJumpRequested: boolean = false;
  public touchAbilityRequested: boolean = false;
  public touchCommandRequested: ArmyCommand | null = null;

  private onCommandCycleCallback?: () => void;
  private onAttackTriggeredCallback?: () => void;

  constructor() {
    this.bindDesktopEvents();
  }

  public setCallbacks(onCommandCycle: () => void, onAttack: () => void) {
    this.onCommandCycleCallback = onCommandCycle;
    this.onAttackTriggeredCallback = onAttack;
  }

  private bindDesktopEvents(): void {
    if (typeof window === 'undefined') return;

    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;

      if (e.code === 'KeyE') {
        if (this.onCommandCycleCallback) this.onCommandCycleCallback();
      }
      if (e.code === 'KeyJ' || e.code === 'Space') {
        if (this.onAttackTriggeredCallback) this.onAttackTriggeredCallback();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.isPointerLocked) {
        this.mouseLookDelta.x += e.movementX;
        this.mouseLookDelta.y += e.movementY;
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        // Left click
        this.keys['MouseButton0'] = true;
        if (this.onAttackTriggeredCallback) this.onAttackTriggeredCallback();
      } else if (e.button === 2) {
        // Right click
        this.keys['MouseButton2'] = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.keys['MouseButton0'] = false;
      } else if (e.button === 2) {
        this.keys['MouseButton2'] = false;
      }
    });

    // Prevent context menu in canvas to allow right-click shield block
    window.addEventListener('contextmenu', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'CANVAS') {
        e.preventDefault();
      }
    });
  }

  public requestPointerLock(element: HTMLElement): void {
    if (element.requestPointerLock) {
      element.requestPointerLock();
      this.isPointerLocked = true;
    }
  }

  public getMovement(): MovementInput {
    let forward = 0;
    let right = 0;

    // Desktop Keyboard
    if (this.keys['KeyW'] || this.keys['ArrowUp']) forward += 1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) forward -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) right += 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) right -= 1;

    // Mobile Virtual Joystick blend
    if (Math.abs(this.touchMovement.y) > 0.1) {
      forward += -this.touchMovement.y; // Up is negative Y in screen coords
    }
    if (Math.abs(this.touchMovement.x) > 0.1) {
      right += this.touchMovement.x;
    }

    // Clamp
    forward = Math.max(-1, Math.min(1, forward));
    right = Math.max(-1, Math.min(1, right));

    const sprint = !!this.keys['ShiftLeft'] || !!this.keys['ShiftRight'];
    const jump = !!this.keys['Space'] || this.touchJumpRequested;
    this.touchJumpRequested = false;

    return { forward, right, sprint, jump };
  }

  public isAttacking(): boolean {
    const attacking = !!this.keys['MouseButton0'] || !!this.keys['KeyJ'] || this.touchAttackRequested;
    this.touchAttackRequested = false;
    return attacking;
  }

  public isBlocking(): boolean {
    return !!this.keys['MouseButton2'] || !!this.keys['KeyK'] || this.touchBlockRequested;
  }

  public isDashing(): boolean {
    const dashing = !!this.keys['KeyQ'] || !!this.keys['KeyL'] || this.touchDashRequested;
    this.touchDashRequested = false;
    return dashing;
  }

  public isAbilityTriggered(): boolean {
    const ability = !!this.keys['KeyR'] || !!this.keys['KeyU'] || this.touchAbilityRequested;
    this.touchAbilityRequested = false;
    return ability;
  }

  public consumeLookDelta(): { x: number; y: number } {
    const delta = {
      x: this.mouseLookDelta.x + this.touchLookDelta.x,
      y: this.mouseLookDelta.y + this.touchLookDelta.y,
    };
    this.mouseLookDelta.x = 0;
    this.mouseLookDelta.y = 0;
    this.touchLookDelta.x = 0;
    this.touchLookDelta.y = 0;
    return delta;
  }

  public setTouchJoystick(x: number, y: number) {
    this.touchMovement.x = x;
    this.touchMovement.y = y;
  }

  public addTouchLookDelta(dx: number, dy: number) {
    this.touchLookDelta.x += dx;
    this.touchLookDelta.y += dy;
  }

  public triggerTouchAttack() {
    this.touchAttackRequested = true;
    if (this.onAttackTriggeredCallback) this.onAttackTriggeredCallback();
  }

  public setTouchBlock(active: boolean) {
    this.touchBlockRequested = active;
  }

  public triggerTouchDash() {
    this.touchDashRequested = true;
  }

  public triggerTouchAbility() {
    this.touchAbilityRequested = true;
  }

  public triggerTouchJump() {
    this.touchJumpRequested = true;
  }
}
