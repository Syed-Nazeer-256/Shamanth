import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ModelCard } from '@/components/ui/ModelCard';
import { MODELS_BY_SECTION } from '@/constants/models';
import { Smile } from 'lucide-react';

const funModels = MODELS_BY_SECTION('fun');

export function FunSection() {
  return (
    <section id="fun" className="section-wrapper" style={{ position: 'relative' }}>
      {/* Yellow/warm atmosphere */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 40%, rgba(255, 235, 59, 0.04) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '0' }}>
          <div style={{ flex: 1 }}>
            <SectionTitle
              eyebrow="Fun Zone"
              title="Oh My!"
              subtitle="Family Guy's finest, a Fortnite crossover, and more pop culture icons rendered in glorious 3D."
              accent="orange"
            />
          </div>
          <motion.div
            initial={{ rotate: -10, scale: 0.8 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            style={{
              width: '64px',
              height: '64px',
              background: 'rgba(255, 235, 59, 0.1)',
              border: '1px solid rgba(255, 235, 59, 0.2)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '8px',
            }}
          >
            <Smile size={32} color="#ffeb3b" />
          </motion.div>
        </div>

        {/* Fun quote */}
        <motion.blockquote
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            padding: '20px 24px',
            borderLeft: '3px solid #ff9800',
            background: 'rgba(255, 152, 0, 0.05)',
            borderRadius: '0 12px 12px 0',
            marginBottom: '48px',
            fontFamily: 'var(--font-heading)',
            fontSize: '1.05rem',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
          }}
        >
          "Shut up, Meg." — Peter Griffin, every episode
        </motion.blockquote>

        {/* Models grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          {funModels.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 24, rotate: Math.random() > 0.5 ? 1 : -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, type: 'spring', stiffness: 120 }}
            >
              <ModelCard model={model} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
