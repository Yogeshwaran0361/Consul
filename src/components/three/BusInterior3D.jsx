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
  emerald: {
    seat: '#0B6B63',
    seatAccent: '#F0DEC0',
    headrest: '#F8F5EC',
    floor: '#162020',
    aisle: '#0C1717',
    trim: '#D9A441',
    wall: '#1A2827',
    ceiling: '#101A19',
    ledLeft: '#14B8A6',
    ledRight: '#FFE4A1',
    rack: '#1D2C2B',
    windowTint: '#0A2424',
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

const PASSENGER_COLORS = [
  { shirt: '#E2E8F0', skin: '#C68E64', hair: '#181412' },
  { shirt: '#D97706', skin: '#A66F48', hair: '#141110' },
  { shirt: '#2563EB', skin: '#B97E55', hair: '#1D1815' },
  { shirt: '#059669', skin: '#9F6741', hair: '#120F0E' },
  { shirt: '#DB2777', skin: '#C28A60', hair: '#191412' },
  { shirt: '#7C3AED', skin: '#B0764E', hair: '#14100E' },
  { shirt: '#DC2626', skin: '#C69066', hair: '#161311' },
  { shirt: '#0284C7', skin: '#A46C46', hair: '#110E0D' },
];

/** Stylized 3D seated passenger with subtle road-ride breathing sway */
function PassengerFigure({ position, palette, seed = 0 }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = Math.sin(t * 2.1 + seed) * 0.025;
    ref.current.position.y = position[1] + Math.sin(t * 3.4 + seed) * 0.008;
  });

  return (
    <group ref={ref} position={position}>
      {/* Legs */}
      <mesh position={[-0.08, 0.34, 0.14]} rotation={[1.35, 0, 0]}>
        <capsuleGeometry args={[0.055, 0.24, 4, 8]} />
        <meshStandardMaterial color="#1F242E" roughness={0.85} />
      </mesh>
      <mesh position={[0.08, 0.34, 0.14]} rotation={[1.35, 0, 0]}>
        <capsuleGeometry args={[0.055, 0.24, 4, 8]} />
        <meshStandardMaterial color="#1F242E" roughness={0.85} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.72, -0.02]}>
        <capsuleGeometry args={[0.135, 0.26, 6, 10]} />
        <meshStandardMaterial color={palette.shirt} roughness={0.75} />
      </mesh>
      {/* Shoulders / Arms */}
      <mesh position={[-0.17, 0.72, 0.05]} rotation={[0.45, 0, 0.2]}>
        <capsuleGeometry args={[0.045, 0.22, 4, 8]} />
        <meshStandardMaterial color={palette.shirt} roughness={0.75} />
      </mesh>
      <mesh position={[0.17, 0.72, 0.05]} rotation={[0.45, 0, -0.2]}>
        <capsuleGeometry args={[0.045, 0.22, 4, 8]} />
        <meshStandardMaterial color={palette.shirt} roughness={0.75} />
      </mesh>
      {/* Neck & Head */}
      <mesh position={[0, 1.07, 0.01]}>
        <sphereGeometry args={[0.115, 14, 14]} />
        <meshStandardMaterial color={palette.skin} roughness={0.62} />
      </mesh>
      {/* Hair Cap */}
      <mesh position={[0, 1.11, -0.015]}>
        <sphereGeometry args={[0.116, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={palette.hair} roughness={0.85} />
      </mesh>
    </group>
  );
}

