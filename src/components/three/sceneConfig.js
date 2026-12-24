export const MODEL_PATH = '/models/sri-sabari-coach.glb';

// 6 professionally directed automotive camera chapters (bus centered at origin, facing +Z, length ~7.2)
export const CAMERA_CHAPTERS = [
  {
    id: 'reveal',
    index: '01',
    label: 'The Reveal',
    title: 'Emerging From Darkness',
    caption: 'Low front three-quarter angle revealing silhouette, glass and stance.',
    pos: [6.4, 2.05, 6.2],
    target: [0, 1.1, 0],
    roadSpeed: 0,
    lighting: 'signature',
  },
  {
    id: 'profile',
    index: '02',
    label: 'Side Profile',
    title: 'Full Coach Proportions',
    caption: 'Panoramic window line and balanced chassis geometry from side-on.',
    pos: [9.8, 1.85, 0.2],
    target: [0, 1.25, 0],
    roadSpeed: 0,
    lighting: 'studio',
  },
  {
    id: 'front',
    index: '03',
    label: 'Front Identity',
    title: 'Commanding Presence',
    caption: 'Aerodynamic windshield and poised front fascia.',
    pos: [1.65, 1.65, 7.6],
    target: [0, 1.2, 0.5],
    roadSpeed: 0,
    lighting: 'night',
  },
  {
    id: 'overview',
    index: '04',
    label: 'Complete Vehicle',
    title: 'Ready For Every Route',
    caption: 'Elevated showroom perspective framing the full passenger coach.',
    pos: [-6.8, 3.6, 5.8],
    target: [0, 1.0, 0],
    roadSpeed: 0,
    lighting: 'studio',
  },
  {
    id: 'journey',
    index: '05',
    label: 'The Journey',
    title: 'Moving Toward Tomorrow',
    caption: 'Highway atmosphere symbolizing every bus finding its next route.',
    pos: [5.4, 1.7, -6.2],
    target: [0, 1.05, 0.8],
    roadSpeed: 1,
    lighting: 'golden',
  },
  {
    id: 'destination',
    index: '06',
    label: 'The Destination',
    title: 'Every Bus. A New Journey.',
    caption: 'Golden horizon settling before real customer handover stories.',
    pos: [-5.8, 1.9, 6.9],
    target: [0, 1.15, 0],
    roadSpeed: 0.25,
    lighting: 'signature',
  },
];

// Interactive showroom preset views
export const CAMERA_VIEWS = [
  { id: 'threeQuarter', label: '3/4 View', pos: [6.4, 2.25, 6.0], target: [0, 1.1, 0] },
  { id: 'front', label: 'Front', pos: [0.3, 1.55, 7.9], target: [0, 1.15, 0] },
  { id: 'side', label: 'Side', pos: [9.8, 1.85, 0], target: [0, 1.2, 0] },
  { id: 'rear', label: 'Rear', pos: [-4.2, 2.2, -7.2], target: [0, 1.15, 0] },
];

// 4 restrained automotive showroom lighting presets
export const LIGHTING_MODES = {
  signature: {
    id: 'signature',
    label: 'Signature Sabari',
    bg: '#07090C',
    fog: '#07090C',
    floor: '#0B0E13',
    ringColor: '#D9A441',
    ambient: 0.35,
    keyColor: '#FFE4A1',
    keyIntensity: 2.3,
    keyPos: [7, 9, 6],
    rimColor: '#D9A441',
    rimIntensity: 2.2,
    rimPos: [-7, 4, -6],
    fillColor: '#6D85A8',
    fillIntensity: 0.75,
    envIntensity: 0.7,
    headlights: true,
  },
  studio: {
    id: 'studio',
    label: 'Studio',
    bg: '#101318',
    fog: '#101318',
    floor: '#151921',
    ringColor: '#9CA3AF',
    ambient: 0.72,
    keyColor: '#F5F3EE',
    keyIntensity: 2.6,
    keyPos: [6, 10, 7],
    rimColor: '#D9E4F5',
    rimIntensity: 1.5,
    rimPos: [-8, 5, -5],
    fillColor: '#C9D3E0',
    fillIntensity: 1.15,
    envIntensity: 0.95,
    headlights: false,
  },
  night: {
    id: 'night',
    label: 'Night',
    bg: '#040609',
    fog: '#040609',
    floor: '#080B10',
    ringColor: '#D9A441',
    ambient: 0.18,
    keyColor: '#9DB8E0',
    keyIntensity: 1.1,
    keyPos: [5, 7, 6],
    rimColor: '#FFE4A1',
    rimIntensity: 2.4,
    rimPos: [-6, 3.5, -6],
    fillColor: '#3B5680',
    fillIntensity: 0.45,
    envIntensity: 0.45,
    headlights: true,
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour',
    bg: '#16110A',
    fog: '#16110A',
    floor: '#130F0A',
    ringColor: '#F2B84B',
    ambient: 0.42,
    keyColor: '#FFC978',
    keyIntensity: 2.7,
    keyPos: [9, 3.8, 5],
    rimColor: '#E59A38',
    rimIntensity: 2.0,
    rimPos: [-7, 2.5, -7],
    fillColor: '#697894',
    fillIntensity: 0.65,
    envIntensity: 0.72,
    headlights: true,
  },
};

export const PAINT_FINISHES = [
  { id: 'pearl', label: 'Pearl White', tint: '#FFFFFF' },
  { id: 'champagne', label: 'Champagne Gold', tint: '#E8CFA0' },
  { id: 'slate', label: 'Titanium Grey', tint: '#9AA3AE' },
  { id: 'cobalt', label: 'Executive Blue', tint: '#6E95C9' },
];

export function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
