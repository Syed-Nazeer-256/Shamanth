import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Code2, Cpu, Globe, Zap, Mail, ExternalLink } from 'lucide-react';

const techStack = [
  { name: 'React + Vite', desc: 'Lightning-fast dev environment with HMR', icon: Zap, color: '#61dafb' },
  { name: 'Three.js / R3F', desc: 'Real-time 3D rendering in the browser', icon: Cpu, color: '#00f5ff' },
  { name: 'Framer Motion', desc: 'Physics-based animations and transitions', icon: Code2, color: '#8b5cf6' },
  { name: 'Cloudflare R2', desc: 'Edge-cached GLB asset delivery', icon: Globe, color: '#ff6b00' },
];

export function About() {
  return (
    <section id="about" className="section-wrapper" style={{ position: 'relative' }}>
      {/* Atmospheric glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(0, 245, 255, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          {/* Left — Info */}
          <div>
            <SectionTitle
              eyebrow="About"
              title="Built for the Love of 3D"
              subtitle="A passion project exploring the frontier of real-time 3D on the web — pushing what's possible with WebGL, GLTF, and modern browser APIs."
              accent="cyan"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ marginBottom: '32px' }}
            >
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '16px' }}>
                Every model in this showcase has been carefully curated, optimised with Draco compression, and configured with custom PBR lighting to look its absolute best in the browser.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                Models are lazy-loaded via IntersectionObserver — only fetching a GLB when you scroll it into view. On mobile, the site switches to Google's model-viewer component with full AR support.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
            >
              <a
                href="mailto:hello@glbshowcase.com"
                className="btn-primary"
                id="about-contact-btn"
              >
                <Mail size={16} />
                Get in Touch
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                id="about-github-btn"
              >
                <ExternalLink size={16} />
                View Source
              </a>
            </motion.div>
          </div>

          {/* Right — Tech Stack */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '20px',
              }}
            >
              Tech Stack
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {techStack.map(({ name, desc, icon: Icon, color }, i) => (
                <motion.div
                  key={name}
                  className="glass-card"
                  style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      background: `${color}14`,
                      border: `1px solid ${color}33`,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={color} />
                  </div>
                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        color: 'var(--text-primary)',
                        marginBottom: '4px',
                      }}
                    >
                      {name}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.5 }}>
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Performance metrics */}
            <motion.div
              className="glass-card"
              style={{ padding: '24px', marginTop: '20px' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '16px',
                }}
              >
                Performance Strategy
              </h4>
              {[
                ['Draco Compression', '~60% smaller GLB files'],
                ['IntersectionObserver', 'Load on scroll only'],
                ['Cloudflare R2 + CDN', 'Edge-cached assets'],
                ['Mobile Fallback', '@google/model-viewer + AR'],
              ].map(([strategy, result]) => (
                <div
                  key={strategy}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    gap: '12px',
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{strategy}</span>
                  <span style={{ color: '#00f5ff', fontSize: '0.85rem', fontFamily: 'var(--font-heading)', fontWeight: 600, textAlign: 'right' }}>
                    {result}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
