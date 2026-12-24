import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Smoothly interpolates the camera along keyframe positions without causing React re-renders.
 * Yields immediately when user drags OrbitControls in interactive mode.
 */
export default function CinematicCameraRig({
  targetPos,
  targetLook,
  active = true,
  controlsRef,
  smoothness = 4.2,
}) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...targetPos));
  const desiredLook = useRef(new THREE.Vector3(...targetLook));

  useFrame((_, rawDelta) => {
    if (!active) return;
    const delta = Math.min(rawDelta, 0.05);

    desiredPos.current.set(targetPos[0], targetPos[1], targetPos[2]);
    desiredLook.current.set(targetLook[0], targetLook[1], targetLook[2]);

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      desiredPos.current.x,
      smoothness,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      desiredPos.current.y,
      smoothness,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      desiredPos.current.z,
      smoothness,
      delta
    );

    if (controlsRef?.current) {
      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        desiredLook.current.x,
        smoothness,
        delta
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        desiredLook.current.y,
        smoothness,
        delta
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        desiredLook.current.z,
        smoothness,
        delta
      );
      controlsRef.current.update();
    } else {
      camera.lookAt(desiredLook.current);
    }
  });

  return null;
}
