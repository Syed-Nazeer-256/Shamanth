import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

// ── Animated Model ─────────────────────────────────────────────────────
interface AnimatedModelProps {
  url: string;
  scale?: number;
  position?: [number, number, number];
  autoRotate?: boolean;
}

function AnimatedModel({ url, scale = 1, position = [0, 0, 0], autoRotate = false }: AnimatedModelProps) {
  const group = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(url) as any;
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);

  // Set up animation mixer
  if (animations?.length && !mixerRef.current) {
    mixerRef.current = new THREE.AnimationMixer(scene);
    animations.forEach((clip: THREE.AnimationClip) => {
      mixerRef.current!.clipAction(clip).play();
    });
  }

  useFrame((_, delta) => {
    mixerRef.current?.update(delta);
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={group} position={position}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}

// ── Static Model (no animations) ───────────────────────────────────────
interface StaticModelProps {
  url: string;
  scale?: number;
  position?: [number, number, number];
}

function StaticModel({ url, scale = 1, position = [0, 0, 0] }: StaticModelProps) {
  const { scene } = useGLTF(url);
  return (
    <group position={position}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}

// ── Fallback while loading ──────────────────────────────────────────────
function ModelFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#00f5ff" wireframe />
    </mesh>
  );
}

// ── Main Viewer ─────────────────────────────────────────────────────────
export interface ModelViewerProps {
  url: string;
  animated?: boolean;
  autoRotate?: boolean;
  interactive?: boolean; // orbit controls
  scale?: number;
  environmentPreset?: 'city' | 'sunset' | 'dawn' | 'night' | 'warehouse' | 'forest' | 'apartment' | 'studio' | 'lobby';
  bgColor?: string;
  shadows?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function ModelViewer({
  url,
  animated = false,
  autoRotate = true,
  interactive = true,
  scale = 1,
  environmentPreset = 'city',
  bgColor = 'transparent',
  shadows = true,
  className = '',
  style,
}: ModelViewerProps) {
  return (
    <div className={`canvas-container ${className}`} style={{ background: bgColor, ...style }}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        shadows={shadows}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow={shadows} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#00f5ff" />
        <pointLight position={[5, -5, 5]} intensity={0.3} color="#8b5cf6" />

        <Environment preset={environmentPreset} />

        <Suspense fallback={<ModelFallback />}>
          {animated ? (
            <AnimatedModel url={url} scale={scale} autoRotate={autoRotate} />
          ) : (
            <PresentationControls
              global={false}
              zoom={0.8}
              rotation={[0, -Math.PI / 4, 0]}
              polar={[-Math.PI / 4, Math.PI / 4]}
              azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
              <StaticModel url={url} scale={scale} />
            </PresentationControls>
          )}

          {shadows && (
            <ContactShadows
              position={[0, -1.5, 0]}
              opacity={0.4}
              scale={10}
              blur={2}
              far={4}
            />
          )}
        </Suspense>

        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={1.5}
            maxDistance={10}
            autoRotate={animated ? false : autoRotate}
            autoRotateSpeed={1.5}
            enableDamping
            dampingFactor={0.05}
          />
        )}
      </Canvas>
    </div>
  );
}

// Preload utility
export const preloadModel = (url: string) => { useGLTF.preload(url); };
