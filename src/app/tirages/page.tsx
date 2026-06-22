import { raffles, wines } from '@/data/wines';
import { RaffleCard } from '@/components/RaffleCard';
import Link from 'next/link';

export const metadata = {
  title: 'Tirages au Sort | Wine Rouge',
  description: "Participez à nos tirages au sort exclusifs et tentez de remporter des bouteilles d'exception.",
};

const steps = [
  {
    num: '01',
    title: 'Abonnement',
    desc: "S'inscrire à une formule dès 10€/mois et accéder à l'ensemble de nos tirages premium.",
  },
  {
    num: '02',
    title: 'Sélection',
    desc: "Choisir un tirage parmi nos lots d'exception soigneusement sélectionnés.",
  },
  {
    num: '03',
    title: 'Confirmation',
    desc: 'Valider votre participation en un clic depuis votre espace personnel.',
  },
  {
    num: '04',
    title: 'Attente tirage',
    desc: 'Nous tirons au sort à la date indiquée — résultats annoncés dans les 48h.',
  },
];

export default function TiragesPage() {
  const openRaffles = raffles.filter((r) => r.status === 'open');
  const totalParticipants = raffles.reduce((acc, r) => acc + r.participants, 0);

  return (
    <main>
      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section
        style={{
          minHeight: '50vh',
          background: 'var(--dark)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '6rem 2rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient rouge glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 60% 55% at 50% 60%, rgba(139,26,26,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Badge */}
        <span
          style={{
            display: 'inline-block',
            padding: '6px 18px',
            borderRadius: 20,
            border: '1px solid rgba(139,26,26,0.45)',
            background: 'rgba(139,26,26,0.12)',
            color: 'var(--rouge)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-body)',
            marginBottom: '1.75rem',
            position: 'relative',
          }}
        >
          Nos Loteries Premium
        </span>

        {/* H1 */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 7vw, 64px)',
            fontWeight: 400,
            color: 'var(--cream)',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
            position: 'relative',
          }}
        >
          Tirages au Sort
          <br />
          <em style={{ fontStyle: 'italic', color: 'var(--cream)' }}>en Cours</em>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'var(--muted-dark)',
            maxWidth: 520,
            lineHeight: 1.8,
            marginBottom: '3rem',
            position: 'relative',
          }}
        >
          Accédez à des tirages au sort exclusifs pour remporter des bouteilles d'exception
          introuvables en grande distribution. Réservé aux membres abonnés.
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '3rem',
            position: 'relative',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 42,
                fontWeight: 400,
                color: 'var(--cream)',
                lineHeight: 1,
              }}
            >
              {openRaffles.length}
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
              Tirages actifs
            </div>
          </div>
          <div
            style={{
              width: 1,
              background: 'var(--glass-border)',
              alignSelf: 'stretch',
            }}
          />
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 42,
                fontWeight: 400,
                color: 'var(--cream)',
                lineHeight: 1,
              }}
            >
              {totalParticipants.toLocaleString('fr-FR')}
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
              Participants total
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── GRILLE TIRAGES ─────────────────────────── */}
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
            marginBottom: '2rem',
          }}
        >
          Tirages en cours
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.5rem',
          }}
        >
          {raffles.map((raffle) => (
            <RaffleCard key={raffle.id} raffle={raffle} />
          ))}
        </div>
      </section>

      {/* ─────────────────────────── COMMENT PARTICIPER ─────────────────────────── */}
      <section
        style={{
          background: 'var(--dark-3)',
          padding: '5rem 6rem',
        }}
      >
        {/* Label + H2 */}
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
              fontSize: 'clamp(32px, 4vw, 42px)',
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1.15,
            }}
          >
            Comment participer ?
          </h2>
        </div>

        {/* Steps grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
        >
          {steps.map((step) => (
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

      {/* ─────────────────────────── CTA FINAL ─────────────────────────── */}
      <section
        style={{
          background: 'var(--dark)',
          padding: '6rem 2rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(30px, 4vw, 44px)',
            fontWeight: 400,
            lineHeight: 1.2,
            color: 'var(--cream)',
          }}
        >
          Prêt à tenter{' '}
          <span style={{ color: 'var(--gold)' }}>votre chance ?</span>
        </h2>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            href="/abonnement"
            style={{
              display: 'inline-block',
              padding: '14px 32px',
              borderRadius: 2,
              background: 'var(--gold)',
              color: '#0C0A09',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
              textDecoration: 'none',
            }}
          >
            S'abonner maintenant
          </Link>
          <Link
            href="/abonnement"
            style={{
              display: 'inline-block',
              padding: '14px 32px',
              borderRadius: 2,
              background: 'var(--glass)',
              border: '1px solid var(--glass-border)',
              color: 'var(--cream)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
              textDecoration: 'none',
              backdropFilter: 'blur(12px)',
            }}
          >
            En savoir plus
          </Link>
        </div>
      </section>
    </main>
  );
}
