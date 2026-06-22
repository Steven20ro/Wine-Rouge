'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Wine } from '@/data/wines';
import { BottleSVG } from './BottleSVG';
import { useCart } from '@/context/CartContext';

// Map wine color type to bottle hex color
const COLOR_MAP: Record<Wine['color'], string> = {
  rouge:       '#2A0E0E',
  blanc:       '#7A6A20',
  rosé:        '#7A2040',
  champagne:   '#8A7A20',
  spiritueux:  '#3A2808',
};

interface WineCardProps {
  wine: Wine;
  dark?: boolean;
}

function CheckHeartFilled({ filled }: { filled: boolean }) {
  return (
    <svg width={16} height={16} viewBox="0 0 20 20"
      fill={filled ? 'var(--rouge)' : 'none'}
      stroke={filled ? 'var(--rouge)' : 'currentColor'}
      strokeWidth={1.4} strokeLinecap="round">
      <path d="M10 17s-7-5-7-9.5A4.5 4.5 0 0 1 10 4.13 4.5 4.5 0 0 1 17 7.5C17 12 10 17 10 17z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 13 13" fill="none"
      stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
      <line x1={6.5} y1={2} x2={6.5} y2={11} />
      <line x1={2} y1={6.5} x2={11} y2={6.5} />
    </svg>
  );
}

export function WineCard({ wine, dark = false }: WineCardProps) {
  const [hovered, setHovered] = useState(false);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const bg = dark
    ? hovered ? 'rgba(250,250,249,0.085)' : 'var(--glass)'
    : hovered ? '#EDE8E0' : 'var(--cream)';

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: wine.id,
      name: wine.name,
      price: wine.price,
      vintage: wine.vintage,
      domaine: wine.domaine,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: bg,
        border: dark ? '1px solid var(--glass-border)' : '1px solid var(--border-light)',
        borderRadius: 2,
        backdropFilter: dark ? 'blur(16px) saturate(1.4)' : 'none',
        WebkitBackdropFilter: dark ? 'blur(16px) saturate(1.4)' : 'none',
        display: 'flex', flexDirection: 'column',
        padding: '20px 18px 16px',
        position: 'relative',
        transition: 'all 450ms cubic-bezier(0.23, 1, 0.320, 1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 40px rgba(202,138,4,0.15)'
          : dark ? 'none' : '0 2px 12px rgba(26,16,16,0.06)',
        cursor: 'pointer',
      }}
    >
      {/* ── Top row: badges + wishlist ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {wine.coup_de_coeur && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '3px 7px', borderRadius: 2,
              background: 'rgba(139,26,26,0.15)',
              color: 'var(--rouge)',
              fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            }}>
              <svg width={8} height={8} viewBox="0 0 10 10" fill="var(--rouge)">
                <polygon points="5,0 6.2,3.5 10,3.5 7,5.6 8.2,9 5,6.9 1.8,9 3,5.6 0,3.5 3.8,3.5" />
              </svg>
              Coup de cœur
            </span>
          )}
          {wine.bio && (
            <span style={{
              display: 'inline-block',
              padding: '3px 7px', borderRadius: 2,
              background: 'rgba(34,90,16,0.14)',
              color: '#3a7020',
              fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            }}>
              Bio
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); setWished(!wished); }}
          aria-label={wished ? 'Retirer de la wishlist' : 'Ajouter à la wishlist'}
          style={{
            width: 44, height: 44, borderRadius: 22,
            background: wished ? 'rgba(139,26,26,0.1)' : 'transparent',
            border: wished ? '1px solid rgba(139,26,26,0.3)' : `1px solid ${dark ? 'var(--glass-border)' : 'var(--border-light)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: dark ? 'var(--muted-dark)' : 'var(--muted-light)',
            flexShrink: 0,
            transition: 'all 200ms ease',
          }}
        >
          <CheckHeartFilled filled={wished} />
        </button>
      </div>

      {/* ── Bottle ── */}
      <Link href={`/produit/${wine.id}`} style={{ textDecoration: 'none' }}>
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
          height: 160, marginBottom: 16,
        }}>
          <BottleSVG
            color={COLOR_MAP[wine.color] ?? '#2A0E0E'}
            height={150}
            vintage={wine.vintage}
            glow={hovered}
          />
        </div>
      </Link>

      {/* ── Info ── */}
      <Link href={`/produit/${wine.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
        <div style={{
          fontSize: 10, letterSpacing: '0.16em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          color: dark ? 'var(--muted-dark)' : 'var(--muted-light)',
          marginBottom: 4,
        }}>
          {wine.domaine}
        </div>
        <div style={{
          fontSize: 10, letterSpacing: '0.12em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          color: dark ? 'rgba(250,250,249,0.3)' : 'rgba(26,16,16,0.3)',
          marginBottom: 6,
        }}>
          {wine.region} · {wine.country}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 400,
          color: dark ? 'var(--cream)' : 'var(--ink)',
          lineHeight: 1.2, marginBottom: 4,
        }}>
          {wine.name}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic', fontSize: 13,
          color: 'var(--gold)', marginBottom: 8,
        }}>
          {wine.vintage}
        </div>
      </Link>

      {/* ── Footer: price + actions ── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 14,
        borderTop: dark ? '1px solid var(--glass-border)' : '1px solid var(--border-light)',
        gap: 10, marginTop: 8,
      }}>
        <span style={{
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400,
          color: 'var(--rouge)', letterSpacing: '-0.5px',
        }}>
          {wine.price.toLocaleString('fr-FR')} €
        </span>
        <button
          onClick={handleAdd}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: added ? 'rgba(34,90,16,0.8)' : 'var(--rouge)',
            color: '#fff', border: 'none',
            borderRadius: 2,
            fontSize: 10, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            padding: '10px 14px',
            cursor: 'pointer', whiteSpace: 'nowrap',
            transition: 'background 200ms ease',
            minHeight: 44,
          }}
          onMouseEnter={(e) => {
            if (!added) (e.currentTarget as HTMLButtonElement).style.background = 'var(--rouge-h)';
          }}
          onMouseLeave={(e) => {
            if (!added) (e.currentTarget as HTMLButtonElement).style.background = 'var(--rouge)';
          }}
        >
          {added ? (
            <svg width={13} height={13} viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
              <polyline points="2,7 5,10 11,4" />
            </svg>
          ) : (
            <PlusIcon />
          )}
          {added ? 'Ajouté' : 'Ajouter'}
        </button>
      </div>
    </div>
  );
}
