import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScroll } from '@react-three/drei';

const LINE_COUNT = 200;

export function SpeedLines({ activeOffsetRange = [0.5, 1.0] }: { activeOffsetRange?: [number, number] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const scroll = useScroll();

  const lines = useMemo(() => {
    const data = new Float32Array(LINE_COUNT * 4); // x, y, z, speed
    for (let i = 0; i < LINE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 10;
      data[i * 4 + 0] = Math.cos(angle) * radius; // x
      data[i * 4 + 1] = Math.sin(angle) * radius; // y
      data[i * 4 + 2] = -50 + Math.random() * 100; // z
      data[i * 4 + 3] = 20 + Math.random() * 40; // speed
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const offset = scroll.offset;
    const isActive = offset >= activeOffsetRange[0] && offset <= activeOffsetRange[1];

    // Scale intensity based on scroll depth in the active zone
    let intensity = 0;
    if (isActive) {
      intensity = (offset - activeOffsetRange[0]) / (activeOffsetRange[1] - activeOffsetRange[0]);
    }

    for (let i = 0; i < LINE_COUNT; i++) {
      const idx = i * 4;
      
      if (isActive) {
        // Move line towards camera
        lines[idx + 2] += lines[idx + 3] * delta * (1 + intensity * 2);
        
        // Reset if it passes camera
        if (lines[idx + 2] > 10) {
          lines[idx + 2] = -50 - Math.random() * 20;
        }

        dummy.position.set(lines[idx + 0], lines[idx + 1], lines[idx + 2]);
        
        // Stretch based on speed and intensity
        const length = 1 + intensity * 10;
        dummy.scale.set(0.05, 0.05, length);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      } else {
        // Hide
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, LINE_COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#00f5ff" transparent opacity={0.6} />
    </instancedMesh>
  );
}
