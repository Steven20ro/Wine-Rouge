'use client';

import { useState } from 'react';
import { subscriptionTiers } from '@/data/wines';
import { PlanCard } from '@/components/PlanCard';
import Link from 'next/link';

// ─── Steps data ──────────────────────────────────────────────────────────────
const HOW_STEPS = [
  {
    num: '01',
    title: 'Abonnement',
    desc: 'Choisissez une formule dès 10€/mois et activez votre accès aux tirages.',
  },
  {
    num: '02',
    title: 'Sélection',
    desc: 'Parcourez les lots disponibles et choisissez les tirages auxquels participer.',
  },
  {
    num: '03',
    title: 'Confirmation',
    desc: 'Validez votre participation en un clic depuis votre espace membre.',
  },
  {
    num: '04',
    title: 'Résultats',
    desc: 'Les tirages ont lieu à la date prévue. Résultats communiqués sous 48h.',
  },
];

// ─── FAQ data ─────────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'Comment fonctionnent les tirages au sort ?',
    a: 'À chaque tirage, les participants éligibles sont enregistrés dans notre système. À la date indiquée, un algorithme certifié sélectionne aléatoirement un gagnant parmi tous les inscrits. Le résultat est irrévocable et communiqué par email sous 48h.',
  },
  {
    q: 'Puis-je annuler mon abonnement à tout moment ?',
    a: "Oui, sans condition ni frais. Vous pouvez résilier depuis votre espace personnel à tout moment. L'abonnement reste actif jusqu'à la fin de la période en cours, sans reconduction automatique si vous désactivez le renouvellement.",
  },
  {
    q: 'Combien de fois puis-je participer à un tirage ?',
    a: 'Chaque tirage autorise une participation par compte abonné, quelle que soit votre formule. En revanche, vous pouvez participer simultanément à tous les tirages ouverts sans restriction.',
  },
  {
    q: 'Que se passe-t-il si je gagne ?',
    a: 'Vous recevez une notification par email et SMS. Vous avez 72h pour confirmer votre adresse de livraison. La bouteille est ensuite expédiée en fret sécurisé et assuré, dans un emballage isotherme dédié aux grands vins.',
  },
  {
    q: 'Les vins sont-ils authentifiés ?',
    a: "Absolument. Chaque bouteille mise en jeu est sourcée directement auprès des domaines ou de négociants partenaires certifiés. Les lots sont accompagnés d'un certificat d'authenticité et, pour les vins les plus rares, d'une analyse capsule par spectrométrie.",
  },
];

// ─── FAQ Accordion (client component inlined) ─────────────────────────────────
function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            style={{
              borderBottom: '1px solid var(--glass-border)',
            }}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem 0',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  fontWeight: 400,
                  color: 'var(--cream)',
                  lineHeight: 1.3,
                  flex: 1,
                }}
              >
                {item.q}
              </span>
              <svg
                width={18}
                height={18}
                viewBox="0 0 16 16"
                fill="none"
                stroke="var(--muted-dark)"
                strokeWidth={1.5}
                strokeLinecap="round"
                style={{
                  flexShrink: 0,
                  transition: 'transform 250ms ease',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                <line x1="8" y1="2" x2="8" y2="14" />
                <line x1="2" y1="8" x2="14" y2="8" />
              </svg>
            </button>

            {/* Answer — simple max-height transition */}
            <div
              style={{
                maxHeight: isOpen ? '400px' : '0px',
                overflow: 'hidden',
                transition: 'max-height 300ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  color: 'var(--muted-dark)',
                  lineHeight: 1.85,
                  paddingBottom: '1.5rem',
                  paddingRight: '2rem',
                }}
              >
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AbonnementPage() {
  return (
    <main>
      {/* ────────────────── HERO ────────────────── */}
      <section
        style={{
          background: 'var(--dark)',
          padding: '6rem 2rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 55% 50% at 50% 60%, rgba(202,138,4,0.10) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(38px, 7vw, 62px)',
            fontWeight: 400,
            color: 'var(--cream)',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
            position: 'relative',
            maxWidth: 700,
          }}
        >
          Accédez aux tirages
          <br />
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>exclusifs</em>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'var(--muted-dark)',
            maxWidth: 500,
            lineHeight: 1.8,
            marginBottom: '3rem',
            position: 'relative',
          }}
        >
          Un abonnement mensuel pour participer à des tirages au sort et remporter des
          bouteilles d'exception. Simple, transparent, sans engagement.
        </p>

        {/* Mini stats */}
        <div
          style={{
            display: 'flex',
            gap: '3rem',
            position: 'relative',
          }}
        >
          {[
            { val: '3', label: 'Tirages / mois' },
            { val: '1 800€', label: 'Prix moyen' },
            { val: '48h', label: 'Résultats' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 32,
                  fontWeight: 400,
                  color: 'var(--cream)',
                  lineHeight: 1,
                }}
              >
                {stat.val}
              </div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--muted-dark)',
                  fontFamily: 'var(--font-body)',
                  marginTop: 6,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ────────────────── GRILLE PLANS ────────────────── */}
      <section
        style={{
          background: 'var(--dark-2)',
          padding: '5rem 6rem',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 14,
            fontWeight: 400,
            color: 'var(--gold)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            marginBottom: '3rem',
            textAlign: 'center',
          }}
        >
          Choisissez votre formule
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            alignItems: 'center',
          }}
        >
          {subscriptionTiers.map((tier) => (
            <PlanCard
              key={tier.id}
              tier={tier}
              highlighted={tier.name.toLowerCase() === 'premium'}
            />
          ))}
        </div>
      </section>

      {/* ────────────────── COMMENT ÇA MARCHE ────────────────── */}
      <section
        style={{
          background: 'var(--dark-3)',
          padding: '5rem 6rem',
        }}
      >
        <div style={{ marginBottom: '3rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '1rem',
            }}
          >
            Processus
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 38px)',
              fontWeight: 400,
              color: 'var(--cream)',
            }}
          >
            Comment ça marche ?
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
        >
          {HOW_STEPS.map((step) => (
            <div
              key={step.num}
              style={{
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(16px) saturate(1.4)',
                WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
                borderRadius: 4,
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 48,
                  fontWeight: 400,
                  color: 'rgba(202,138,4,0.25)',
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 20,
                  fontWeight: 400,
                  color: 'var(--cream)',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  color: 'var(--muted-dark)',
                  lineHeight: 1.75,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ────────────────── FAQ ────────────────── */}
      <section
        style={{
          background: 'var(--dark)',
          padding: '5rem 6rem',
        }}
      >
        <div style={{ marginBottom: '3rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '1rem',
            }}
          >
            FAQ
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 38px)',
              fontWeight: 400,
              color: 'var(--cream)',
            }}
          >
            Questions fréquentes
          </h2>
        </div>

        <div style={{ maxWidth: 760 }}>
          <FAQAccordion />
        </div>
      </section>
    </main>
  );
}
