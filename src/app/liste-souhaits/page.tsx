'use client';
import Link from 'next/link';
import { wines } from '@/data/wines';
import { WineCard } from '@/components/WineCard';

export default function ListeSouhaitsPage() {
  const wishlist = wines.slice(0, 3);

  return (
    <>
      {/* Header dark */}
      <section style={{ background: 'var(--dark)', padding: '4rem 6rem', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{
          display: 'flex', gap: 8, alignItems: 'center',
          fontSize: 11, color: 'var(--muted-dark)', marginBottom: '1.5rem',
        }}>
          <Link href="/" style={{ color: 'var(--muted-dark)', textDecoration: 'none' }}>Accueil</Link>
          <span>/</span>
          <span style={{ color: 'var(--cream)' }}>Mes souhaits</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--cream)', lineHeight: 1.05, margin: 0 }}>
            Ma liste de{' '}
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>souhaits</em>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 18, fontWeight: 400, color: 'var(--muted-dark)', marginLeft: 16 }}>
              ({wishlist.length} vins)
            </span>
          </h1>
          <Link href="/catalogue" style={{
            fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase',
            color: 'var(--gold)', textDecoration: 'none',
          }}>
            Continuer mes achats →
          </Link>
        </div>
      </section>

      {/* Grille */}
      <section style={{ background: 'var(--bg)', padding: '4rem 6rem' }}>
        {wishlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--muted)' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: '1rem', color: 'var(--ink)' }}>Votre liste est vide</p>
            <Link href="/catalogue">
              <button style={{
                padding: '14px 32px', background: 'var(--rouge)', color: 'white',
                border: 'none', cursor: 'pointer', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase',
              }}>
                Explorer la cave →
              </button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {wishlist.map((wine) => (
              <WineCard key={wine.id} wine={wine} />
            ))}
          </div>
        )}

        {/* Partager */}
        {wishlist.length > 0 && (
          <div style={{
            marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--glass-bg)', backdropFilter: 'blur(16px)',
            border: '1px solid var(--border)', padding: '2rem 2.5rem',
          }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--rouge)', marginBottom: 8 }}>Partager ma liste</div>
              <p style={{ fontSize: 13, color: 'var(--muted)', margin: 0 }}>Envoyez votre liste à un proche pour qu&apos;il vous offre les bouteilles de votre choix.</p>
            </div>
            <button style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '12px 24px', background: 'var(--rouge)', color: 'white',
              border: 'none', cursor: 'pointer',
            }}>
              Copier le lien
            </button>
          </div>
        )}
      </section>
    </>
  );
}
