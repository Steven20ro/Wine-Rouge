'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { Raffle } from '@/data/wines';
import { CountdownTimer } from './CountdownTimer';

interface RaffleCardProps {
  raffle: Raffle;
}

function UserIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
      <circle cx={8} cy={5.5} r={3} />
      <path d="M2 14c0-3.31 2.69-6 6-6s6 2.69 6 6" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
      <path d="M5 2h6v5a3 3 0 0 1-6 0V2z" />
      <path d="M5 4H3a2 2 0 0 0 0 4h2" />
      <path d="M11 4h2a2 2 0 0 1 0 4h-2" />
      <line x1={8} y1={10} x2={8} y2={13} />
      <line x1={5} y1={13} x2={11} y2={13} />
    </svg>
  );
}

const STATUS_LABELS: Record<Raffle['status'], string> = {
  open:      'Ouvert',
  closed:    'Fermé',
  drawn:     'Tiré',
  completed: 'Terminé',
};

export function RaffleCard({ raffle }: RaffleCardProps) {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const isOpen = raffle.status === 'open';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--glass)',
        border: `1px solid ${hovered && isOpen ? 'rgba(139,26,26,0.45)' : 'var(--glass-border)'}`,
        backdropFilter: 'blur(16px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
        borderRadius: 4,
        padding: '28px 24px',
        display: 'flex', flexDirection: 'column', gap: 20,
        transition: 'border-color 200ms ease, box-shadow 200ms ease',
        boxShadow: hovered && isOpen
          ? '0 8px 32px rgba(139,26,26,0.12)'
          : 'none',
      }}
    >
      {/* ── Header: status + prize value ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 2,
          background: isOpen ? 'rgba(139,26,26,0.15)' : 'rgba(250,250,249,0.08)',
          color: isOpen ? 'var(--rouge)' : 'var(--muted-dark)',
          fontSize: 9, fontWeight: 600, letterSpacing: '0.15em',
          textTransform: 'uppercase', fontFamily: 'var(--font-body)',
        }}>
          {isOpen && (
            <span style={{
              width: 6, height: 6, borderRadius: 3,
              background: 'var(--rouge)', display: 'inline-block',
              animation: 'pulse 2s infinite',
            }} />
          )}
          {STATUS_LABELS[raffle.status]}
        </span>

        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: 10, color: 'var(--muted-dark)',
            fontFamily: 'var(--font-body)', letterSpacing: '0.08em',
            marginBottom: 2,
          }}>
            Valeur du lot
          </div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 22,
            color: 'var(--gold)', fontWeight: 400,
          }}>
            {raffle.prizeValue.toLocaleString('fr-FR')} €
          </div>
        </div>
      </div>

      {/* ── Title ── */}
      <div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          marginBottom: 8,
        }}>
          <span style={{ color: 'var(--gold)', opacity: 0.7 }}>
            <TrophyIcon />
          </span>
          <span style={{
            fontSize: 10, letterSpacing: '0.16em',
            textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            color: 'var(--muted-dark)',
          }}>
            Tirage au sort
          </span>
        </div>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400,
          color: 'var(--cream)', lineHeight: 1.2,
        }}>
          {raffle.name}
        </h3>
        <p style={{
          marginTop: 8, fontSize: 13, color: 'var(--muted-dark)',
          fontFamily: 'var(--font-body)', lineHeight: 1.7,
          display: '-webkit-box', WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {raffle.description}
        </p>
      </div>

      {/* ── Countdown ── */}
      {isOpen && (
        <div>
          <div style={{
            fontSize: 10, letterSpacing: '0.14em',
            textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            color: 'var(--muted-dark)', marginBottom: 12,
          }}>
            Tirage dans
          </div>
          <CountdownTimer drawDate={raffle.drawDate} />
        </div>
      )}

      {/* ── Participants ── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        color: 'var(--muted-dark)',
      }}>
        <UserIcon />
        <span style={{ fontSize: 13, fontFamily: 'var(--font-body)' }}>
          <strong style={{ color: 'var(--cream)', fontWeight: 500 }}>
            {raffle.participants.toLocaleString('fr-FR')}
          </strong>{' '}
          participant{raffle.participants > 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: 1, background: 'var(--glass-border)' }} />

      {/* ── CTA ── */}
      <Link href={`/tirages/${raffle.id}`} style={{ textDecoration: 'none' }}>
        <button
          disabled={!isOpen}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          style={{
            width: '100%',
            padding: '14px 24px', minHeight: 48,
            borderRadius: 2, border: 'none',
            background: !isOpen
              ? 'rgba(250,250,249,0.08)'
              : btnHovered
                ? 'linear-gradient(135deg, var(--rouge-h), #c02828)'
                : 'linear-gradient(135deg, var(--rouge), var(--rouge-h))',
            color: !isOpen ? 'var(--muted-dark)' : '#fff',
            fontSize: 11, fontWeight: 600, letterSpacing: '0.16em',
            textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            cursor: isOpen ? 'pointer' : 'not-allowed',
            transition: 'background 200ms ease, transform 200ms ease',
            transform: btnHovered && isOpen ? 'translateY(-1px)' : 'none',
          }}
        >
          {isOpen ? 'Participer au tirage' : 'Tirage terminé'}
        </button>
      </Link>
    </div>
  );
}
