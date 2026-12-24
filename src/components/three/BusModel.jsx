import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { MODEL_PATH } from './sceneConfig';

/**
 * Loads the verified CC0 Coach Tour Bus GLB model locally, normalizes scale/origin
 * so wheels rest flush on y = 0 with length ~7.2 units, and supports conceptual
 * body tint customization without touching the original cached GLTF.
 */
export default function BusModel({ paintTint = '#FFFFFF', castShadow = true }) {
  const gltf = useGLTF(MODEL_PATH);

  const { sceneClone, baseMaterials } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const mats = [];

    // Compute raw bounds to normalize consistently
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetLength = 7.2;
    const longest = Math.max(size.x, size.y, size.z, 0.001);
    const scale = targetLength / longest;

    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale
    );

    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = castShadow;
        child.receiveShadow = true;
        if (child.material) {
          const mat = child.material.clone();
          mat.envMapIntensity = 1.1;
          mat.needsUpdate = true;
          child.material = mat;
          mats.push(mat);
        }
      }
    });

    return { sceneClone: clone, baseMaterials: mats };
  }, [gltf, castShadow]);

  // Apply conceptual tint safely
  useEffect(() => {
    const color = new THREE.Color(paintTint);
    baseMaterials.forEach((mat) => {
      if (mat.color) mat.color.copy(color);
    });
  }, [paintTint, baseMaterials]);

  // Dispose cloned materials on unmount
  useEffect(() => {
    return () => {
      baseMaterials.forEach((mat) => mat.dispose());
    };
  }, [baseMaterials]);

  return <primitive object={sceneClone} />;
}

useGLTF.preload(MODEL_PATH);
