'use client';
import { useState } from 'react';
import type { SubscriptionTier } from '@/data/wines';

interface PlanCardProps {
  tier: SubscriptionTier;
  highlighted?: boolean;
}

function CheckIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none"
      stroke="var(--gold)" strokeWidth={1.8} strokeLinecap="round">
      <polyline points="3,8 6.5,11.5 13,5" />
    </svg>
  );
}

// Map tier names to accent styles
function getTierAccent(name: string, highlighted: boolean) {
  const n = name.toLowerCase();
  if (highlighted || n === 'premium') {
    return {
      borderColor: 'var(--gold-border)',
      shadow: '0 0 0 1px var(--gold-border), 0 16px 48px rgba(202,138,4,0.18)',
      badgeBg: 'var(--gold-light)',
      badgeColor: 'var(--gold)',
      scale: 'scale(1.05)',
    };
  }
  if (n === 'vip') {
    return {
      borderColor: 'rgba(202,138,4,0.4)',
      shadow: '0 8px 32px rgba(202,138,4,0.10)',
      badgeBg: 'rgba(202,138,4,0.08)',
      badgeColor: 'var(--gold)',
      scale: 'scale(1)',
    };
  }
  // Standard
  return {
    borderColor: 'rgba(139,26,26,0.25)',
    shadow: 'none',
    badgeBg: 'rgba(139,26,26,0.1)',
    badgeColor: 'var(--rouge)',
    scale: 'scale(1)',
  };
}

export function PlanCard({ tier, highlighted = false }: PlanCardProps) {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const accent = getTierAccent(tier.name, highlighted);
  const isHighlighted = highlighted || tier.name.toLowerCase() === 'premium';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        background: 'var(--glass)',
        border: `1px solid ${hovered ? accent.borderColor : isHighlighted ? accent.borderColor : 'var(--glass-border)'}`,
        backdropFilter: 'blur(16px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
        borderRadius: 4,
        padding: isHighlighted ? '36px 28px' : '28px 24px',
        display: 'flex', flexDirection: 'column', gap: 24,
        transform: isHighlighted ? accent.scale : 'scale(1)',
        boxShadow: isHighlighted || hovered ? accent.shadow : 'none',
        transition: 'all 450ms cubic-bezier(0.23, 1, 0.320, 1)',
        zIndex: isHighlighted ? 1 : 0,
      }}
    >
      {/* ── "Populaire" badge for highlighted ── */}
      {isHighlighted && (
        <div style={{
          position: 'absolute', top: -13, left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--gold)',
          color: '#0C0A09',
          fontSize: 9, fontWeight: 700, letterSpacing: '0.2em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          padding: '4px 14px', borderRadius: 20,
          whiteSpace: 'nowrap',
        }}>
          Le plus populaire
        </div>
      )}

      {/* ── Tier name ── */}
      <div>
        <span style={{
          display: 'inline-block',
          padding: '4px 10px', borderRadius: 2,
          background: accent.badgeBg, color: accent.badgeColor,
          fontSize: 9, fontWeight: 600, letterSpacing: '0.18em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          marginBottom: 12,
        }}>
          {tier.name}
        </span>

        {/* ── Price ── */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 42, fontWeight: 400,
            color: 'var(--cream)', lineHeight: 1, letterSpacing: '-1px',
          }}>
            {tier.price}€
          </span>
          <span style={{
            fontSize: 13, color: 'var(--muted-dark)',
            fontFamily: 'var(--font-body)',
          }}>
            /mois
          </span>
        </div>
        <div style={{
          fontSize: 12, color: 'var(--muted-dark)',
          fontFamily: 'var(--font-body)', marginTop: 4,
        }}>
          Sans engagement · Résiliable à tout moment
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: 1, background: 'var(--glass-border)' }} />

      {/* ── Features ── */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {tier.features.map((feature) => (
          <li key={feature} style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
          }}>
            <span style={{ flexShrink: 0, marginTop: 1 }}>
              <CheckIcon />
            </span>
            <span style={{
              fontSize: 13, fontFamily: 'var(--font-body)',
              color: 'var(--muted-dark)', lineHeight: 1.5,
            }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* ── CTA ── */}
      <button
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
        style={{
          width: '100%', padding: '14px 24px', minHeight: 48,
          borderRadius: 2, border: 'none',
          background: btnHovered
            ? 'linear-gradient(135deg, var(--rouge-h), #c02828)'
            : 'linear-gradient(135deg, var(--rouge), var(--rouge-h))',
          color: '#fff',
          fontSize: 11, fontWeight: 600, letterSpacing: '0.16em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          transition: 'background 200ms ease, transform 200ms ease',
          transform: btnHovered ? 'translateY(-1px)' : 'none',
          boxShadow: isHighlighted
            ? '0 4px 20px rgba(139,26,26,0.35)'
            : 'none',
          marginTop: 'auto',
        }}
      >
        Choisir {tier.name}
      </button>
    </div>
  );
}
