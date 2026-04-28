interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accent?: 'cyan' | 'orange' | 'purple';
  align?: 'left' | 'center';
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  accent = 'cyan',
  align = 'left',
}: SectionTitleProps) {
  const accentColor = {
    cyan: '#00f5ff',
    orange: '#ff6b00',
    purple: '#8b5cf6',
  }[accent];

  const gradientClass = `gradient-text-${accent}`;

  return (
    <div style={{ textAlign: align, marginBottom: '60px' }}>
      {eyebrow && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '12px',
            justifyContent: align === 'center' ? 'center' : 'flex-start',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '2px',
              background: `linear-gradient(90deg, ${accentColor}, transparent)`,
              borderRadius: '2px',
            }}
          />
          <span
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: accentColor,
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={gradientClass}
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: subtitle ? '16px' : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            margin: align === 'center' ? '0 auto' : undefined,
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
