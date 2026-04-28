export type ModelSection = 'cars' | 'dc' | 'worlds' | 'bikes' | 'fun';

export interface ModelMeta {
  id: string;
  name: string;
  file: string;
  section: ModelSection;
  animated?: boolean;
  description?: string;
  tags?: string[];
  accent?: string; // hex color for card accent
}

const R2_BASE = import.meta.env.VITE_R2_BASE_URL ?? '/models';
export const modelUrl = (file: string) => `${R2_BASE}/${file}`;

export const MODELS: ModelMeta[] = [
  // ── CARS ────────────────────────────────────────────────
  {
    id: 'spy-hypersport',
    name: 'SPY Hypersport',
    file: 'spy-hypersport.glb',
    section: 'cars',
    description: 'Ultra-rare hypercar concept pushing the limits of aerodynamic design.',
    tags: ['Hypercar', 'Concept', 'Supercar'],
    accent: '#00f5ff',
  },
  {
    id: 'mclaren-w1',
    name: '2025 McLaren W1',
    file: '2025_mclaren_w1.glb',
    section: 'cars',
    description: 'McLaren\'s successor to the legendary P1 — a hybrid masterpiece.',
    tags: ['McLaren', 'Hybrid', '2025'],
    accent: '#ff6b00',
  },
  {
    id: 'f1-2022',
    name: 'F1 2022 Generic',
    file: 'f1_2022_generic.glb',
    section: 'cars',
    description: 'The new-generation Formula 1 car with ground-effect aerodynamics.',
    tags: ['F1', 'Racing', '2022'],
    accent: '#ff2d55',
  },
  {
    id: 'mclaren-f1-gtr',
    name: 'McLaren F1 GTR Longtail',
    file: 'mclaren_f1_gtr_longtail__www.vecarz.com.glb',
    section: 'cars',
    description: 'The iconic GTR Longtail that won Le Mans in 1995.',
    tags: ['McLaren', 'Le Mans', 'Classic'],
    accent: '#ffcc00',
  },
  {
    id: 'mclaren-f1',
    name: 'McLaren F1',
    file: 'mclaren_f1.glb',
    section: 'cars',
    description: 'The original McLaren F1 — still one of the greatest road cars ever made.',
    tags: ['McLaren', 'Classic', 'Iconic'],
    accent: '#8b5cf6',
  },

  // ── DC UNIVERSE ─────────────────────────────────────────
  {
    id: 'batman-animated',
    name: 'Batman (Animated)',
    file: 'batman_animation.glb',
    section: 'dc',
    animated: true,
    description: 'The Dark Knight in motion — fully animated combat sequence.',
    tags: ['Batman', 'DC', 'Animated'],
    accent: '#1a1a2e',
  },
  {
    id: 'batman-ben-affleck',
    name: 'Batman — Ben Affleck',
    file: 'batman_ben_affleck_from_the_flash_2023.glb',
    section: 'dc',
    description: 'Ben Affleck\'s Batman as seen in The Flash (2023).',
    tags: ['Batman', 'DC', 'The Flash'],
    accent: '#2d3561',
  },
  {
    id: 'superman',
    name: 'Superman — Henry Cavill',
    file: 'superman_henry_cavill_batman_vs_superman_model.glb',
    section: 'dc',
    description: 'Man of Steel — Henry Cavill\'s iconic DCEU Superman.',
    tags: ['Superman', 'DC', 'DCEU'],
    accent: '#1565c0',
  },
  {
    id: 'batmobile',
    name: 'Batmobile',
    file: 'batman_v_superman_batmobile.glb',
    section: 'dc',
    description: 'The armoured Batmobile from Batman v Superman.',
    tags: ['Batmobile', 'DC', 'Vehicle'],
    accent: '#37474f',
  },
  {
    id: 'bvs-collage',
    name: 'BvS Character Collage',
    file: 'batman_v_superman_-_character_collage.glb',
    section: 'dc',
    description: 'An iconic collage of Batman v Superman characters.',
    tags: ['Collage', 'DC', 'BvS'],
    accent: '#4a148c',
  },
  {
    id: 'iron-man',
    name: 'Iron Man',
    file: 'iron-man-with_no_rig.glb',
    section: 'dc',
    description: 'Tony Stark\'s Mark 50 — the bleeding-edge nanotech suit.',
    tags: ['Iron Man', 'Marvel', 'Avengers'],
    accent: '#c62828',
  },

  // ── WORLDS ──────────────────────────────────────────────
  {
    id: 'earth',
    name: '3D Cartoon Earth',
    file: 'earth.glb',   // extracted from zip
    section: 'worlds',
    description: 'An interactive cartoon Earth globe — spin it, explore it.',
    tags: ['Earth', 'Globe', 'Space'],
    accent: '#00c853',
  },
  {
    id: 'airplane',
    name: 'White Jetliner',
    file: 'airplane.glb', // extracted from zip
    section: 'worlds',
    description: 'A sleek four-engine jetliner soaring through the skies.',
    tags: ['Airplane', 'Aviation', 'Travel'],
    accent: '#e0e0e0',
  },
  {
    id: 'travel-character',
    name: 'Travel Character',
    file: 'travel_character.glb', // extracted from zip
    section: 'worlds',
    description: 'A stylised traveller ready for the next adventure.',
    tags: ['Character', 'Travel', 'Lifestyle'],
    accent: '#ff8f00',
  },

  // ── BIKES & RIDERS ──────────────────────────────────────
  {
    id: 'akira-motorcycle',
    name: 'Akira Motorcycle Rider',
    file: 'akira_guy_on_motorcycle_animated.glb',
    section: 'bikes',
    animated: true,
    description: 'Iconic animated Akira-inspired motorcycle scene.',
    tags: ['Akira', 'Motorcycle', 'Anime', 'Animated'],
    accent: '#ff2d55',
  },
  {
    id: 'orange-bicycle',
    name: 'Orange Bicycle',
    file: 'bicycle.glb', // extracted from zip
    section: 'bikes',
    description: 'A vibrant orange bicycle with blue accents.',
    tags: ['Bicycle', 'Lifestyle', 'Urban'],
    accent: '#ff6b00',
  },

  // ── FUN ─────────────────────────────────────────────────
  {
    id: 'family-guy',
    name: 'Family Guy Characters',
    file: 'family_guy_characters.glb',
    section: 'fun',
    description: 'The whole Griffin family, together and in trouble as always.',
    tags: ['Family Guy', 'Animation', 'Comedy'],
    accent: '#ffeb3b',
  },
  {
    id: 'peter-griffin',
    name: 'Peter Griffin',
    file: 'peter-griffin.glb',
    section: 'fun',
    description: '"Oh my!" — Everyone\'s favourite Quahog resident.',
    tags: ['Peter Griffin', 'Family Guy', 'Meme'],
    accent: '#ff9800',
  },
  {
    id: 'peter-griffin-alt',
    name: 'Peter Griffin (Alt)',
    file: 'peter_griffin.glb',
    section: 'fun',
    description: 'Another take on the Quahog legend.',
    tags: ['Peter Griffin', 'Family Guy'],
    accent: '#ff9800',
  },
  {
    id: 'fortnite-peter',
    name: 'Fortnite × Family Guy',
    file: 'fortnite_x_family_guy_peter_griffin_skin.glb',
    section: 'fun',
    description: 'Peter Griffin drops into the battle royale — iconic Fortnite skin.',
    tags: ['Fortnite', 'Peter Griffin', 'Gaming', 'Crossover'],
    accent: '#00bcd4',
  },
];

export const MODELS_BY_SECTION = (section: ModelSection) =>
  MODELS.filter((m) => m.section === section);

export const HERO_MODEL = MODELS.find((m) => m.id === 'mclaren-w1')!;
