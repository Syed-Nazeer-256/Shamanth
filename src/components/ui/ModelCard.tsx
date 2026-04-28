import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Tag } from 'lucide-react';
import type { ModelMeta } from '@/constants/models';
import { modelUrl } from '@/constants/models';
import { ModelLoader } from '@/components/viewer/ModelLoader';

interface ModelCardProps {
  model: ModelMeta;
  style?: React.CSSProperties;
}

function FullScreenViewer({ model, onClose }: { model: ModelMeta; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="viewer-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 28px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              {model.name}
            </h3>
            {model.description && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                {model.description}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close viewer"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              padding: '10px',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 3D Canvas */}
        <div style={{ flex: 1, position: 'relative' }}>
          <ModelLoader
            url={modelUrl(model.file)}
            animated={model.animated}
            autoRotate={false}
            interactive={true}
            environmentPreset="city"
            shadows
            placeholderHeight="100%"
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Tags */}
        {model.tags && (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              padding: '16px 28px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <Tag size={14} style={{ color: 'var(--text-muted)' }} />
            {model.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.05em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function ModelCard({ model, style }: ModelCardProps) {
  const [open, setOpen] = useState(false);
  const accentColor = model.accent ?? '#00f5ff';

  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => setOpen(false), []);

  return (
    <>
      <motion.div
        className="model-card"
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        aria-label={`Open 3D viewer for ${model.name}`}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        style={style}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Mini 3D preview */}
        <ModelLoader
          url={modelUrl(model.file)}
          animated={model.animated}
          autoRotate={true}
          interactive={false}
          environmentPreset="city"
          shadows={false}
          placeholderHeight="100%"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Expand icon */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(0,0,0,0.5)',
            borderRadius: '8px',
            padding: '6px',
            display: 'flex',
            zIndex: 3,
          }}
        >
          <Maximize2 size={14} color={accentColor} />
        </div>

        {/* Accent corner glow */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
            opacity: 0.8,
            zIndex: 3,
          }}
        />

        {/* Label */}
        <div className="model-card-label">
          {model.tags && model.tags[0] && (
            <span
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: accentColor,
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                display: 'block',
                marginBottom: '4px',
              }}
            >
              {model.tags[0]}
            </span>
          )}
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            {model.name}
          </h3>
        </div>
      </motion.div>

      {/* Full Screen Viewer Portal */}
      {open && <FullScreenViewer model={model} onClose={handleClose} />}
    </>
  );
}