/** Animated 3D Conductor walking slowly down the aisle issuing tickets! */
function ConductorFigure() {
  const groupRef = useRef(null);
  const armRef = useRef(null);
  const legLRef = useRef(null);
  const legRRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      // Walks smoothly along the aisle between front and mid cabin
      groupRef.current.position.z = Math.sin(t * 0.34) * 2.1;
      groupRef.current.position.y = Math.abs(Math.sin(t * 3.0)) * 0.025;
      // Turns slightly left/right to hand tickets to passengers!
      groupRef.current.rotation.y = Math.sin(t * 0.68) * 0.85;
    }
    if (armRef.current) {
      // Raises handheld ticket machine / extends ticket gently
      armRef.current.rotation.x = -0.95 + Math.sin(t * 2.4) * 0.25;
    }
    if (legLRef.current && legRRef.current) {
      const stride = Math.sin(t * 3.0) * 0.22;
      legLRef.current.rotation.x = stride;
      legRRef.current.rotation.x = -stride;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0.5]}>
      {/* Left & Right Legs (Khaki uniform trousers) */}
      <group ref={legLRef} position={[-0.09, 0.48, 0]}>
        <mesh position={[0, -0.1, 0]}>
          <capsuleGeometry args={[0.06, 0.52, 4, 8]} />
          <meshStandardMaterial color="#8A7654" roughness={0.82} />
        </mesh>
      </group>
      <group ref={legRRef} position={[0.09, 0.48, 0]}>
        <mesh position={[0, -0.1, 0]}>
          <capsuleGeometry args={[0.06, 0.52, 4, 8]} />
          <meshStandardMaterial color="#8A7654" roughness={0.82} />
        </mesh>
      </group>
      {/* Torso (Classic Tamil Nadu Conductor Khaki Shirt) */}
      <mesh position={[0, 1.05, 0]}>
        <capsuleGeometry args={[0.155, 0.38, 6, 12]} />
        <meshStandardMaterial color="#B59B6D" roughness={0.72} />
      </mesh>
      {/* Leather Ticket Shoulder Bag */}
      <mesh position={[0.2, 0.88, 0.04]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.09, 0.22, 0.2]} />
        <meshStandardMaterial color="#2A1D16" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.12, 0.02]} rotation={[0, 0, -0.58]}>
        <boxGeometry args={[0.035, 0.58, 0.19]} />
        <meshStandardMaterial color="#1E140F" roughness={0.65} />
      </mesh>
      {/* Ticket Issuing Arm + Glowing Handheld Machine */}
      <group ref={armRef} position={[0.2, 1.24, 0.04]}>
        <mesh position={[0, -0.15, 0.1]}>
          <capsuleGeometry args={[0.048, 0.28, 4, 8]} />
          <meshStandardMaterial color="#B59B6D" roughness={0.72} />
        </mesh>
        <mesh position={[0, -0.25, 0.26]}>
          <boxGeometry args={[0.08, 0.12, 0.04]} />
          <meshStandardMaterial color="#1E293B" emissive="#38BDF8" emissiveIntensity={0.45} />
        </mesh>
        {/* Paper Ticket Slip */}
        <mesh position={[0, -0.22, 0.33]}>
          <boxGeometry args={[0.07, 0.01, 0.1]} />
          <meshStandardMaterial color="#FFF4DC" />
        </mesh>
      </group>
      {/* Other Arm */}
      <mesh position={[-0.2, 1.05, 0.02]} rotation={[0.2, 0, 0.12]}>
        <capsuleGeometry args={[0.048, 0.3, 4, 8]} />
        <meshStandardMaterial color="#B59B6D" roughness={0.72} />
      </mesh>
      {/* Head & Hair */}
      <mesh position={[0, 1.49, 0]}>
        <sphereGeometry args={[0.125, 16, 16]} />
        <meshStandardMaterial color="#B57A52" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.535, -0.015]}>
        <sphereGeometry args={[0.127, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#141110" roughness={0.85} />
      </mesh>
    </group>
  );
}

