import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, Environment, ContactShadows, Preload } from '@react-three/drei';
import { PortfolioCanvas } from '@/components/canvas/PortfolioCanvas';
import { HeroOverlay } from '@/components/overlays/HeroOverlay';
import { AboutOverlay } from '@/components/overlays/AboutOverlay';
import { ProjectsOverlay } from '@/components/overlays/ProjectsOverlay';
import { ContactOverlay } from '@/components/overlays/ContactOverlay';

export function HomePage() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0a' }}>
      <Canvas 
        shadows 
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]} // Optimize pixel ratio for performance
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <color attach="background" args={['#0a0a0a']} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        <Suspense fallback={null}>
          {/* pages: 4, damping: 0.2 provides a smooth premium scroll feel */}
          <ScrollControls pages={4} damping={0.2}>
            {/* The 3D Scene */}
            <PortfolioCanvas />
            
            <Environment preset="city" />
            <ContactShadows 
              resolution={512} // Lower resolution for better performance on mobile
              scale={20} 
              blur={2} 
              opacity={0.4} 
              far={10} 
              color="#000000" 
            />

            {/* The HTML Overlay */}
            <Scroll html style={{ width: '100%', height: '100%' }}>
              <HeroOverlay />
              <AboutOverlay />
              <ProjectsOverlay />
              <ContactOverlay />
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
