import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const INTERIOR_THEMES = {
  blue: {
    seat: '#0E3F9C',
    seatAccent: '#DCE6F5',
    headrest: '#F5F7FA',
    floor: '#1A1F28',
    aisle: '#10151F',
    trim: '#D9A441',
    wall: '#202633',
    ceiling: '#151A24',
    ledLeft: '#3B82F6',
    ledRight: '#FFE4A1',
    rack: '#232A38',
    windowTint: '#0D213B',
  },
  graphic: {
    seat: '#1E2129',
    seatAccent: '#E11D48',
    headrest: '#F5F3EE',
    floor: '#14161C',
    aisle: '#0C0E13',
    trim: '#22D3EE',
    wall: '#1B1E28',
    ceiling: '#11131A',
    ledLeft: '#22D3EE',
    ledRight: '#F43F5E',
    rack: '#1F2330',
    windowTint: '#161B2E',
  },
  maroon: {
    seat: '#7A0F24',
    seatAccent: '#F0DEC0',
    headrest: '#FFF4DC',
    floor: '#241812',
    aisle: '#4A121D',
    trim: '#D9A441',
    wall: '#2A1D1B',
    ceiling: '#1A1312',
    ledLeft: '#FFE4A1',
    ledRight: '#F5B93A',
    rack: '#30201C',
    windowTint: '#1F1418',
  },
};

