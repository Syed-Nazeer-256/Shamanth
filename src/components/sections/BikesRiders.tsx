import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ModelCard } from '@/components/ui/ModelCard';
import { ModelLoader } from '@/components/viewer/ModelLoader';
import { MODELS_BY_SECTION, modelUrl } from '@/constants/models';

const bikeModels = MODELS_BY_SECTION('bikes');
const akira = bikeModels.find((m) => m.id === 'akira-motorcycle')!;
const rest = bikeModels.filter((m) => m.id !== 'akira-motorcycle');

export function BikesRiders() {
  return (
    <section id="bikes-riders" className="section-wrapper" style={{ position: 'relative' }}>
      {/* Red/pink atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 30% 60%, rgba(255, 45, 85, 0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(255, 107, 0, 0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <SectionTitle
          eyebrow="Bikes & Riders"
          title="Life on Two Wheels"
          subtitle="From the cyberpunk streets of Neo-Tokyo to urban cycle paths — two-wheeled legends rendered in extraordinary detail."
          accent="orange"
        />

        {/* Akira hero — full width animated */}
        <motion.div
          style={{
            position: 'relative',
            height: '540px',
            borderRadius: '24px',
            overflow: 'hidden',
            marginBottom: '32px',
            border: '1px solid rgba(255, 45, 85, 0.2)',
            background: 'linear-gradient(135deg, #0a0010, #150020)',
          }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Speed lines decoration */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '1px',
                top: `${15 + i * 14}%`,
                background: `linear-gradient(90deg, transparent, rgba(255, 45, 85, ${0.05 + i * 0.01}), transparent)`,
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
          ))}

          <ModelLoader
            url={modelUrl(akira.file)}
            animated
            autoRotate={false}
            interactive
            environmentPreset="city"
            shadows
            placeholderHeight="100%"
            style={{ width: '100%', height: '100%' }}
          />

          {/* Label */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '32px',
              background: 'linear-gradient(transparent, rgba(5,5,13,0.9))',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#ff2d55',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
              }}
            >
              Animated — Bikes & Riders
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.8rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                marginTop: '4px',
              }}
            >
              {akira.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
              {akira.description}
            </p>
          </div>
        </motion.div>

        {/* Orange bicycle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {rest.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ModelCard model={model} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
