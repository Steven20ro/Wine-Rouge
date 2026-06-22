import { raffles, wines } from '@/data/wines';
import { CountdownTimer } from '@/components/CountdownTimer';
import { BottleSVG } from '@/components/BottleSVG';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return raffles.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const raffle = raffles.find((r) => r.id === id);
  if (!raffle) return {};
  return {
    title: `${raffle.name} | Wine Rouge`,
    description: raffle.description,
  };
}

const PLAN_OPTIONS = [
  { value: 'standard', label: 'Standard', price: '10€/mois' },
  { value: 'premium', label: 'Premium', price: '20€/mois' },
  { value: 'vip', label: 'VIP', price: '30€/mois' },
];

export default async function RaffleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const raffle = raffles.find((r) => r.id === id);
  if (!raffle) notFound();

  const wine = wines.find((w) => w.id === raffle.prizeWineId);
  const isOpen = raffle.status === 'open';

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'var(--dark)',
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
      }}
    >
      {/* ─────────────────── LEFT COLUMN ─────────────────── */}
      <div
        style={{
          padding: '5rem 4rem',
          background: 'linear-gradient(160deg, var(--dark) 0%, #1a0808 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          borderRight: '1px solid var(--glass-border)',
        }}
      >
        {/* Badge */}
        <span
          style={{
            display: 'inline-block',
            alignSelf: 'flex-start',
            padding: '5px 14px',
            borderRadius: 20,
            border: '1px solid rgba(139,26,26,0.45)',
            background: 'rgba(139,26,26,0.12)',
            color: 'var(--rouge)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-body)',
          }}
        >
          Lot à Remporter
        </span>

        {/* Bottle illustration */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '1rem 0',
          }}
        >
          <BottleSVG
            height={380}
            glow
            color="var(--gold)"
            vintage={wine?.vintage}
          />
        </div>

        {/* Wine name */}
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(30px, 3.5vw, 48px)',
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1.15,
              marginBottom: '0.5rem',
            }}
          >
            {wine?.name ?? raffle.name}
          </h1>
          {wine?.vintage && (
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 22,
                color: 'var(--gold)',
              }}
            >
              Millésime {wine.vintage}
            </p>
          )}
        </div>

        {/* Valeur estimée card */}
        <div
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--gold-border)',
            backdropFilter: 'blur(16px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
            borderRadius: 4,
            padding: '1.5rem 2rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--muted-dark)',
              marginBottom: 8,
            }}
          >
            Valeur Estimée
          </p>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 52,
              fontWeight: 400,
              color: 'var(--gold)',
              lineHeight: 1,
            }}
          >
            {raffle.prizeValue.toLocaleString('fr-FR')} €
          </p>
        </div>

        {/* Wine description */}
        {wine?.tasting && (
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 17,
              color: 'rgba(250,250,249,0.8)',
              lineHeight: 1.8,
            }}
          >
            {wine.tasting}
          </p>
        )}

        {/* Back link */}
        <Link
          href="/tirages"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'var(--muted-dark)',
            textDecoration: 'none',
            letterSpacing: '0.1em',
            marginTop: 'auto',
          }}
        >
          ← Tous les tirages
        </Link>
      </div>

      {/* ─────────────────── RIGHT COLUMN ─────────────────── */}
      <div
        style={{
          padding: '4rem 3rem',
          background: 'var(--dark-2)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {/* Countdown card */}
        <div
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(16px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
            borderRadius: 4,
            padding: '1.75rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--muted-dark)',
              marginBottom: 16,
            }}
          >
            Tirage dans
          </p>
          <CountdownTimer drawDate={raffle.drawDate} />
        </div>

        {/* Participants card */}
        <div
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(16px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
            borderRadius: 4,
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--muted-dark)',
            }}
          >
            Participants
          </p>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 42,
              fontWeight: 400,
              color: 'var(--rouge)',
              lineHeight: 1,
            }}
          >
            {raffle.participants.toLocaleString('fr-FR')}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              color: 'var(--muted-dark)',
            }}
          >
            Participants inscrits
          </p>
        </div>

        {/* Plan selection card */}
        <div
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(16px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
            borderRadius: 4,
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              fontWeight: 400,
              color: 'var(--cream)',
            }}
          >
            Choisir votre formule
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PLAN_OPTIONS.map((plan, i) => (
              <label
                key={plan.value}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 3,
                  border: '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  background: i === 1 ? 'var(--gold-light)' : 'transparent',
                }}
              >
                {/* Custom radio */}
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    border: `1.5px solid ${i === 1 ? 'var(--rouge)' : 'rgba(250,250,249,0.25)'}`,
                    background: i === 1 ? 'var(--rouge)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {i === 1 && (
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: 4,
                        background: '#fff',
                        display: 'block',
                      }}
                    />
                  )}
                </span>
                <input
                  type="radio"
                  name="plan"
                  value={plan.value}
                  defaultChecked={i === 1}
                  style={{ display: 'none' }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--cream)',
                    fontWeight: i === 1 ? 600 : 400,
                    flex: 1,
                  }}
                >
                  {plan.label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 16,
                    color: i === 1 ? 'var(--gold)' : 'var(--muted-dark)',
                  }}
                >
                  {plan.price}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* CTA button */}
        <Link
          href={isOpen ? '/auth/signin' : '/tirages'}
          style={{ textDecoration: 'none' }}
        >
          <button
            disabled={!isOpen}
            className="raffle-cta-btn"
            style={{
              width: '100%',
              height: 56,
              borderRadius: 2,
              border: 'none',
              background: isOpen
                ? 'linear-gradient(135deg, var(--rouge), var(--rouge-h))'
                : 'rgba(250,250,249,0.08)',
              color: isOpen ? '#fff' : 'var(--muted-dark)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
              cursor: isOpen ? 'pointer' : 'not-allowed',
              transition: 'transform 200ms ease, box-shadow 200ms ease',
            }}
          >
            Participer Maintenant
          </button>
        </Link>

        {/* Note */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: 12,
            color: 'var(--muted-dark)',
            textAlign: 'center',
          }}
        >
          Participation illimitée avec le même abonnement
        </p>
      </div>
    </main>
  );
}
