'use client';
import { useState } from 'react';
import Link from 'next/link';

/* ── Données fictives ── */
const USER = {
  initiales: 'SC',
  nom: 'Sophie Clermont',
  email: 'sophie@exemple.com',
};

const ORDERS = [
  {
    ref: '#WR-2026-4821',
    date: '3 mai 2026',
    status: 'transit' as const,
    description: 'Château Margaux 2015 + Bollinger RD',
    total: 1215,
  },
  {
    ref: '#WR-2026-3917',
    date: '18 mars 2026',
    status: 'livre' as const,
    description: 'Coffret Bourgogne — 6 bouteilles',
    total: 980,
  },
  {
    ref: '#WR-2025-8142',
    date: '12 déc. 2025',
    status: 'cours' as const,
    description: 'Krug Grande Cuvée × 3',
    total: 660,
  },
];

const RAFFLES = [
  { name: 'Tirage Château Margaux 2015', participants: 1234, closing: '11 mai 2026' },
  { name: 'Tirage Romanée-Conti 2018', participants: 856, closing: '18 mai 2026' },
];

const STATUS_MAP = {
  livre: { label: 'Livré', bg: 'rgba(45,106,26,0.12)', color: '#2d6a1a' },
  transit: { label: 'En transit', bg: 'rgba(37,99,235,0.1)', color: '#1d4ed8' },
  cours: { label: 'En cours', bg: 'rgba(202,138,4,0.12)', color: '#92660a' },
};

const NAV_ITEMS = [
  { label: 'Tableau de bord', icon: DashIcon },
  { label: 'Mes commandes', icon: BoxIcon },
  { label: 'Mes abonnements', icon: StarIcon },
  { label: 'Mes participations', icon: TrophyIcon },
  { label: 'Mes adresses', icon: PinIcon },
  { label: 'Mes souhaits', icon: HeartIcon },
  { label: 'Paramètres', icon: GearIcon },
];

