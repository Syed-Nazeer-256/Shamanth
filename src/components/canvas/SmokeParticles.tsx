import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScroll } from '@react-three/drei';

const PARTICLE_COUNT = 150;

export function SmokeParticles({ activeOffsetRange = [0.3, 0.5] }: { activeOffsetRange?: [number, number] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const scroll = useScroll();

  // Initialize particle data: [x, y, z, age, maxAge, size, rotation]
  const particles = useMemo(() => {
    const data = new Float32Array(PARTICLE_COUNT * 7);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      data[i * 7 + 0] = (Math.random() - 0.5) * 2; // x
      data[i * 7 + 1] = -1 + Math.random() * 0.5;  // y
      data[i * 7 + 2] = (Math.random() - 0.5) * 2; // z
      data[i * 7 + 3] = Math.random() * 2;         // age
      data[i * 7 + 4] = 1 + Math.random() * 2;     // maxAge
      data[i * 7 + 5] = 0.5 + Math.random() * 1.5; // size
      data[i * 7 + 6] = Math.random() * Math.PI * 2; // rotation
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const offset = scroll.offset;
    const isActive = offset >= activeOffsetRange[0] && offset <= activeOffsetRange[1];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 7;
      let age = particles[idx + 3];
      const maxAge = particles[idx + 4];

      age += delta;

      if (age > maxAge) {
        if (isActive) {
          // Reset particle if active
          age = 0;
          // Spawn near the rear wheels (roughly where the car drifts)
          particles[idx + 0] = -2 + (Math.random() - 0.5); // x
          particles[idx + 1] = -1 + Math.random() * 0.5;   // y
          particles[idx + 2] = (Math.random() - 0.5) * 1.5; // z
        } else {
          // Keep it invisible
          age = maxAge + 1;
        }
      }

      particles[idx + 3] = age;

      if (age <= maxAge) {
        // Move particle up and slightly right
        particles[idx + 0] += delta * 1.5;
        particles[idx + 1] += delta * 1.0;
        
        // Update dummy object
        const progress = age / maxAge;
        const size = particles[idx + 5] * (1 + progress * 2); // grow as it ages
        
        dummy.position.set(particles[idx + 0], particles[idx + 1], particles[idx + 2]);
        dummy.rotation.z = particles[idx + 6] + progress * Math.PI;
        dummy.scale.set(size, size, size);
        dummy.updateMatrix();
        
        meshRef.current.setMatrixAt(i, dummy.matrix);

        // Calculate opacity based on life (fade in, then fade out)
        let opacity = 0;
        if (progress < 0.2) opacity = progress / 0.2;
        else if (progress > 0.6) opacity = 1 - (progress - 0.6) / 0.4;
        else opacity = 1;
        
        // We can't set opacity per instance easily without custom shaders,
        // but we can scale it to 0 at the end to "fade out" or just rely on global material.
        if (opacity < 0.05) dummy.scale.set(0,0,0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      } else {
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  // Create a procedural smoke texture using canvas
  const smokeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255,255,255,0.4)');
      gradient.addColorStop(0.5, 'rgba(200,200,200,0.1)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 64, 64);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial 
        map={smokeTexture} 
        transparent={true} 
        depthWrite={false} 
        blending={THREE.AdditiveBlending}
        color="#888888"
      />
    </instancedMesh>
  );
}
