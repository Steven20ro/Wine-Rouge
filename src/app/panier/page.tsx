'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { BottleSVG } from '@/components/BottleSVG';

export default function PanierPage() {
  const { items, updateQty, removeItem, total, count } = useCart();

  const shipping = total > 150 ? 0 : 8.9;
  const grandTotal = total + shipping;

  return (
    <div style={{ minHeight: '100vh', background: '#F6F2EC' }}>
      {/* ── Header dark ── */}
      <div style={{ background: '#0C0A09', padding: '3rem 6rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 48,
            fontWeight: 400,
            color: 'var(--cream)',
            lineHeight: 1.1,
            marginBottom: '0.75rem',
          }}
        >
          Mon Panier
        </h1>
        <nav style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--muted-dark)', letterSpacing: '0.04em' }}>
          <Link href="/" style={{ color: 'var(--muted-dark)', textDecoration: 'none' }}>Accueil</Link>
          <span>/</span>
          <span style={{ color: 'var(--cream)', opacity: 0.6 }}>Mon Panier</span>
        </nav>
      </div>

      {/* ── Contenu ── */}
      <div style={{ background: '#F6F2EC', padding: '3rem 6rem' }}>
        {items.length === 0 ? (
          /* Panier vide */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '5rem 2rem',
              textAlign: 'center',
              gap: '1.5rem',
            }}
          >
            <BottleSVG color="rgba(26,16,16,0.18)" height={160} />
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 28,
                fontWeight: 400,
                color: 'var(--ink)',
                opacity: 0.5,
              }}
            >
              Votre panier est vide
            </p>
            <p style={{ fontSize: 14, color: 'var(--muted)', maxWidth: 360 }}>
              Explorez notre sélection de vins d'exception et composez votre cave idéale.
            </p>
            <Link href="/catalogue">
              <button
                style={{
                  background: 'var(--gold)',
                  color: '#fff',
                  border: 'none',
                  padding: '14px 32px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Explorer la cave
              </button>
            </Link>
          </div>
        ) : (
          /* Layout 2 colonnes */
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
            {/* ── Colonne gauche — Articles ── */}
            <div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  marginBottom: '1.25rem',
                }}
              >
                {count} article{count > 1 ? 's' : ''}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: '#fff',
                      border: '1px solid rgba(26,16,16,0.08)',
                      padding: '1.5rem',
                      display: 'grid',
                      gridTemplateColumns: 'auto 1fr auto',
                      gap: '1.25rem',
                      alignItems: 'center',
                    }}
                  >
                    {/* Miniature bouteille */}
                    <div style={{ display: 'flex', justifyContent: 'center', width: 56 }}>
                      <BottleSVG color="var(--rouge)" height={80} vintage={item.vintage} />
                    </div>

                    {/* Infos vin */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 18,
                          fontWeight: 400,
                          color: 'var(--ink)',
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                          fontSize: 14,
                          color: 'var(--gold)',
                        }}
                      >
                        {item.vintage}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>{item.domaine}</span>
                    </div>

                    {/* Quantité + prix + supprimer */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 20,
                          fontWeight: 600,
                          color: 'var(--rouge)',
                        }}
                      >
                        {(item.price * item.quantity).toLocaleString('fr-FR')} €
                      </span>

                      {/* Sélecteur quantité */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '1px solid rgba(26,16,16,0.15)',
                          background: '#F6F2EC',
                        }}
                      >
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          style={{
                            width: 44,
                            height: 44,
                            background: 'none',
                            border: 'none',
                            fontSize: 18,
                            color: 'var(--muted)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            lineHeight: 1,
                          }}
                          aria-label="Diminuer la quantité"
                        >
                          −
                        </button>
                        <span
                          style={{
                            width: 44,
                            height: 44,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: 'var(--font-body)',
                            fontSize: 15,
                            fontWeight: 600,
                            color: 'var(--ink)',
                            borderLeft: '1px solid rgba(26,16,16,0.12)',
                            borderRight: '1px solid rgba(26,16,16,0.12)',
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          style={{
                            width: 44,
                            height: 44,
                            background: 'none',
                            border: 'none',
                            fontSize: 18,
                            color: 'var(--muted)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            lineHeight: 1,
                          }}
                          aria-label="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>

                      {/* Bouton supprimer */}
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'rgba(26,16,16,0.28)',
                          padding: 4,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'color 0.15s',
                        }}
                        aria-label={`Supprimer ${item.name}`}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--rouge)')}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(26,16,16,0.28)')}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total articles */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.25rem 0',
                  borderTop: '1px solid rgba(26,16,16,0.1)',
                  marginTop: '1rem',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--muted)', letterSpacing: '0.05em' }}>
                  Sous-total ({count} article{count > 1 ? 's' : ''})
                </span>
                <span
                  style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400, color: 'var(--ink)' }}
                >
                  {total.toLocaleString('fr-FR')} €
                </span>
              </div>
            </div>

            {/* ── Colonne droite — Récap glass ── */}
            <div
              style={{
                position: 'sticky',
                top: '2rem',
                background: 'rgba(246,242,236,0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(26,16,16,0.1)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 24,
                  fontWeight: 400,
                  color: 'var(--ink)',
                  lineHeight: 1,
                }}
              >
                Récapitulatif
              </h2>

              <div style={{ height: 1, background: 'rgba(26,16,16,0.08)' }} />

              {/* Lignes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--muted)' }}>
                  <span>Sous-total</span>
                  <span>{total.toLocaleString('fr-FR')} €</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--muted)' }}>
                  <span>Livraison</span>
                  <span style={{ color: shipping === 0 ? '#2d6a1a' : 'var(--muted)' }}>
                    {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2).replace('.', ',')} €`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p style={{ fontSize: 11, color: 'var(--muted)', fontStyle: 'italic' }}>
                    Livraison offerte dès 150 €
                  </p>
                )}
              </div>

              <div style={{ height: 1, background: 'rgba(26,16,16,0.08)' }} />

              {/* Total */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', color: 'var(--ink)' }}>Total TTC</span>
                <span
                  style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400, color: 'var(--ink)', lineHeight: 1 }}
                >
                  {grandTotal.toLocaleString('fr-FR', { minimumFractionDigits: grandTotal % 1 !== 0 ? 2 : 0 })} €
                </span>
              </div>

              {/* Bouton Commander */}
              <Link href="/checkout" style={{ display: 'block' }}>
                <button
                  style={{
                    width: '100%',
                    height: 56,
                    background: 'var(--gold)',
                    color: '#fff',
                    border: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.88')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}
                >
                  Commander
                </button>
              </Link>

              {/* Lien continuer */}
              <Link
                href="/catalogue"
                style={{
                  textAlign: 'center',
                  fontSize: 12,
                  color: 'var(--muted)',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                }}
              >
                ← Continuer mes achats
              </Link>

              {/* Garanties */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  borderTop: '1px solid rgba(26,16,16,0.08)',
                  paddingTop: '1rem',
                  marginTop: '0.25rem',
                }}
              >
                {[
                  'Paiement 100 % sécurisé SSL',
                  'Emballage soigné & protection',
                  'Livraison suivie 48h',
                ].map((label) => (
                  <div
                    key={label}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--muted)' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <circle cx="6" cy="6" r="5" stroke="var(--gold)" strokeWidth="1" />
                      <path d="M3.5 6l1.8 1.8L8.5 4" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
