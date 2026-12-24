import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { LIGHTING_MODES } from './sceneConfig';

/**
 * Procedural offline-ready studio lighting rig (zero external HDR downloads).
 * Supports Signature Sabari, Studio, Night, and Golden Hour lighting modes.
 */
export default function StudioLighting({
  mode = 'signature',
  sweepActive = false,
  isMobile = false,
}) {
  const preset = LIGHTING_MODES[mode] || LIGHTING_MODES.signature;
  const sweepRef = useRef(null);

  useFrame(({ clock }) => {
    if (sweepActive && sweepRef.current) {
      const t = clock.getElapsedTime();
      sweepRef.current.position.x = Math.sin(t * 0.55) * 6.5;
    }
  });

  return (
    <>
      <color attach="background" args={[preset.bg]} />
      <fog attach="fog" args={[preset.fog, 14, 34]} />

      <ambientLight intensity={preset.ambient} color="#F5F3EE" />
      <hemisphereLight
        intensity={preset.ambient * 0.9}
        color={preset.keyColor}
        groundColor="#0A0C10"
      />

      {/* Key Directional Light */}
      <directionalLight
        position={preset.keyPos}
        intensity={preset.keyIntensity}
        color={preset.keyColor}
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />

      {/* Golden Rim Light */}
      <directionalLight
        position={preset.rimPos}
        intensity={preset.rimIntensity}
        color={preset.rimColor}
      />

      {/* Cool Soft Fill */}
      <directionalLight
        position={[-4, 3, 7]}
        intensity={preset.fillIntensity}
        color={preset.fillColor}
      />

      {/* Travelling Studio Reflection Light Sweep */}
      {sweepActive && (
        <pointLight
          ref={sweepRef}
          position={[0, 2.8, 3.6]}
          intensity={14}
          distance={12}
          decay={2}
          color="#FFE4A1"
        />
      )}

      {/* Subtle Headlight Glow Pools when night / signature / golden */}
      {preset.headlights && (
        <group position={[0, 0.72, 3.7]}>
          <pointLight
            position={[0.72, 0, 0.35]}
            intensity={8}
            distance={9}
            decay={2}
            color="#FFF2CC"
          />
          <pointLight
            position={[-0.72, 0, 0.35]}
            intensity={8}
            distance={9}
            decay={2}
            color="#FFF2CC"
          />
        </group>
      )}

      {/* Offline Procedural Softbox Environment for Realistic Glass & Paint */}
      <Environment resolution={isMobile ? 128 : 256} frames={1} environmentIntensity={preset.envIntensity}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F5F3EE"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[16, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFE4A1"
          position={[9, 3, 3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[12, 2.4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#9DB8E0"
          position={[-9, 4, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 3, 1]}
        />
      </Environment>

      {/* Ground Contact Shadow */}
      <ContactShadows
        position={[0, 0.015, 0]}
        opacity={0.72}
        scale={16}
        blur={2.1}
        far={5}
        resolution={isMobile ? 256 : 512}
        color="#000000"
      />
    </>
  );
}
