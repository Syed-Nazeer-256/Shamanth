import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ModelCard } from '@/components/ui/ModelCard';
import { ModelLoader } from '@/components/viewer/ModelLoader';
import { MODELS_BY_SECTION, modelUrl } from '@/constants/models';
import { Globe, Wind, User } from 'lucide-react';

const worldModels = MODELS_BY_SECTION('worlds');

const featureItems = [
  { icon: Globe, label: 'Interactive Globe', desc: 'Spin and explore our 3D cartoon Earth', id: 'earth' },
  { icon: Wind, label: 'Jetliner', desc: 'A four-engine airline in stunning detail', id: 'airplane' },
  { icon: User, label: 'Travel Character', desc: 'Stylised adventurer ready for takeoff', id: 'travel-character' },
];

export function Worlds() {
  return (
    <section id="worlds" className="section-wrapper" style={{ position: 'relative' }}>
      {/* Green/teal atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(0, 200, 83, 0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <SectionTitle
          eyebrow="Worlds"
          title="Explore the World"
          subtitle="From outer space to city runways — immersive environments and characters that bring your imagination to life."
          accent="cyan"
        />

        {/* Feature row with icon badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginBottom: '48px',
          }}
        >
          {featureItems.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              className="glass-card"
              style={{ padding: '20px' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(0, 245, 255, 0.1)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}
              >
                <Icon size={20} color="#00f5ff" />
              </div>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>
                {label}
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Earth Globe — full width hero */}
        {worldModels.find((m) => m.id === 'earth') && (
          <motion.div
            style={{
              height: '500px',
              borderRadius: '20px',
              overflow: 'hidden',
              marginBottom: '24px',
              border: '1px solid rgba(0, 200, 83, 0.15)',
              background: 'radial-gradient(ellipse at center, #0a1628 0%, #05050d 100%)',
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ModelLoader
              url={modelUrl('earth.glb')}
              autoRotate
              interactive
              environmentPreset="night"
              shadows={false}
              placeholderHeight="100%"
              style={{ width: '100%', height: '100%' }}
            />
          </motion.div>
        )}

        {/* Remaining models grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {worldModels
            .filter((m) => m.id !== 'earth')
            .map((model, i) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ModelCard model={model} />
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
