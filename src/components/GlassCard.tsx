import { CSSProperties, ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  dark?: boolean;
}

export function GlassCard({ children, style, className, dark = true }: GlassCardProps) {
  const base: CSSProperties = dark
    ? {
        background: 'var(--glass)',
        border: '1px solid var(--glass-border)',
        backdropFilter: 'blur(16px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
        borderRadius: 4,
      }
    : {
        background: 'rgba(26,16,16,0.04)',
        border: '1px solid var(--border-light)',
        borderRadius: 4,
      };

  return (
    <div className={className} style={{ ...base, ...style }}>
      {children}
    </div>
  );
}
