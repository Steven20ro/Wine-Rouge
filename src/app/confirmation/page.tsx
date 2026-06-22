import Link from 'next/link';

export default function ConfirmationPage() {
  return (
    <section style={{
      background: 'var(--dark)', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '4rem',
    }}>
      <div style={{
        background: 'var(--glass)', border: '1px solid var(--glass-border)',
        backdropFilter: 'blur(16px) saturate(1.4)',
        padding: '4rem 3rem', maxWidth: 520, width: '100%', textAlign: 'center',
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'var(--gold-light)', border: '1px solid var(--gold-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 2rem',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 42, color: 'var(--cream)',
          margin: '0 0 1rem', lineHeight: 1.1,
        }}>
          Commande{' '}
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>confirmée</em>
        </h1>

        <p style={{ fontSize: 15, color: 'var(--muted-dark)', lineHeight: 1.7, margin: '0 0 0.5rem' }}>
          Votre commande <strong style={{ color: 'var(--cream)' }}>#WR-2026-4821</strong> a bien été reçue. Vous recevrez un e-mail de confirmation et un numéro de suivi dès l&apos;expédition.
        </p>
        <p style={{ fontSize: 13, color: 'rgba(250,250,249,0.3)', margin: '0 0 2.5rem' }}>
          Livraison estimée : 48h ouvrées
        </p>

        <div style={{
          background: 'rgba(250,250,249,0.04)', border: '1px solid var(--glass-border)',
          padding: '1.5rem 2rem', marginBottom: '2rem', textAlign: 'left',
        }}>
          {[['Commande', '#WR-2026-4821'], ['Livraison estimée', '07 – 08 mai 2026'], ['Total réglé', '453 €']].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 10 }}>
              <span style={{ color: 'var(--muted-dark)' }}>{l}</span>
              <span style={{ color: l === 'Total réglé' ? 'var(--gold)' : 'var(--cream)', fontFamily: l === 'Total réglé' ? 'var(--font-display)' : 'var(--font-body)', fontSize: l === 'Total réglé' ? 18 : 13 }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link href="/compte">
            <button style={{
              padding: '14px 28px', background: 'var(--gold)', color: 'var(--dark)',
              border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
            }}>
              Mes commandes
            </button>
          </Link>
          <Link href="/">
            <button style={{
              padding: '14px 28px', background: 'var(--glass)', color: 'var(--cream)',
              border: '1px solid var(--glass-border)', cursor: 'pointer', fontSize: 11,
              fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
              backdropFilter: 'blur(8px)',
            }}>
              Accueil
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
