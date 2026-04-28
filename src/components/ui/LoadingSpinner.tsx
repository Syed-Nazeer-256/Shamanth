interface LoadingSpinnerProps {
  label?: string;
  size?: number;
}

export function LoadingSpinner({ label = 'Loading...', size = 48 }: LoadingSpinnerProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      {/* Outer ring */}
      <div style={{ position: 'relative', width: size, height: size }}>
        <div
          style={{
            width: size,
            height: size,
            border: `2px solid rgba(0, 245, 255, 0.08)`,
            borderTopColor: '#00f5ff',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        {/* Inner dot */}
        <div
          style={{
            position: 'absolute',
            inset: '30%',
            background: 'rgba(0, 245, 255, 0.4)',
            borderRadius: '50%',
            animation: 'pulse-glow 1.5s ease-in-out infinite',
          }}
        />
      </div>
      <span
        style={{
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(0, 245, 255, 0.6)',
          fontFamily: 'var(--font-heading)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