/** Front Driver Cockpit + Animated Steering Wheel + Driver Driving Forward! */
function DriverCockpit({ theme }) {
  const wheelRef = useRef(null);
  const driverRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (wheelRef.current) {
      // Smooth realistic highway steering corrections
      wheelRef.current.rotation.z = Math.sin(t * 0.9) * 0.35 + Math.sin(t * 2.1) * 0.06;
    }
    if (driverRef.current) {
      driverRef.current.position.y = Math.sin(t * 3.8) * 0.008;
      driverRef.current.rotation.z = Math.sin(t * 1.4) * 0.02;
    }
  });

  return (
    <group position={[0, 0, 4.95]}>
      {/* Full Dashboard Console */}
      <mesh position={[0, 0.72, 0.52]}>
        <boxGeometry args={[2.95, 0.78, 0.65]} />
        <meshStandardMaterial color="#11141B" roughness={0.55} metalness={0.2} />
      </mesh>
      {/* Glowing Instrument Gauge Cluster */}
      <mesh position={[0.78, 1.05, 0.24]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[0.62, 0.22]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>
      <mesh position={[0.78, 1.05, 0.245]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[0.52, 0.14]} />
        <meshBasicMaterial color="#0A1220" />
      </mesh>
      {/* Tiny Amber Speed Indicator */}
      <mesh position={[0.78, 1.05, 0.25]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[0.16, 0.05]} />
        <meshBasicMaterial color="#FFE4A1" />
      </mesh>

      {/* Steering Column + Turning Wheel (Right-hand drive for India!) */}
      <group position={[0.78, 0.94, -0.02]} rotation={[0.58, 0, 0]}>
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.055, 0.36, 12]} />
          <meshStandardMaterial color="#1D222D" roughness={0.5} />
        </mesh>
        <group ref={wheelRef} position={[0, 0, -0.04]}>
          <mesh>
            <torusGeometry args={[0.25, 0.026, 10, 28]} />
            <meshStandardMaterial color="#181C24" roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.48, 0.035, 0.03]} />
            <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.04, 0.24, 0.03]} />
            <meshStandardMaterial color="#374151" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
            <meshStandardMaterial color={theme.trim} metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Driver Seat */}
      <group position={[0.78, 0, -0.58]}>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[0.38, 0.44, 0.38]} />
          <meshStandardMaterial color="#141820" />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <boxGeometry args={[0.52, 0.1, 0.5]} />
          <meshStandardMaterial color="#2C3440" />
        </mesh>
        <mesh position={[0, 0.84, -0.22]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[0.5, 0.72, 0.1]} />
          <meshStandardMaterial color="#2C3440" />
        </mesh>
      </group>

      {/* Seated Animated Bus Driver (hands reaching onto steering wheel!) */}
      <group ref={driverRef} position={[0.78, 0, -0.54]}>
        <mesh position={[0, 0.74, 0]}>
          <capsuleGeometry args={[0.145, 0.3, 6, 12]} />
          <meshStandardMaterial color="#C8B082" roughness={0.7} />
        </mesh>
        <mesh position={[-0.2, 0.9, 0.24]} rotation={[1.22, 0, -0.18]}>
          <capsuleGeometry args={[0.046, 0.36, 4, 8]} />
          <meshStandardMaterial color="#C8B082" roughness={0.7} />
        </mesh>
        <mesh position={[0.2, 0.9, 0.24]} rotation={[1.22, 0, 0.18]}>
          <capsuleGeometry args={[0.046, 0.36, 4, 8]} />
          <meshStandardMaterial color="#C8B082" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.13, 0.04]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#AD734C" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.17, 0.02]}>
          <sphereGeometry args={[0.122, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#120F0E" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

/** Moving roadside lights outside the windows so the bus feels genuinely on the road! */
function MovingHighwayLights() {
  const groupRef = useRef(null);
  const poles = useMemo(() => [-10, -4, 2, 8, 14, 20], []);

  useFrame((_, rawDelta) => {
    if (!groupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    groupRef.current.children.forEach((child) => {
      child.position.z -= delta * 11;
      if (child.position.z < -12) child.position.z += 36;
    });
  });

  return (
    <group ref={groupRef}>
      {poles.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-3.2, 1.8, 0]}>
            <boxGeometry args={[0.12, 0.65, 0.35]} />
            <meshBasicMaterial color="#FFE4A1" />
          </mesh>
          <mesh position={[3.2, 1.8, 0]}>
            <boxGeometry args={[0.12, 0.65, 0.35]} />
            <meshBasicMaterial color="#FFE4A1" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SeatPair({ x, z, theme, passengers = [] }) {
  return (
    <group position={[x, 0, z]}>
      {[-0.27, 0.27].map((sx, idx) => (
        <group key={idx} position={[sx, 0, 0]}>
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[0.36, 0.42, 0.36]} />
            <meshStandardMaterial color="#12141A" roughness={0.65} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.45, 0.04]} castShadow>
            <boxGeometry args={[0.48, 0.11, 0.48]} />
            <meshStandardMaterial color={theme.seat} roughness={0.58} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.45, 0.27]}>
            <boxGeometry args={[0.48, 0.09, 0.04]} />
            <meshStandardMaterial color={theme.seatAccent} roughness={0.5} />
          </mesh>
          <group position={[0, 0.5, -0.19]} rotation={[-0.16, 0, 0]}>
            <mesh position={[0, 0.32, 0]} castShadow>
              <boxGeometry args={[0.46, 0.64, 0.11]} />
              <meshStandardMaterial color={theme.seat} roughness={0.56} metalness={0.08} />
            </mesh>
            <mesh position={[0, 0.32, 0.058]}>
              <boxGeometry args={[0.32, 0.44, 0.015]} />
              <meshStandardMaterial color={theme.seatAccent} roughness={0.48} />
            </mesh>
            <mesh position={[0, 0.64, 0.01]}>
              <boxGeometry args={[0.34, 0.18, 0.12]} />
              <meshStandardMaterial color={theme.headrest} roughness={0.62} />
            </mesh>
          </group>
          {passengers[idx] && (
            <PassengerFigure
              position={[0, 0.14, 0.04]}
              palette={passengers[idx].palette}
              seed={passengers[idx].seed}
            />
          )}
        </group>
      ))}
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
  // Looking down aisle straight at conductor issuing tickets + passengers + driver ahead
  cabin: { pos: [0, 1.62, -3.9], target: [0, 1.18, 3.8] },
  // Close-up across smiling/relaxed seated passengers + panoramic window motion
  seats: { pos: [0.35, 1.24, -1.6], target: [-0.9, 1.0, 1.4] },
  // Driver cockpit view over shoulder looking at steering wheel, glowing gauges & road ahead
  driver: { pos: [-0.35, 1.5, 3.35], target: [0.78, 1.05, 5.45] },
  // Tilt up showing LED ceiling strip & overhead luggage racks
  ceiling: { pos: [0, 1.08, -2.8], target: [0, 2.38, 3.6] },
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

    const driftX = shot === 'seats' ? Math.sin(t * 0.65) * 0.22 : Math.sin(t * 0.45) * 0.1;
    const driftZ = shot === 'cabin' ? Math.sin(t * 0.42) * 0.65 : Math.cos(t * 0.5) * 0.12;

    pos.current.set(cfg.pos[0] + driftX, cfg.pos[1], cfg.pos[2] + driftZ);
    look.current.set(cfg.target[0], cfg.target[1], cfg.target[2]);

    camera.position.lerp(pos.current, 1 - Math.exp(-3.4 * delta));
    camera.lookAt(look.current);
  });

  return null;
}

