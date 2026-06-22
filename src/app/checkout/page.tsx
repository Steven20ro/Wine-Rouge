'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { BottleSVG } from '@/components/BottleSVG';

type StepId = 1 | 2 | 3;

const STEPS: { id: StepId; label: string }[] = [
  { id: 1, label: 'Livraison' },
  { id: 2, label: 'Paiement' },
  { id: 3, label: 'Confirmation' },
];

/* ── Sous-composants réutilisables ── */
function Field({
  label,
  placeholder,
  type = 'text',
  full,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  type?: string;
  full?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={{ gridColumn: full ? '1 / -1' : undefined, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: '1px solid rgba(26,16,16,0.15)',
          padding: '12px 14px',
          fontSize: 14,
          background: '#fff',
          color: 'var(--ink)',
          outline: 'none',
          fontFamily: 'var(--font-body)',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

function RadioOption({
  selected,
  onClick,
  title,
  sub,
  price,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  sub: string;
  price: string;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '1rem 1.25rem',
        border: `1.5px solid ${selected ? 'var(--rouge)' : 'rgba(26,16,16,0.12)'}`,
        cursor: 'pointer',
        background: selected ? 'rgba(139,26,26,0.03)' : '#fff',
        transition: 'all 0.15s',
        marginBottom: 10,
      }}
    >
      {/* Radio circle */}
      <div
        style={{
          width: 18,
          height: 18,
          border: `1.5px solid ${selected ? 'var(--rouge)' : 'rgba(26,16,16,0.2)'}`,
          borderRadius: '50%',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected && (
          <div style={{ width: 10, height: 10, background: 'var(--rouge)', borderRadius: '50%' }} />
        )}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{sub}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--ink)' }}>{price}</span>
    </div>
  );
}

/* ── Page principale ── */
export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState<StepId>(1);
  const [delivery, setDelivery] = useState<'chrono' | 'relay'>('chrono');

  /* Formulaire livraison */
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    adresse: '',
    cp: '',
    ville: '',
    pays: 'France',
  });

  /* Formulaire paiement */
  const [card, setCard] = useState({
    numero: '',
    expiration: '',
    cvv: '',
    titulaire: '',
  });

  const shippingCost = delivery === 'chrono' ? 8.9 : 4.9;
  const grandTotal = total + (total > 150 ? 0 : shippingCost);

  function updateForm(k: keyof typeof form) {
    return (v: string) => setForm((prev) => ({ ...prev, [k]: v }));
  }

  function updateCard(k: keyof typeof card) {
    return (v: string) => setCard((prev) => ({ ...prev, [k]: v }));
  }

  function handleConfirm() {
    clearCart();
    setStep(3);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F6F2EC' }}>
      {/* ── Header dark ── */}
      <div style={{ background: '#0C0A09', padding: '2.5rem 6rem 2rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 40,
            fontWeight: 400,
            color: 'var(--cream)',
            marginBottom: '0.5rem',
          }}
        >
          Commander
        </h1>
        <nav style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--muted-dark)' }}>
          <Link href="/" style={{ color: 'var(--muted-dark)', textDecoration: 'none' }}>Accueil</Link>
          <span>/</span>
          <Link href="/panier" style={{ color: 'var(--muted-dark)', textDecoration: 'none' }}>Panier</Link>
          <span>/</span>
          <span style={{ color: 'var(--cream)', opacity: 0.6 }}>Commander</span>
        </nav>

        {/* ── Steps indicator ── */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '2rem', gap: 0 }}>
          {STEPS.map((s, idx) => {
            const done = s.id < step;
            const active = s.id === step;
            return (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
                {/* Cercle numéroté */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: active
                        ? 'var(--rouge)'
                        : done
                        ? 'rgba(250,250,249,0.15)'
                        : 'rgba(250,250,249,0.06)',
                      border: active
                        ? '2px solid var(--rouge)'
                        : done
                        ? '2px solid rgba(250,250,249,0.3)'
                        : '2px solid rgba(250,250,249,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 600,
                      color: done || active ? 'var(--cream)' : 'rgba(250,250,249,0.3)',
                      transition: 'all 0.25s',
                    }}
                  >
                    {done ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7l3.5 3.5 5.5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      s.id
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: active
                        ? 'var(--cream)'
                        : done
                        ? 'rgba(250,250,249,0.5)'
                        : 'rgba(250,250,249,0.25)',
                    }}
                  >
                    {s.label}
                  </span>
                </div>

                {/* Ligne de connexion */}
                {idx < STEPS.length - 1 && (
                  <div
                    style={{
                      width: 120,
                      height: 1,
                      marginBottom: 22,
                      background: done
                        ? 'rgba(250,250,249,0.25)'
                        : 'rgba(250,250,249,0.08)',
                      transition: 'background 0.25s',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Corps de page ── */}
      <div style={{ padding: '3rem 6rem', background: '#F6F2EC' }}>
        {step === 3 ? (
          /* ── Step 3 : Confirmation ── */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '4rem 2rem',
              gap: '1.5rem',
            }}
          >
            {/* Check SVG doré */}
            <div
              style={{
                width: 80,
                height: 80,
                background: 'var(--gold-light)',
                borderRadius: '50%',
                border: '2px solid var(--gold-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M6 16l7 7 13-14"
                  stroke="var(--gold)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 42,
                fontWeight: 400,
                color: 'var(--ink)',
                lineHeight: 1.1,
              }}
            >
              Commande confirmée
            </h2>
            <p style={{ fontSize: 15, color: 'var(--muted)', maxWidth: 440, lineHeight: 1.7 }}>
              Merci pour votre commande. Vous recevrez un email de confirmation sous peu avec le suivi de votre livraison.
            </p>
            <Link href="/catalogue">
              <button
                style={{
                  background: 'var(--gold)',
                  color: '#fff',
                  border: 'none',
                  padding: '14px 36px',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  marginTop: '0.5rem',
                }}
              >
                Continuer la cave
              </button>
            </Link>
          </div>
        ) : (
          /* ── Steps 1 & 2 — Layout 2 colonnes ── */
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2.5rem', alignItems: 'start' }}>
            {/* ── Colonne gauche ── */}
            <div>
              {/* Step 1 — Livraison */}
              {step === 1 && (
                <div>
                  <SectionTitle>Adresse de livraison</SectionTitle>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1rem',
                      marginBottom: '2rem',
                    }}
                  >
                    <Field label="Prénom" placeholder="Jean" value={form.prenom} onChange={updateForm('prenom')} />
                    <Field label="Nom" placeholder="Dupont" value={form.nom} onChange={updateForm('nom')} />
                    <Field label="Adresse" placeholder="12 rue de la Paix" full value={form.adresse} onChange={updateForm('adresse')} />
                    <Field label="Code postal" placeholder="75001" value={form.cp} onChange={updateForm('cp')} />
                    <Field label="Ville" placeholder="Paris" value={form.ville} onChange={updateForm('ville')} />
                    <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <label
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--muted)',
                        }}
                      >
                        Pays
                      </label>
                      <select
                        value={form.pays}
                        onChange={(e) => updateForm('pays')(e.target.value)}
                        style={{
                          border: '1px solid rgba(26,16,16,0.15)',
                          padding: '12px 14px',
                          fontSize: 14,
                          background: '#fff',
                          color: 'var(--ink)',
                          outline: 'none',
                          fontFamily: 'var(--font-body)',
                          cursor: 'pointer',
                          width: '100%',
                        }}
                      >
                        <option>France</option>
                        <option>Belgique</option>
                        <option>Suisse</option>
                        <option>Luxembourg</option>
                      </select>
                    </div>
                  </div>

                  <SectionTitle>Mode de livraison</SectionTitle>
                  <RadioOption
                    selected={delivery === 'chrono'}
                    onClick={() => setDelivery('chrono')}
                    title="Chronopost"
                    sub="Livraison en 48h — Suivie et assurée"
                    price={total > 150 ? 'Gratuit' : '8,90 €'}
                  />
                  <RadioOption
                    selected={delivery === 'relay'}
                    onClick={() => setDelivery('relay')}
                    title="Point relais"
                    sub="Livraison en 3–5 jours ouvrés"
                    price="4,90 €"
                  />

                  <button
                    onClick={() => setStep(2)}
                    style={{
                      width: '100%',
                      background: 'var(--rouge)',
                      color: '#fff',
                      border: 'none',
                      padding: '16px',
                      fontFamily: 'var(--font-body)',
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      marginTop: '1rem',
                      transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.88')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}
                  >
                    Continuer vers le paiement →
                  </button>
                </div>
              )}

              {/* Step 2 — Paiement */}
              {step === 2 && (
                <div>
                  <SectionTitle>Informations de paiement</SectionTitle>
                  <div
                    style={{
                      background: 'rgba(246,242,236,0.75)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid rgba(26,16,16,0.1)',
                      padding: '1.75rem',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: '1.25rem',
                        padding: '0.75rem 1rem',
                        background: 'rgba(202,138,4,0.06)',
                        border: '1px solid var(--gold-border)',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M7 1a6 6 0 100 12A6 6 0 007 1zm0 5v5m0-7.5v.5" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                      <span style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>
                        Paiement simulé — aucune transaction réelle n'est effectuée.
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <Field
                        label="Numéro de carte"
                        placeholder="4242 4242 4242 4242"
                        full
                        value={card.numero}
                        onChange={updateCard('numero')}
                      />
                      <Field
                        label="Date d'expiration"
                        placeholder="MM / AA"
                        value={card.expiration}
                        onChange={updateCard('expiration')}
                      />
                      <Field label="CVV" placeholder="123" value={card.cvv} onChange={updateCard('cvv')} />
                      <Field
                        label="Titulaire de la carte"
                        placeholder="Jean Dupont"
                        full
                        value={card.titulaire}
                        onChange={updateCard('titulaire')}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      onClick={() => setStep(1)}
                      style={{
                        background: 'transparent',
                        border: '1px solid rgba(26,16,16,0.18)',
                        padding: '14px 24px',
                        fontFamily: 'var(--font-body)',
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        color: 'var(--ink)',
                      }}
                    >
                      ← Retour
                    </button>
                    <button
                      onClick={handleConfirm}
                      style={{
                        flex: 1,
                        background: 'var(--gold)',
                        color: '#fff',
                        border: 'none',
                        padding: '14px',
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
                      Confirmer la commande — {grandTotal.toLocaleString('fr-FR')} €
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* ── Colonne droite — Récap ── */}
            <div
              style={{
                position: 'sticky',
                top: '2rem',
                background: '#fff',
                border: '1px solid rgba(26,16,16,0.1)',
              }}
            >
              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  borderBottom: '1px solid rgba(26,16,16,0.08)',
                  fontFamily: 'var(--font-display)',
                  fontSize: 20,
                  fontWeight: 400,
                  color: 'var(--ink)',
                }}
              >
                Ma commande
              </div>

              {items.length === 0 ? (
                <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
                  Votre panier est vide
                </div>
              ) : (
                <>
                  <div
                    style={{
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      borderBottom: '1px solid rgba(26,16,16,0.08)',
                    }}
                  >
                    {items.map((item) => (
                      <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <BottleSVG color="var(--rouge)" height={60} vintage={item.vintage} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--ink)', lineHeight: 1.3 }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                            {item.vintage} · ×{item.quantity}
                          </div>
                        </div>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--ink)' }}>
                          {(item.price * item.quantity).toLocaleString('fr-FR')} €
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)' }}>
                      <span>Sous-total</span>
                      <span>{total.toLocaleString('fr-FR')} €</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)' }}>
                      <span>Livraison</span>
                      <span style={{ color: total > 150 ? '#2d6a1a' : 'var(--muted)' }}>
                        {total > 150 ? 'Gratuite' : `${shippingCost.toFixed(2).replace('.', ',')} €`}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      padding: '1rem 1.5rem',
                      borderTop: '1px solid rgba(26,16,16,0.08)',
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Total TTC</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--ink)' }}>
                      {grandTotal.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 22,
        fontWeight: 400,
        color: 'var(--ink)',
        marginBottom: '1.25rem',
        lineHeight: 1.1,
      }}
    >
      {children}
    </h2>
  );
}
