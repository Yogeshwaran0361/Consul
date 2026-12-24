import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_CHAPTERS } from './sceneConfig';

/**
 * Pure-ref ScrollCameraController interpolating smoothly through the 6
 * directed automotive camera chapters using GSAP ScrollTrigger progress (0..1).
 * Zero React state updates per frame.
 */
export default function ScrollCameraController({
  progressRef,
  active = true,
  isMobile = false,
}) {
  const { camera } = useThree();
  const posA = useRef(new THREE.Vector3());
  const posB = useRef(new THREE.Vector3());
  const lookA = useRef(new THREE.Vector3());
  const lookB = useRef(new THREE.Vector3());
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 1.1, 0));

  useFrame((_, rawDelta) => {
    if (!active) return;
    const delta = Math.min(rawDelta, 0.05);
    const count = CAMERA_CHAPTERS.length;
    const raw = Math.max(0, Math.min(1, progressRef?.current ?? 0));
    const scaled = raw * (count - 1);
    const idx = Math.min(count - 2, Math.floor(scaled));
    const localT = scaled - idx;
    // Smoothstep easing between chapters
    const eased = localT * localT * (3 - 2 * localT);

    const chA = CAMERA_CHAPTERS[idx];
    const chB = CAMERA_CHAPTERS[idx + 1];

    posA.current.set(...chA.pos);
    posB.current.set(...chB.pos);
    lookA.current.set(...chA.target);
    lookB.current.set(...chB.target);

    desiredPos.current.lerpVectors(posA.current, posB.current, eased);
    desiredLook.current.lerpVectors(lookA.current, lookB.current, eased);

    // Pull camera slightly further back on narrow portrait viewports so entire bus fits cleanly
    if (isMobile) {
      desiredPos.current.multiplyScalar(1.38);
      desiredPos.current.y = Math.max(desiredPos.current.y, 2.2);
    }

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      desiredPos.current.x,
      5.5,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      desiredPos.current.y,
      5.5,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      desiredPos.current.z,
      5.5,
      delta
    );

    currentLook.current.lerp(desiredLook.current, 1 - Math.exp(-5.5 * delta));
    camera.lookAt(currentLook.current);
  });

  return null;
}
