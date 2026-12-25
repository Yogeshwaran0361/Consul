import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { MODEL_PATH } from './sceneConfig';

/**
 * Loads the verified CC0 Coach Tour Bus GLB locally, normalizes scale/origin
 * so wheels rest flush on y = 0, applies the selected custom livery UV texture
 * (Royal Blue / Custom Graphic / Maroon Gold), and performs a smooth 3D spin
 * transition whenever the user switches buses!
 */
export default function BusModel({
  liveryUrl = '/models/textures/livery-blue.jpg',
  spinKey = 0,
  castShadow = true,
  onBusTap,
}) {
  const gltf = useGLTF(MODEL_PATH);
  const groupRef = useRef(null);
  const pointerDownRef = useRef(null);
  const appliedUrlRef = useRef(liveryUrl);
  const texCacheRef = useRef(new Map());
  const spinRef = useRef({ active: false, progress: 0, startKey: spinKey, swapped: false });

  const { sceneClone, baseMaterials } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const mats = [];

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
          mat.envMapIntensity = 1.15;
          mat.color.set('#FFFFFF');
          mat.needsUpdate = true;
          child.material = mat;
          mats.push(mat);
        }
      }
    });

    return { sceneClone: clone, baseMaterials: mats };
  }, [gltf, castShadow]);

  // Helper to load & cache a livery texture with exact glTF flipY=false orientation
  const loadTexture = (url) => {
    if (texCacheRef.current.has(url)) {
      return Promise.resolve(texCacheRef.current.get(url));
    }
    return new Promise((resolve, reject) => {
      const loader = new THREE.TextureLoader();
      loader.load(
        url,
        (tex) => {
          tex.flipY = false;
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          tex.needsUpdate = true;
          texCacheRef.current.set(url, tex);
          resolve(tex);
        },
        undefined,
        reject
      );
    });
  };

  // Preload all 3 custom liveries once on mount for instantaneous switching
  useEffect(() => {
    const urls = [
      '/models/textures/livery-blue.jpg',
      '/models/textures/livery-emerald.jpg',
      '/models/textures/livery-maroon.jpg',
    ];
    urls.forEach((u) => {
      loadTexture(u).catch(() => {});
    });

    return () => {
      texCacheRef.current.forEach((t) => t.dispose());
      texCacheRef.current.clear();
      baseMaterials.forEach((mat) => mat.dispose());
    };
  }, [baseMaterials]);

  // Apply initial texture immediately & trigger smooth 360° 3D spin on switch
  useEffect(() => {
    let cancelled = false;
    if (spinKey !== spinRef.current.startKey) {
      spinRef.current = {
        active: true,
        progress: 0,
        startKey: spinKey,
        swapped: false,
      };
      appliedUrlRef.current = liveryUrl;
      // Texture swaps smoothly halfway through the spin inside useFrame
      loadTexture(liveryUrl).catch(() => {});
    } else {
      appliedUrlRef.current = liveryUrl;
      loadTexture(liveryUrl)
        .then((tex) => {
          if (cancelled) return;
          baseMaterials.forEach((mat) => {
            mat.map = tex;
            mat.needsUpdate = true;
          });
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [liveryUrl, spinKey, baseMaterials]);

  // Smooth 3D turntable spin when switching buses
  useFrame((_, rawDelta) => {
    const s = spinRef.current;
    if (!s.active || !groupRef.current) return;

    const delta = Math.min(rawDelta, 0.05);
    s.progress = Math.min(1, s.progress + delta * 1.15);

    // Cubic ease-in-out full 360° spin
    const t = s.progress;
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    groupRef.current.rotation.y = eased * Math.PI * 2;

    // Slight dramatic lift/settle peak mid-spin
    groupRef.current.position.y = Math.sin(eased * Math.PI) * 0.14;

    // Swap livery texture right at peak turn speed
    if (t >= 0.42 && !s.swapped) {
      s.swapped = true;
      const tex = texCacheRef.current.get(appliedUrlRef.current);
      if (tex) {
        baseMaterials.forEach((mat) => {
          mat.map = tex;
          mat.needsUpdate = true;
        });
      }
    }

    if (t >= 1) {
      s.active = false;
      groupRef.current.rotation.y = 0;
      groupRef.current.position.y = 0;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        pointerDownRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
      }}
      onPointerUp={(e) => {
        const start = pointerDownRef.current;
        pointerDownRef.current = null;
        if (!start) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        const dt = Date.now() - start.time;
        // True tap/click (NOT a 360° drag rotation!) opens interior & full motion tour
        if (dx * dx + dy * dy < 81 && dt < 360) {
          onBusTap?.();
        }
      }}
    >
      <primitive object={sceneClone} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