function SeatPair({ x, z, theme, faceSign = -1 }) {
  // 2 seats side by side (outer + aisle), contoured cushion + reclined backrest + headrest + armrest
  return (
    <group position={[x, 0, z]} rotation={[0, faceSign < 0 ? Math.PI : 0, 0]}>
      {[-0.27, 0.27].map((sx, idx) => (
        <group key={idx} position={[sx, 0, 0]}>
          {/* Seat base pedestal */}
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[0.36, 0.42, 0.36]} />
            <meshStandardMaterial color="#12141A" roughness={0.65} metalness={0.35} />
          </mesh>
          {/* Cushion */}
          <mesh position={[0, 0.45, 0.04]} castShadow>
            <boxGeometry args={[0.48, 0.11, 0.48]} />
            <meshStandardMaterial color={theme.seat} roughness={0.58} metalness={0.08} />
          </mesh>
          {/* Front cushion bolstering accent */}
          <mesh position={[0, 0.45, 0.27]}>
            <boxGeometry args={[0.48, 0.09, 0.04]} />
            <meshStandardMaterial color={theme.seatAccent} roughness={0.5} />
          </mesh>
          {/* Reclined Backrest */}
          <group position={[0, 0.5, -0.19]} rotation={[-0.18, 0, 0]}>
            <mesh position={[0, 0.32, 0]} castShadow>
              <boxGeometry args={[0.46, 0.64, 0.11]} />
              <meshStandardMaterial color={theme.seat} roughness={0.56} metalness={0.08} />
            </mesh>
            {/* Side piping strip */}
            <mesh position={[0, 0.32, 0.058]}>
              <boxGeometry args={[0.32, 0.44, 0.015]} />
              <meshStandardMaterial color={theme.seatAccent} roughness={0.48} />
            </mesh>
            {/* Plush Headrest Cover */}
            <mesh position={[0, 0.64, 0.01]}>
              <boxGeometry args={[0.34, 0.18, 0.12]} />
              <meshStandardMaterial color={theme.headrest} roughness={0.62} />
            </mesh>
          </group>
        </group>
      ))}
      {/* Center + outer armrests */}
      {[-0.52, 0, 0.52].map((ax) => (
        <mesh key={ax} position={[ax, 0.62, 0.02]}>
          <boxGeometry args={[0.045, 0.05, 0.34]} />
          <meshStandardMaterial color="#1B1F27" roughness={0.45} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

const CABIN_CAMERA_SHOTS = {
  cabin: { pos: [0, 1.55, 5.1], target: [0, 1.12, -3.6] },
  seats: { pos: [0.35, 1.18, 2.2], target: [-0.95, 0.85, -0.8] },
  ceiling: { pos: [0, 1.05, 3.8], target: [0, 2.35, -3.5] },
};

function CabinCameraRig({ shot, playing }) {
  const { camera } = useThree();
  const pos = useRef(new THREE.Vector3(...CABIN_CAMERA_SHOTS.cabin.pos));
  const look = useRef(new THREE.Vector3(...CABIN_CAMERA_SHOTS.cabin.target));

  useFrame(({ clock }, rawDelta) => {
    if (!playing) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const cfg = CABIN_CAMERA_SHOTS[shot] || CABIN_CAMERA_SHOTS.cabin;

    // Gentle living camera motion inside the cabin like an automotive commercial
    const driftX = shot === 'seats' ? Math.sin(t * 0.65) * 0.25 : Math.sin(t * 0.45) * 0.12;
    const driftZ = shot === 'cabin' ? Math.sin(t * 0.4) * 0.55 : Math.cos(t * 0.5) * 0.18;

    pos.current.set(cfg.pos[0] + driftX, cfg.pos[1], cfg.pos[2] + driftZ);
    look.current.set(cfg.target[0], cfg.target[1], cfg.target[2]);

    camera.position.lerp(pos.current, 1 - Math.exp(-3.4 * delta));
    camera.lookAt(look.current);
  });

  return null;
}

/**
 * Real-time interactive 3D luxury coach cabin interior.
 * Colored live to match the selected exterior bus edition (Royal Blue / Custom Graphic / Maroon Gold).
 */
export default function BusInterior3D({
  edition = 'blue',
  shot = 'cabin',
  playing = true,
  onUserInteract,
}) {
  const theme = INTERIOR_THEMES[edition] || INTERIOR_THEMES.blue;
  const rows = useMemo(() => [-4.2, -3.1, -2.0, -0.9, 0.2, 1.3, 2.4, 3.5], []);
  const windowSlots = useMemo(() => [-4.4, -2.9, -1.4, 0.1, 1.6, 3.1, 4.4], []);

  return (
    <>
      <color attach="background" args={[theme.ceiling]} />
      <fog attach="fog" args={[theme.ceiling, 8, 17]} />

      <ambientLight intensity={0.48} color="#F5F3EE" />
      <pointLight position={[0, 2.35, 3.5]} intensity={14} distance={10} decay={2} color={theme.ledLeft} />
      <pointLight position={[0, 2.35, 0]} intensity={16} distance={10} decay={2} color={theme.ledRight} />
      <pointLight position={[0, 2.35, -3.5]} intensity={14} distance={10} decay={2} color={theme.ledLeft} />

      <Environment resolution={128} frames={1} environmentIntensity={0.65}>
        <Lightformer form="rect" intensity={2} color={theme.ledRight} position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[2, 12, 1]} />
        <Lightformer form="rect" intensity={1.5} color={theme.ledLeft} position={[4, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[12, 2, 1]} />
      </Environment>

      {/* Cabin Shell */}
      <group>
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[3.2, 12.2]} />
          <meshStandardMaterial color={theme.floor} roughness={0.62} metalness={0.18} />
        </mesh>

        {/* Center Aisle Runner + Glowing Gold Trim Strips */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
          <planeGeometry args={[0.72, 11.6]} />
          <meshStandardMaterial color={theme.aisle} roughness={0.75} />
        </mesh>
        {[-0.37, 0.37].map((tx) => (
          <mesh key={tx} position={[tx, 0.015, 0]}>
            <boxGeometry args={[0.025, 0.012, 11.6]} />
            <meshBasicMaterial color={theme.trim} />
          </mesh>
        ))}

        {/* Curved Ceiling */}
        <mesh position={[0, 2.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.2, 12.2]} />
          <meshStandardMaterial color={theme.ceiling} roughness={0.7} />
        </mesh>

        {/* Side Lower Walls */}
        {[-1.58, 1.58].map((wx) => (
          <mesh key={wx} position={[wx, 0.55, 0]}>
            <boxGeometry args={[0.08, 1.1, 12.2]} />
            <meshStandardMaterial color={theme.wall} roughness={0.65} />
          </mesh>
        ))}

        {/* Upper Window Header & Side Pillars */}
        {[-1.58, 1.58].map((wx) => (
          <group key={`win-${wx}`}>
            <mesh position={[wx, 2.22, 0]}>
              <boxGeometry args={[0.1, 0.65, 12.2]} />
              <meshStandardMaterial color={theme.wall} roughness={0.65} />
            </mesh>
            {/* Panoramic Tinted Glass */}
            <mesh position={[wx > 0 ? wx - 0.02 : wx + 0.02, 1.55, 0]}>
              <boxGeometry args={[0.02, 0.9, 11.8]} />
              <meshPhysicalMaterial
                color={theme.windowTint}
                emissive={theme.ledLeft}
                emissiveIntensity={0.08}
                roughness={0.08}
                metalness={0.25}
              />
            </mesh>
            {windowSlots.map((wz) => (
              <mesh key={wz} position={[wx, 1.55, wz]}>
                <boxGeometry args={[0.1, 0.95, 0.14]} />
                <meshStandardMaterial color="#12141A" roughness={0.5} metalness={0.4} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Overhead Luggage Racks */}
        {[-1.08, 1.08].map((rx) => (
          <mesh key={rx} position={[rx, 2.18, 0]}>
            <boxGeometry args={[0.92, 0.14, 11.2]} />
            <meshStandardMaterial color={theme.rack} roughness={0.55} metalness={0.25} />
          </mesh>
        ))}

        {/* Ambient LED Ceiling Light Coves */}
        <mesh position={[-0.56, 2.48, 0]}>
          <boxGeometry args={[0.06, 0.03, 10.8]} />
          <meshBasicMaterial color={theme.ledLeft} />
        </mesh>
        <mesh position={[0.56, 2.48, 0]}>
          <boxGeometry args={[0.06, 0.03, 10.8]} />
          <meshBasicMaterial color={theme.ledRight} />
        </mesh>
        <mesh position={[0, 2.51, 0]}>
          <boxGeometry args={[0.08, 0.02, 10.4]} />
          <meshBasicMaterial color="#FFF5DC" />
        </mesh>

        {/* Rear Bulkhead Wall */}
        <mesh position={[0, 1.28, -5.8]}>
          <boxGeometry args={[3.2, 2.6, 0.16]} />
          <meshStandardMaterial color={theme.wall} roughness={0.7} />
        </mesh>

        {/* Front Panoramic Windshield Frame + Subtle Horizon Glow */}
        <mesh position={[0, 1.45, 5.8]}>
          <boxGeometry args={[3.0, 1.85, 0.06]} />
          <meshStandardMaterial
            color="#0B1320"
            emissive={theme.ledRight}
            emissiveIntensity={0.14}
            roughness={0.12}
            metalness={0.5}
          />
        </mesh>

        {/* Overhead Coach LCD Screen */}
        <mesh position={[0, 2.24, -1.6]}>
          <boxGeometry args={[0.78, 0.42, 0.05]} />
          <meshStandardMaterial
            color="#090B10"
            emissive={theme.ledLeft}
            emissiveIntensity={0.28}
            roughness={0.18}
          />
        </mesh>

        {/* 2 + 2 Luxury Reclining Seat Rows (8 rows each side = 32 seats visible!) */}
        {rows.map((rz) => (
          <group key={rz}>
            <SeatPair x={-0.98} z={rz} theme={theme} faceSign={-1} />
            <SeatPair x={0.98} z={rz} theme={theme} faceSign={-1} />
          </group>
        ))}
      </group>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        target={[0, 1.2, -1.0]}
        onStart={() => onUserInteract?.()}
      />

      <CabinCameraRig shot={shot} playing={playing} />
    </>
  );
}
