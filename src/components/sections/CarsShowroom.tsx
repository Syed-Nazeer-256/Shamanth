import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ModelCard } from '@/components/ui/ModelCard';
import { MODELS_BY_SECTION } from '@/constants/models';

const cars = MODELS_BY_SECTION('cars');

export function CarsShowroom() {
  return (
    <section id="cars-showroom" className="section-wrapper grid-bg">
      {/* Decorative background glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-200px',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 107, 0, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <SectionTitle
          eyebrow="Cars Showroom"
          title="Speed, Sculpted"
          subtitle="Five iconic machines from Formula 1 circuits to the world's most exclusive roads. Click any model to enter full 3D explorer mode."
          accent="orange"
        />

        {/* Featured hero car — span full width */}
        <motion.div
          style={{
            marginBottom: '24px',
            height: '500px',
            borderRadius: '20px',
            overflow: 'hidden',
          }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ModelCard model={cars[0]} style={{ height: '100%', aspectRatio: 'unset' }} />
        </motion.div>

        {/* 4-car grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {cars.slice(1).map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 32 }}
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