/* ── Icônes SVG inline ── */
function DashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 5l6-3 6 3v7l-6 3-6-3V5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8 2v13M2 5l6 3 6-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1l1.8 3.6 4 .6-2.9 2.8.7 4L8 10l-3.6 1.9.7-4L2.2 5.2l4-.6L8 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function TrophyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 1h6v5a3 3 0 01-6 0V1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8 9v3M5 15h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M2 2H5v3a2 2 0 01-3 0V2zM11 2h3v3a2 2 0 01-3 0V2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 1a5 5 0 015 5c0 3-5 9-5 9S3 9 3 6a5 5 0 015-5z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 13.5S1.5 9.5 1.5 5A3.5 3.5 0 018 3a3.5 3.5 0 016.5 2C14.5 9.5 8 13.5 8 13.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function GearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M2.9 2.9l1.4 1.4M11.7 11.7l1.4 1.4M2.9 13.1l1.4-1.4M11.7 4.3l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* ── Page principale ── */
export default function ComptePage() {
  const [activeNav, setActiveNav] = useState(0);

  return (
    <div style={{ minHeight: '100vh', background: '#0C0A09', display: 'flex' }}>
      {/* ── Sidebar dark glass ── */}
      <aside
        style={{
          width: 240,
          flexShrink: 0,
          background: 'rgba(250,250,249,0.04)',
          borderRight: '1px solid rgba(250,250,249,0.1)',
          display: 'flex',
          flexDirection: 'column',
          padding: '2.5rem 0',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'auto',
        }}
      >
        {/* Avatar */}
        <div style={{ padding: '0 1.75rem', marginBottom: '1.75rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'rgba(202,138,4,0.15)',
              border: '1.5px solid var(--gold-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              fontWeight: 500,
              color: 'var(--gold)',
              marginBottom: '1rem',
            }}
          >
            {USER.initiales}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 18,
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1.2,
              marginBottom: 4,
            }}
          >
            {USER.nom}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted-dark)' }}>{USER.email}</div>
        </div>

        {/* Séparateur */}
        <div style={{ height: 1, background: 'rgba(250,250,249,0.06)', margin: '0 0 0.75rem' }} />

        {/* Nav items */}
        <nav style={{ flex: 1 }}>
          {NAV_ITEMS.map((item, idx) => {
            const active = idx === activeNav;
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => setActiveNav(idx)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 1.75rem',
                  background: active ? 'rgba(202,138,4,0.1)' : 'transparent',
                  border: 'none',
                  borderLeft: `2px solid ${active ? 'var(--gold)' : 'transparent'}`,
                  cursor: 'pointer',
                  fontSize: 13,
                  fontFamily: 'var(--font-body)',
                  fontWeight: active ? 500 : 400,
                  color: active ? 'var(--gold)' : 'var(--muted-dark)',
                  textAlign: 'left',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(202,138,4,0.06)';
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--gold)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--muted-dark)';
                  }
                }}
              >
                <Icon />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Déconnexion */}
        <div style={{ padding: '1rem 0 0', borderTop: '1px solid rgba(250,250,249,0.06)' }}>
          <button
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 1.75rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontFamily: 'var(--font-body)',
              color: 'var(--rouge)',
              textAlign: 'left',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'rgba(139,26,26,0.08)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* ── Contenu principal ── */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', background: '#0C0A09', overflowY: 'auto' }}>
        {/* ── Dashboard (index 0) ── */}
        {activeNav === 0 && (
          <div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 38,
                fontWeight: 400,
                color: 'var(--cream)',
                marginBottom: '0.25rem',
              }}
            >
              Tableau de bord
            </h1>
            <p style={{ fontSize: 13, color: 'var(--muted-dark)', marginBottom: '2rem' }}>
              Bienvenue, {USER.nom.split(' ')[0]}
            </p>

            {/* Stat cards glass */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
              {[
                { value: '14', label: 'Commandes' },
                { value: '38', label: 'Vins achetés' },
                { value: '4', label: 'Participations actives' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  style={{
                    background: 'rgba(250,250,249,0.04)',
                    border: '1px solid rgba(250,250,249,0.08)',
                    padding: '1.75rem 1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 42,
                      fontWeight: 400,
                      color: 'var(--cream)',
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </span>
                  <span style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted-dark)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Dernières commandes */}
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                fontWeight: 400,
                color: 'var(--cream)',
                marginBottom: '1.25rem',
              }}
            >
              Dernières commandes
            </h2>
            <div
              style={{
                background: 'rgba(250,250,249,0.03)',
                border: '1px solid rgba(250,250,249,0.08)',
                marginBottom: '2.5rem',
                overflow: 'hidden',
              }}
            >
              {/* En-tête tableau */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
                  padding: '0.85rem 1.5rem',
                  borderBottom: '1px solid rgba(250,250,249,0.06)',
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--muted-dark)',
                }}
              >
                <span># Commande</span>
                <span>Date</span>
                <span>Statut</span>
                <span style={{ textAlign: 'right' }}>Total</span>
              </div>

              {/* Lignes */}
              {ORDERS.map((order) => {
                const s = STATUS_MAP[order.status];
                return (
                  <div
                    key={order.ref}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
                      padding: '1rem 1.5rem',
                      borderBottom: '1px solid rgba(250,250,249,0.04)',
                      alignItems: 'center',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'rgba(250,250,249,0.03)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--cream)', marginBottom: 2 }}>
                        {order.ref}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted-dark)' }}>{order.description}</div>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--muted-dark)' }}>{order.date}</span>
                    <span>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '3px 10px',
                          background: s.bg,
                          color: s.color,
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {s.label}
                      </span>
                    </span>
                    <span
                      style={{
                        textAlign: 'right',
                        fontFamily: 'var(--font-display)',
                        fontSize: 17,
                        color: 'var(--cream)',
                      }}
                    >
                      {order.total.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tirages en cours */}
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                fontWeight: 400,
                color: 'var(--cream)',
                marginBottom: '1.25rem',
              }}
            >
              Tirages en cours
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {RAFFLES.map((r) => (
                <div
                  key={r.name}
                  style={{
                    background: 'rgba(250,250,249,0.04)',
                    border: '1px solid rgba(250,250,249,0.08)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      fontSize: 9,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      background: 'rgba(202,138,4,0.1)',
                      border: '1px solid var(--gold-border)',
                      padding: '3px 10px',
                      alignSelf: 'flex-start',
                    }}
                  >
                    Participation active
                  </div>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 18,
                      fontWeight: 400,
                      color: 'var(--cream)',
                      lineHeight: 1.3,
                    }}
                  >
                    {r.name}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--muted-dark)' }}>
                    <span>{r.participants.toLocaleString('fr-FR')} participants</span>
                    <span>Tirage le {r.closing}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Mes commandes (index 1) ── */}
        {activeNav === 1 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Mes commandes
            </h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {ORDERS.map((order) => {
                const s = STATUS_MAP[order.status];
                return (
                  <div
                    key={order.ref}
                    style={{
                      background: 'rgba(250,250,249,0.04)',
                      border: '1px solid rgba(250,250,249,0.08)',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--cream)' }}>{order.ref}</span>
                      <span style={{ fontSize: 12, color: 'var(--muted-dark)' }}>{order.description} · {order.date}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <span
                        style={{
                          padding: '3px 10px',
                          background: s.bg,
                          color: s.color,
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {s.label}
                      </span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--cream)' }}>
                        {order.total.toLocaleString('fr-FR')} €
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Mes abonnements (index 2) ── */}
        {activeNav === 2 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Mes abonnements
            </h1>
            <div
              style={{
                background: 'rgba(250,250,249,0.04)',
                border: '1px solid rgba(250,250,249,0.08)',
                padding: '1.75rem',
                maxWidth: 480,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--cream)', marginBottom: 4 }}>
                    Abonnement Premium
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted-dark)' }}>Renouvellement le 1er juin 2026</div>
                </div>
                <span
                  style={{
                    padding: '4px 12px',
                    background: 'rgba(45,106,26,0.12)',
                    color: '#2d6a1a',
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Actif
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--gold)', marginBottom: '1rem' }}>
                20 € / mois
              </div>
              <button
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '10px 20px',
                  background: 'transparent',
                  border: '1px solid rgba(139,26,26,0.4)',
                  color: 'var(--rouge)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Résilier
              </button>
            </div>
          </div>
        )}

        {/* ── Mes participations (index 3) ── */}
        {activeNav === 3 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Mes participations
            </h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {RAFFLES.map((r) => (
                <div
                  key={r.name}
                  style={{
                    background: 'rgba(250,250,249,0.04)',
                    border: '1px solid rgba(250,250,249,0.08)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    Participation active
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--cream)', lineHeight: 1.3 }}>
                    {r.name}
                  </p>
                  <div style={{ fontSize: 12, color: 'var(--muted-dark)' }}>Tirage le {r.closing}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Mes adresses (index 4) ── */}
        {activeNav === 4 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Mes adresses
            </h1>
            <div
              style={{
                background: 'rgba(250,250,249,0.04)',
                border: '1px solid rgba(250,250,249,0.08)',
                padding: '1.75rem',
                maxWidth: 340,
              }}
            >
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
                Adresse principale
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--cream)', lineHeight: 1.8 }}>
                Sophie Clermont<br />
                12 rue de la Paix<br />
                75001 Paris<br />
                France
              </div>
              <button
                style={{
                  marginTop: '1rem',
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  padding: 0,
                }}
              >
                Modifier →
              </button>
            </div>
          </div>
        )}

        {/* ── Mes souhaits (index 5) ── */}
        {activeNav === 5 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Mes souhaits
            </h1>
            <p style={{ color: 'var(--muted-dark)', fontSize: 14 }}>
              Retrouvez ici les vins que vous avez ajoutés à votre liste de souhaits.
            </p>
            <Link href="/liste-souhaits" style={{ display: 'inline-block', marginTop: '1.5rem' }}>
              <button
                style={{
                  background: 'var(--gold)',
                  color: '#fff',
                  border: 'none',
                  padding: '12px 28px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Voir ma liste
              </button>
            </Link>
          </div>
        )}

        {/* ── Paramètres (index 6) ── */}
        {activeNav === 6 && (
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 400, color: 'var(--cream)', marginBottom: '1.75rem' }}>
              Paramètres
            </h1>
            <div
              style={{
                background: 'rgba(250,250,249,0.04)',
                border: '1px solid rgba(250,250,249,0.08)',
                padding: '1.75rem',
                maxWidth: 520,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}
            >
              {[
                { label: 'Prénom', value: 'Sophie' },
                { label: 'Nom', value: 'Clermont' },
                { label: 'Email', value: 'sophie@exemple.com' },
                { label: 'Téléphone', value: '+33 6 12 34 56 78' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--muted-dark)',
                    }}
                  >
                    {label}
                  </label>
                  <input
                    defaultValue={value}
                    style={{
                      border: '1px solid rgba(250,250,249,0.12)',
                      padding: '11px 14px',
                      fontSize: 14,
                      background: 'rgba(250,250,249,0.05)',
                      color: 'var(--cream)',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                      width: '100%',
                    }}
                  />
                </div>
              ))}
              <button
                style={{
                  alignSelf: 'flex-start',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  padding: '12px 24px',
                  background: 'var(--gold)',
                  color: '#fff',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
