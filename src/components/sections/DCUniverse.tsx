import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ModelCard } from '@/components/ui/ModelCard';
import { ModelLoader } from '@/components/viewer/ModelLoader';
import { MODELS_BY_SECTION, modelUrl } from '@/constants/models';

const dcModels = MODELS_BY_SECTION('dc');
const batman = dcModels.find((m) => m.id === 'batman-animated')!;
const sideModels = dcModels.filter((m) => m.id !== 'batman-animated');

export function DCUniverse() {
  return (
    <section id="dc-universe" className="section-wrapper" style={{ position: 'relative' }}>
      {/* Dark red/blue atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(100, 0, 30, 0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(0, 30, 100, 0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <SectionTitle
          eyebrow="DC Universe"
          title="The Dark Side"
          subtitle="From Gotham's shadows to Metropolis skies — DC's finest heroes and villains in breathtaking 3D detail."
          accent="purple"
        />

        {/* Batman Hero Scene */}
        <motion.div
          style={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            height: '560px',
            marginBottom: '32px',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(10, 10, 30, 0.9))',
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Top accent line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #8b5cf6, #ff2d55, transparent)',
              zIndex: 2,
            }}
          />

          <ModelLoader
            url={modelUrl(batman.file)}
            animated={batman.animated}
            autoRotate={false}
            interactive={true}
            environmentPreset="night"
            shadows
            placeholderHeight="100%"
            style={{ width: '100%', height: '100%' }}
          />

          {/* Label overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '32px',
              background: 'linear-gradient(transparent, rgba(5, 5, 13, 0.9))',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#8b5cf6',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
              }}
            >
              Featured — DC Universe
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                marginTop: '4px',
              }}
            >
              {batman.name}
            </h3>
          </div>
        </motion.div>

        {/* Side Models Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          {sideModels.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <ModelCard model={model} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
