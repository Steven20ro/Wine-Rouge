'use client';
import Link from 'next/link';
import { domains } from '@/data/wines';

export default function DomainesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        background: 'var(--dark)',
        padding: '6rem',
        minHeight: '40vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(139,26,26,0.12) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 680 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--gold-light)', border: '1px solid var(--gold-border)',
            borderRadius: 100, padding: '6px 16px', marginBottom: '1.5rem',
          }}>
            <span style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              Notre réseau vigneron
            </span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1.05,
            color: 'var(--cream)', margin: '0 0 1.5rem',
          }}>
            Les Domaines{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Wine Rouge</em>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--muted-dark)', maxWidth: 520, lineHeight: 1.7, margin: 0 }}>
            Nous travaillons en direct avec 280 domaines soigneusement sélectionnés à travers la France, l&apos;Italie, l&apos;Espagne et au-delà.
          </p>
        </div>
      </section>

      {/* Stats */}
      <div style={{
        background: 'var(--dark-2)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        borderBottom: '1px solid var(--glass-border)',
      }}>
        {[['280', 'Domaines partenaires'], ['18', 'Pays représentés'], ['1 200+', 'Références'], ['15 ans', "D'expertise"]].map(([n, l]) => (
          <div key={l} style={{
            padding: '2rem', textAlign: 'center',
            borderRight: '1px solid var(--glass-border)',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--gold)', display: 'block' }}>{n}</span>
            <span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted-dark)', display: 'block', marginTop: 6 }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Grid domaines */}
      <section style={{ background: 'var(--dark)', padding: '5rem 6rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {domains.map((d) => (
            <div key={d.num} style={{
              background: 'var(--glass)', border: '1px solid var(--glass-border)',
              backdropFilter: 'blur(16px) saturate(1.4)',
              padding: '2rem 1.8rem', borderRadius: 2,
              cursor: 'pointer',
              transition: 'border-color 200ms ease, transform 450ms cubic-bezier(0.23,1,0.320,1)',
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--gold-border)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--glass-border)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: 'rgba(202,138,4,0.15)', lineHeight: 1, marginBottom: '0.5rem' }}>{d.num}</div>
              <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8, fontFamily: 'var(--font-body)' }}>{d.country} · {d.region}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--cream)', marginBottom: 4, lineHeight: 1.2 }}>{d.name}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--muted-dark)', marginBottom: 14 }}>{d.sub}</div>
              <p style={{ fontSize: 13, color: 'var(--muted-dark)', lineHeight: 1.65, margin: '0 0 1.2rem' }}>{d.desc}</p>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                paddingTop: 14, borderTop: '1px solid var(--glass-border)',
              }}>
                <span style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(250,250,249,0.3)' }}>{d.count} références</span>
                <Link href="/catalogue" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', textDecoration: 'none' }}>
                  Voir les vins →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA rejoindre */}
      <section style={{
        background: 'var(--dark-3)', padding: '5rem 6rem',
        borderTop: '1px solid var(--glass-border)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--glass)', border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(16px)', padding: '3rem 4rem',
        }}>
          <div style={{ maxWidth: 480 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>Vous êtes vigneron ?</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--cream)', lineHeight: 1.2, margin: '0 0 12px' }}>Rejoignez notre réseau</h3>
            <p style={{ fontSize: 14, color: 'var(--muted-dark)', lineHeight: 1.7, margin: 0 }}>Nous sommes toujours à la recherche de nouveaux domaines d&apos;exception pour enrichir notre sélection.</p>
          </div>
          <Link href="/contact">
            <button style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
              padding: '16px 32px', background: 'var(--gold)', color: 'var(--dark)',
              border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            }}>
              Nous contacter →
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}
