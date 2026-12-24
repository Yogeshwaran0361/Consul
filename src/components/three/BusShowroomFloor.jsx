import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { LIGHTING_MODES } from './sceneConfig';

/**
 * Dark reflective studio floor with subtle golden showroom rings and
 * animated highway lane dashes during "The Journey" camera chapter.
 */
export default function BusShowroomFloor({
  mode = 'signature',
  roadSpeed = 0,
}) {
  const preset = LIGHTING_MODES[mode] || LIGHTING_MODES.signature;
  const dashesRef = useRef(null);

  useFrame((_, delta) => {
    if (!dashesRef.current || roadSpeed <= 0) return;
    dashesRef.current.children.forEach((dash) => {
      dash.position.z -= delta * 7.5 * roadSpeed;
      if (dash.position.z < -16) {
        dash.position.z += 32;
      }
    });
  });

  const dashPositions = [-14, -10, -6, -2, 2, 6, 10, 14];

  return (
    <group>
      {/* Main Studio Floor Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[32, 64]} />
        <meshStandardMaterial
          color={preset.floor}
          roughness={0.34}
          metalness={0.45}
        />
      </mesh>

      {/* Concentric Golden Showroom Rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <ringGeometry args={[4.6, 4.66, 96]} />
        <meshBasicMaterial
          color={preset.ringColor}
          transparent
          opacity={roadSpeed > 0.5 ? 0.14 : 0.42}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[6.1, 6.13, 96]} />
        <meshBasicMaterial
          color="#F5F3EE"
          transparent
          opacity={roadSpeed > 0.5 ? 0.06 : 0.14}
        />
      </mesh>

      {/* Stylized Highway Lane Dashes (active during Chapter 5 "The Journey") */}
      <group ref={dashesRef} visible={roadSpeed > 0}>
        {dashPositions.map((z) => (
          <group key={z} position={[0, 0.012, z]}>
            <mesh position={[-2.6, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.1, 1.8]} />
              <meshBasicMaterial color="#FFE4A1" transparent opacity={0.42} />
            </mesh>
            <mesh position={[2.6, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.1, 1.8]} />
              <meshBasicMaterial color="#FFE4A1" transparent opacity={0.42} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
