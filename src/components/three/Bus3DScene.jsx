import { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import BusModel from './BusModel';
import StudioLighting from './StudioLighting';
import BusShowroomFloor from './BusShowroomFloor';
import CinematicCameraRig from './CinematicCameraRig';
import ScrollCameraController from './ScrollCameraController';
import ErrorBoundary3D from './ErrorBoundary3D';
import SceneFallback from './SceneFallback';

/**
 * Reusable R3F 3D Coach Bus Canvas.
 * - Adaptive DPR (max 1.25 mobile, 1.75 desktop)
 * - Pauses loop when offscreen (`frameloop="demand"`)
 * - Disables mouse-wheel zoom so normal page scrolling is never hijacked
 * - Graceful WebGL error boundary + context loss fallback
 */
export default function Bus3DScene({
  mode = 'interactive', // 'interactive' | 'scroll' | 'hero'
  lightingMode = 'signature',
  liveryUrl = '/models/textures/livery-blue.jpg',
  spinKey = 0,
  cameraPos = [6.4, 2.25, 6.0],
  cameraTarget = [0, 1.1, 0],
  presetActive = false,
  onUserInteract,
  onBusTap,
  scrollProgressRef,
  roadSpeed = 0,
  sweepActive = false,
  isMobile = false,
  inView = true,
  onReady,
  className = '',
}) {
  const controlsRef = useRef(null);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <SceneFallback
        label="3D view paused — Authentic Handover"
        className={className}
      />
    );
  }

  return (
    <ErrorBoundary3D
      fallback={
        <SceneFallback
          label="Authentic Handover Showcase"
          className={className}
        />
      }
    >
      <div className={`relative h-full w-full ${className}`}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          frameloop={inView ? 'always' : 'demand'}
          camera={{
            position: isMobile ? [10.4, 3.0, 9.6] : cameraPos,
            fov: isMobile ? 44 : 34,
            near: 0.2,
            far: 80,
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
            onReady?.();
          }}
          className="h-full w-full touch-pan-y"
        >
          <StudioLighting
            mode={lightingMode}
            sweepActive={sweepActive}
            isMobile={isMobile}
          />

          <Suspense fallback={null}>
            <BusModel
              liveryUrl={liveryUrl}
              spinKey={spinKey}
              castShadow={!isMobile}
              onBusTap={onBusTap}
            />
          </Suspense>

          <BusShowroomFloor mode={lightingMode} roadSpeed={roadSpeed} />

          {mode === 'scroll' && (
            <ScrollCameraController
              progressRef={scrollProgressRef}
              active={true}
              isMobile={isMobile}
            />
          )}

          {mode === 'hero' && (
            <CinematicCameraRig
              targetPos={isMobile ? [8.2, 2.4, 7.6] : cameraPos}
              targetLook={cameraTarget}
              active={true}
              smoothness={2.2}
            />
          )}

          {mode === 'interactive' && (
            <>
              <OrbitControls
                ref={controlsRef}
                makeDefault
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                minDistance={isMobile ? 6.6 : 5.2}
                maxDistance={15.5}
                minPolarAngle={0.28}
                maxPolarAngle={Math.PI / 2 - 0.04}
                onStart={() => onUserInteract?.()}
              />
              <CinematicCameraRig
                targetPos={
                  isMobile
                    ? [cameraPos[0] * 1.48, Math.max(cameraPos[1] * 1.15, 2.5), cameraPos[2] * 1.48]
                    : cameraPos
                }
                targetLook={cameraTarget}
                active={presetActive}
                controlsRef={controlsRef}
                smoothness={4.5}
              />
            </>
          )}
        </Canvas>
      </div>
    </ErrorBoundary3D>
  );
}
