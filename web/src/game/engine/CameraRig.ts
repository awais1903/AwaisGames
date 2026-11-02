import * as THREE from 'three';

export class CameraRig {
  public camera: THREE.PerspectiveCamera;
  public target: THREE.Vector3 = new THREE.Vector3();
  
  public distance: number = 5.8;
  public minDistance: number = 2.5;
  public maxDistance: number = 9.0;
  
  public yaw: number = 0;       // horizontal angle around target (radians)
  public pitch: number = 0.35;  // vertical elevation angle (radians)
  
  public minPitch: number = -0.15;
  public maxPitch: number = 1.35;
  
  public lookSpeed: number = 0.003;
  private currentCameraPos: THREE.Vector3 = new THREE.Vector3();
  private lookTarget: THREE.Vector3 = new THREE.Vector3();

  constructor(fov: number = 60, aspect: number = 16 / 9) {
    this.camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 1000);
    this.camera.position.set(0, 3, 6);
  }

  public update(lookDelta: { x: number; y: number }, targetPos: THREE.Vector3, deltaTime: number): void {
    // Apply mouse / touch look delta
    this.yaw -= lookDelta.x * this.lookSpeed;
    this.pitch += lookDelta.y * this.lookSpeed;
    
    // Clamp pitch to prevent camera flipping
    this.pitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.pitch));

    // Target center is slightly above player feet (chest height)
    this.target.copy(targetPos);
    this.target.y += 1.5;

    // Calculate ideal spherical position behind target
    const horizontalDistance = this.distance * Math.cos(this.pitch);
    const verticalDistance = this.distance * Math.sin(this.pitch);

    const idealX = this.target.x + horizontalDistance * Math.sin(this.yaw);
    const idealZ = this.target.z + horizontalDistance * Math.cos(this.yaw);
    const idealY = Math.max(0.5, this.target.y + verticalDistance);

    const idealPos = new THREE.Vector3(idealX, idealY, idealZ);

    // Smoothly interpolate current camera position towards ideal position
    const lerpFactor = Math.min(1.0, 14.0 * deltaTime);
    this.currentCameraPos.lerp(idealPos, lerpFactor);
    this.camera.position.copy(this.currentCameraPos);

    // Look at target chest position
    this.lookTarget.lerp(this.target, lerpFactor);
    this.camera.lookAt(this.lookTarget);
  }

  public getForwardVector(): THREE.Vector3 {
    // Horizontal forward vector from camera orientation
    const forward = new THREE.Vector3(
      -Math.sin(this.yaw),
      0,
      -Math.cos(this.yaw)
    );
    return forward.normalize();
  }

  public getRightVector(): THREE.Vector3 {
    // Horizontal right vector from camera orientation
    const right = new THREE.Vector3(
      Math.cos(this.yaw),
      0,
      -Math.sin(this.yaw)
    );
    return right.normalize();
  }

  public setAspect(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
