import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Play } from 'lucide-react';
import { modelUrl, HERO_MODEL } from '@/constants/models';
import * as THREE from 'three';

function HeroModel() {
  const group = useRef<THREE.Group>(null!);
  const { scene } = useGLTF(modelUrl(HERO_MODEL.file));

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.25;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <primitive object={scene} scale={1.2} position={[0, -0.8, 0]} />
      </Float>
    </group>
  );
}

function ParticleField() {
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 30;
  }
  const ref = useRef<THREE.Points>(null!);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#00f5ff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 3D Canvas */}
      <div className="hero-canvas">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.5, 5], fov: 50 }}
          gl={{ antialias: true, alpha: false }}
          style={{ background: 'linear-gradient(180deg, #05050d 0%, #0a0515 50%, #05050d 100%)' }}
        >
          <Stars radius={80} depth={50} count={3000} factor={3} fade speed={0.5} />
          <ParticleField />
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 8, 5]} intensity={2} color="#ffffff" />
          <pointLight position={[-4, 2, -2]} intensity={3} color="#00f5ff" />
          <pointLight position={[4, -2, 2]} intensity={2} color="#8b5cf6" />
          <Environment preset="city" />
          <Suspense fallback={null}>
            <HeroModel />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Side vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(5,5,13,0.85) 0%, transparent 40%, transparent 60%, rgba(5,5,13,0.7) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: '640px' }}
        >
          <motion.div variants={itemVariants}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                background: 'rgba(0, 245, 255, 0.08)',
                border: '1px solid rgba(0, 245, 255, 0.2)',
                borderRadius: '50px',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#00f5ff',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                marginBottom: '24px',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  background: '#00f5ff',
                  borderRadius: '50%',
                  animation: 'pulse-glow 2s ease-in-out infinite',
                }}
              />
              Cinematic 3D Showcase
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              marginBottom: '24px',
              color: 'var(--text-primary)',
            }}
          >
            Where 3D
            <br />
            <span className="gradient-text-cyan text-glow-cyan">
              Comes Alive
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              marginBottom: '36px',
              maxWidth: '500px',
            }}
          >
            Explore hypercars, DC Universe characters, animated worlds, and pop culture icons — all in interactive, real-time 3D.
          </motion.p>

          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/cars" className="btn-primary" id="hero-explore-btn">
              <Play size={16} fill="currentColor" />
              Explore Now
            </Link>
            <Link to="/about" className="btn-ghost" id="hero-about-btn">
              Learn More
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              gap: '32px',
              marginTop: '52px',
              paddingTop: '32px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '20+', label: 'GLB Models' },
              { value: '6', label: 'Sections' },
              { value: '100%', label: 'Interactive' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.8rem',
                    fontWeight: 800,
                    color: '#00f5ff',
                    lineHeight: 1,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    marginTop: '4px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-heading)',
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} color="var(--text-muted)" />
        </motion.div>
      </motion.div>
    </section>
  );
}