/**
 * Real-time animated 3D coach interior featuring seated passengers,
 * a walking ticket conductor, a driving bus driver at the wheel,
 * and moving roadside highway lights outside the windows!
 */
export default function BusInterior3D({
  edition = 'blue',
  shot = 'cabin',
  playing = true,
  onUserInteract,
}) {
  const theme = INTERIOR_THEMES[edition] || INTERIOR_THEMES.blue;

  const rowDefs = useMemo(
    () => [
      { z: -3.5, left: [0, 1], right: [2, null] },
      { z: -2.4, left: [3, null], right: [4, 5] },
      { z: -1.3, left: [6, 7], right: [0, null] },
      { z: -0.2, left: [null, 2], right: [1, 3] },
      { z: 0.9, left: [4, 5], right: [6, null] },
      { z: 2.0, left: [7, null], right: [2, 0] },
      { z: 3.1, left: [1, 4], right: [5, 3] },
    ],
    []
  );

  const windowSlots = useMemo(() => [-4.4, -2.9, -1.4, 0.1, 1.6, 3.1, 4.4], []);

  const mapPassengers = (arr, rowIdx) =>
    arr.map((pIdx, sIdx) =>
      pIdx === null
        ? null
        : { palette: PASSENGER_COLORS[pIdx], seed: rowIdx * 1.7 + sIdx * 0.9 }
    );

  return (
    <>
      <color attach="background" args={['#090C12']} />
      <fog attach="fog" args={['#090C12', 9, 19]} />

      <ambientLight intensity={0.55} color="#F5F3EE" />
      <pointLight position={[0, 2.35, 3.5]} intensity={16} distance={11} decay={2} color={theme.ledLeft} />
      <pointLight position={[0, 2.35, 0]} intensity={18} distance={11} decay={2} color={theme.ledRight} />
      <pointLight position={[0, 2.35, -3.5]} intensity={15} distance={11} decay={2} color={theme.ledLeft} />

      <Environment resolution={128} frames={1} environmentIntensity={0.65}>
        <Lightformer form="rect" intensity={2} color={theme.ledRight} position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[2, 12, 1]} />
        <Lightformer form="rect" intensity={1.5} color={theme.ledLeft} position={[4, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[12, 2, 1]} />
      </Environment>

      <MovingHighwayLights />

      <group>
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[3.2, 12.2]} />
          <meshStandardMaterial color={theme.floor} roughness={0.62} metalness={0.18} />
        </mesh>

        {/* Center Aisle Runner + Glowing Gold Trim */}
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

        {/* Ceiling */}
        <mesh position={[0, 2.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.2, 12.2]} />
          <meshStandardMaterial color={theme.ceiling} roughness={0.7} />
        </mesh>

        {/* Side Walls & Semi-transparent Panoramic Windows showing passing lights! */}
        {[-1.58, 1.58].map((wx) => (
          <group key={`wall-${wx}`}>
            <mesh position={[wx, 0.55, 0]}>
              <boxGeometry args={[0.08, 1.1, 12.2]} />
              <meshStandardMaterial color={theme.wall} roughness={0.65} />
            </mesh>
            <mesh position={[wx, 2.22, 0]}>
              <boxGeometry args={[0.1, 0.65, 12.2]} />
              <meshStandardMaterial color={theme.wall} roughness={0.65} />
            </mesh>
            <mesh position={[wx > 0 ? wx - 0.02 : wx + 0.02, 1.55, 0]}>
              <boxGeometry args={[0.02, 0.9, 11.8]} />
              <meshPhysicalMaterial
                color={theme.windowTint}
                transparent
                opacity={0.34}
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
          <mesh key={rx} position={[rx, 2.18, -0.35]}>
            <boxGeometry args={[0.92, 0.14, 10.2]} />
            <meshStandardMaterial color={theme.rack} roughness={0.55} metalness={0.25} />
          </mesh>
        ))}

        {/* Ambient LED Ceiling Strips */}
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

        {/* Front Panoramic Windshield (semi-transparent showing highway glow!) */}
        <mesh position={[0, 1.55, 5.8]}>
          <boxGeometry args={[3.0, 1.7, 0.05]} />
          <meshStandardMaterial
            color="#0B1320"
            emissive="#D9A441"
            emissiveIntensity={0.09}
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Overhead LCD Screen */}
        <mesh position={[0, 2.24, 1.8]}>
          <boxGeometry args={[0.78, 0.42, 0.05]} />
          <meshStandardMaterial
            color="#090B10"
            emissive={theme.ledLeft}
            emissiveIntensity={0.32}
          />
        </mesh>

        {/* 2+2 Seat Rows populated with Animated 3D Passengers */}
        {rowDefs.map((row, rIdx) => (
          <group key={row.z}>
            <SeatPair x={-0.98} z={row.z} theme={theme} passengers={mapPassengers(row.left, rIdx)} />
            <SeatPair x={0.98} z={row.z} theme={theme} passengers={mapPassengers(row.right, rIdx + 5)} />
          </group>
        ))}

        {/* Walking Ticket Conductor in the Center Aisle */}
        <ConductorFigure />

        {/* Front Driver Cockpit & Driver Steering Along Highway */}
        <DriverCockpit theme={theme} />
      </group>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        target={[0, 1.2, 1.5]}
        onStart={() => onUserInteract?.()}
      />

      <CabinCameraRig shot={shot} playing={playing} />
    </>
  );
}
