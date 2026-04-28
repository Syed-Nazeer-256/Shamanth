import { useRef, useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export function PortfolioCanvas() {
  const scroll = useScroll();
  const { viewport, size } = useThree();
  
  // Mobile check
  const isMobile = size.width < 768;
  
  // Refs for models
  const mclarenRef = useRef<THREE.Group>(null);
  const f1Ref = useRef<THREE.Group>(null);
  
  // Load models
  const mclaren = useGLTF('/models/mclaren_f1.glb');
  const f1 = useGLTF('/models/f1_2022_generic.glb');

  useLayoutEffect(() => {
    [mclaren, f1].forEach(model => {
      model.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    });
  }, [mclaren, f1]);

  useFrame((state, delta) => {
    const offset = scroll.offset;
    
    if (mclarenRef.current && f1Ref.current) {
      // 🏎️ Adaptive Scaling & Positioning
      const scale = isMobile ? 0.9 : 1.4;
      const verticalOffset = isMobile ? -0.5 : -1;
      
      // 1. McLaren Animation
      const mOffset = Math.min(offset / 0.5, 1);
      mclarenRef.current.rotation.y = THREE.MathUtils.lerp(-Math.PI / 4, Math.PI / 2, mOffset);
      
      let mX = isMobile ? 1 : 2;
      if (offset < 0.3) {
        mX = THREE.MathUtils.lerp(isMobile ? 3 : 2, 0, offset / 0.3);
      } else {
        mX = THREE.MathUtils.lerp(0, -10, (offset - 0.3) / 0.3);
      }
      
      mclarenRef.current.position.set(mX, verticalOffset, 0);
      mclarenRef.current.visible = offset < 0.6;
      mclarenRef.current.scale.setScalar(scale);


      // 2. F1 2022 Animation
      const fStart = 0.5;
      const fProgress = Math.max(0, (offset - fStart) / 0.5);
      
      f1Ref.current.rotation.y = THREE.MathUtils.lerp(-Math.PI / 4, Math.PI / 2, fProgress);
      
      let fX = isMobile ? 1 : 2;
      const fLocalOffset = Math.max(0, offset - fStart);
      if (fLocalOffset < 0.25) {
        fX = THREE.MathUtils.lerp(isMobile ? 3 : 2, 0, fLocalOffset / 0.25);
      } else {
        fX = 0;
      }
      
      // Special mobile adjustment: keep car slightly lower in final view
      const finalY = isMobile ? -0.2 : verticalOffset;
      f1Ref.current.position.set(fX, finalY, 0);
      f1Ref.current.visible = offset >= fStart;
      f1Ref.current.scale.setScalar(scale);
    }
  });

  return (
    <>
      <group ref={mclarenRef}>
        <primitive object={mclaren.scene} />
      </group>
      
      <group ref={f1Ref} visible={false}>
        <primitive object={f1.scene} />
      </group>
    </>
  );
}

useGLTF.preload('/models/mclaren_f1.glb');
useGLTF.preload('/models/f1_2022_generic.glb');
