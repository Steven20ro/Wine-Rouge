import Link from 'next/link';
import { wines, regions, raffles, subscriptionTiers } from '@/data/wines';
import { WineCard } from '@/components/WineCard';
import { RaffleCard } from '@/components/RaffleCard';
import { BottleSVG } from '@/components/BottleSVG';

/* ─── helpers ─────────────────────────────────────────────── */

function StarIcon({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
      <polygon points="5,0 6.2,3.5 10,3.5 7,5.6 8.2,9 5,6.9 1.8,9 3,5.6 0,3.5 3.8,3.5" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '1.25rem',
    }}>
      <span style={{
        display: 'block',
        width: 32,
        height: 1,
        background: 'var(--gold)',
        flexShrink: 0,
      }} />
      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.18em',
        textTransform: 'uppercase' as const,
        color: 'var(--gold)',
      }}>
        {children}
      </span>
    </div>
  );
}

/* ─── featured wines ─────────────────────────────────────── */
const coups = wines.filter(w => w.coup_de_coeur);
const featuredWines = coups.length >= 4 ? coups.slice(0, 4) : wines.slice(0, 4);

/* ─── page ─────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <main>

      {/* ════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ════════════════════════════════════════════════════════ */}
      <section style={{
        minHeight: '100vh',
        background: '#0C0A09',
        display: 'grid',
        gridTemplateColumns: '1fr 1.1fr',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Left column */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 4rem 0 6rem',
          gap: '2rem',
          zIndex: 1,
        }}>
          {/* Badge pill gold */}
          <div>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '6px 14px',
              borderRadius: 999,
              border: '1px solid var(--gold-border)',
              background: 'rgba(202,138,4,0.08)',
              color: 'var(--gold)',
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase' as const,
            }}>
              <StarIcon size={9} />
              Sélection 2026
            </span>
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 72,
            fontWeight: 400,
            lineHeight: 1.05,
            color: 'var(--cream)',
            margin: 0,
          }}>
            L&apos;art du vin
            <br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>à votre table</em>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'var(--muted-dark)',
            maxWidth: 400,
            lineHeight: 1.75,
            margin: 0,
          }}>
            Une cave d&apos;exception, sélectionnée parmi les plus grands domaines mondiaux.
            Chaque bouteille raconte une histoire, chaque millésime trace un territoire.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' as const }}>
            <Link href="/catalogue" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '14px 28px',
              background: 'var(--gold)',
              color: '#0C0A09',
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase' as const,
              borderRadius: 2,
              textDecoration: 'none',
            }}>
              Explorer la cave →
            </Link>
            <Link href="/domaines" style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 28px',
              background: 'var(--glass)',
              border: '1px solid var(--glass-border)',
              color: 'var(--cream)',
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase' as const,
              borderRadius: 2,
              textDecoration: 'none',
            }}>
              Nos domaines
            </Link>
          </div>

          {/* Stats bar glass */}
          <div style={{
            display: 'flex',
            gap: 0,
            background: 'var(--glass)',
            border: '1px solid var(--glass-border)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            {([
              { value: '1 200+', label: 'Références' },
              { value: '280',    label: 'Domaines' },
              { value: '48h',    label: 'Livraison' },
              { value: '15 ans', label: 'Expertise' },
            ] as const).map((stat, i) => (
              <div key={i} style={{
                flex: 1,
                padding: '1rem 0.75rem',
                borderRight: i < 3 ? '1px solid var(--glass-border)' : 'none',
                textAlign: 'center' as const,
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 400,
                  color: 'var(--gold)',
                  lineHeight: 1,
                  marginBottom: 4,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase' as const,
                  color: 'var(--muted-dark)',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '0.5rem',
            alignSelf: 'flex-start',
          }}>
            <div style={{
              width: 1,
              height: 60,
              background: 'linear-gradient(to bottom, var(--gold), transparent)',
            }} />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase' as const,
              color: 'rgba(202,138,4,0.5)',
            }}>
              Défiler
            </span>
          </div>
        </div>

        {/* Right column */}
        <div style={{
          background: '#110D0D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative' as const,
          overflow: 'hidden',
        }}>
          {/* Radial glow rouge */}
          <div style={{
            position: 'absolute' as const,
            inset: 0,
            background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,26,26,0.18) 0%, transparent 70%)',
            pointerEvents: 'none' as const,
          }} />

          {/* Decorative concentric rings */}
          <svg
            width={500} height={500}
            viewBox="0 0 500 500"
            style={{ position: 'absolute' as const, inset: 0, margin: 'auto', opacity: 0.5 }}
            aria-hidden="true"
          >
            <circle cx={250} cy={250} r={220} fill="none" stroke="rgba(250,250,249,0.06)" strokeWidth={1} />
            <circle cx={250} cy={250} r={170} fill="none" stroke="rgba(250,250,249,0.04)" strokeWidth={1} />
            <circle cx={250} cy={250} r={120} fill="none" stroke="rgba(250,250,249,0.02)" strokeWidth={1} />
          </svg>

          <div style={{ position: 'relative' as const, zIndex: 1 }}>
            <BottleSVG height={340} glow={true} color="#CA8A04" />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 2 — STORYTELLING "Notre Histoire"
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: '#110D0D',
        padding: '6rem',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          maxWidth: 1200,
          margin: '0 auto',
        }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, justifyContent: 'center' }}>
            <SectionLabel>Notre histoire</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 52,
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1.08,
              marginBottom: '1.5rem',
              marginTop: 0,
            }}>
              Du vigneron
              <br />
              à votre cave
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 15,
              color: 'var(--muted-dark)',
              maxWidth: 420,
              lineHeight: 1.8,
              marginBottom: '2rem',
              marginTop: 0,
            }}>
              Depuis quinze ans, nous parcourons les terroirs les plus exigeants d&apos;Europe
              pour nouer des relations directes avec des vignerons partageant notre exigence.
              Chaque référence de notre cave est le fruit d&apos;une rencontre, d&apos;une conviction.
            </p>
            <Link href="/domaines" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase' as const,
              color: 'var(--gold)',
              textDecoration: 'none',
            }}>
              Découvrir notre histoire →
            </Link>
          </div>

          {/* Right — feature cards */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '1rem', justifyContent: 'center' }}>
            {([
              {
                icon: (
                  <svg width={18} height={18} viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <polygon
                      points="9,1 11,6.5 17,6.5 12.5,10 14.5,16 9,12.5 3.5,16 5.5,10 1,6.5 7,6.5"
                      fill="var(--gold)" opacity={0.85}
                    />
                  </svg>
                ),
                title: 'Sélection rigoureuse',
                desc: "Chaque vin est dégusté et validé par notre équipe de sommeliers avant d'intégrer la cave.",
              },
              {
                icon: (
                  <svg width={18} height={18} viewBox="0 0 18 18" fill="none" stroke="var(--gold)" strokeWidth={1.2} aria-hidden="true">
                    <circle cx={9} cy={9} r={4} />
                    <circle cx={9} cy={9} r={7.5} strokeDasharray="2 2" />
                    <line x1={1.5} y1={9} x2={5} y2={9} />
                    <line x1={13} y1={9} x2={16.5} y2={9} />
                    <line x1={9} y1={1.5} x2={9} y2={5} />
                    <line x1={9} y1={13} x2={9} y2={16.5} />
                  </svg>
                ),
                title: 'Relations directes',
                desc: "Partenariats exclusifs avec 280 domaines — sans intermédiaire, pour un prix juste et une traçabilité totale.",
              },
              {
                icon: (
                  <svg width={20} height={14} viewBox="0 0 20 14" fill="none" stroke="var(--gold)" strokeWidth={1.2} strokeLinecap="round" aria-hidden="true">
                    <rect x={1} y={1} width={18} height={10} rx={1.5} />
                    <line x1={14} y1={11} x2={14} y2={13} />
                    <line x1={6} y1={11} x2={6} y2={13} />
                    <circle cx={4} cy={13} r={1} fill="var(--gold)" stroke="none" />
                    <circle cx={16} cy={13} r={1} fill="var(--gold)" stroke="none" />
                    <line x1={5} y1={5} x2={13} y2={5} />
                  </svg>
                ),
                title: 'Livraison 48h',
                desc: "Emballage isotherme haute protection. Votre commande livrée partout en France en 48 heures ouvrées.",
              },
            ] as const).map((card, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1.5rem',
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                borderRadius: 2,
              }}>
                <div style={{ flexShrink: 0, marginTop: 2 }}>{card.icon}</div>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 18,
                    fontWeight: 400,
                    color: 'var(--cream)',
                    marginBottom: '0.35rem',
                  }}>
                    {card.title}
                  </div>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13,
                    color: 'var(--muted-dark)',
                    lineHeight: 1.7,
                    margin: 0,
                  }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 3 — FEATURED WINES (fond clair)
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: 'var(--bg)',
        padding: '5rem 6rem',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          marginBottom: '3rem',
          maxWidth: 1200,
          margin: '0 auto 3rem',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 42,
            fontWeight: 400,
            color: 'var(--rouge)',
            margin: 0,
          }}>
            Coups de cœur
          </h2>
          <Link href="/catalogue" style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase' as const,
            color: 'var(--gold)',
            textDecoration: 'none',
          }}>
            Tout le catalogue →
          </Link>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.25rem',
          maxWidth: 1200,
          margin: '0 auto',
        }}>
          {featuredWines.map(wine => (
            <WineCard key={wine.id} wine={wine} dark={false} />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 4 — RÉGIONS
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: '#0F0A0A',
        padding: '5rem 6rem',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionLabel>Nos terroirs</SectionLabel>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 48,
            fontWeight: 400,
            color: 'var(--cream)',
            marginBottom: '3rem',
            marginTop: 0,
          }}>
            Explorer par région
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1rem',
          }}>
            {regions.map((region) => (
              <Link key={region.slug} href={`/catalogue?region=${region.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'var(--glass)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 2,
                  padding: '1.75rem 1.5rem',
                  cursor: 'pointer',
                  position: 'relative' as const,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 64,
                    fontWeight: 400,
                    color: 'rgba(202,138,4,0.15)',
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                    letterSpacing: '-2px',
                  }}>
                    {region.num}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--cream)',
                    marginBottom: '0.5rem',
                    lineHeight: 1.2,
                  }}>
                    {region.name}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase' as const,
                    color: 'var(--muted-dark)',
                  }}>
                    {region.count} vins
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 5 — ÉDITORIAL
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: '#110D0D',
        padding: '5rem 6rem',
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '1.5rem',
        }}>
          {/* Card principale bordeaux */}
          <div style={{
            background: '#3d0f0f',
            borderRadius: 2,
            padding: '3rem',
            display: 'flex',
            flexDirection: 'column' as const,
            justifyContent: 'flex-end',
            minHeight: 380,
            position: 'relative' as const,
            overflow: 'hidden',
          }}>
            {/* Anneaux déco */}
            <svg
              width={320} height={320}
              viewBox="0 0 320 320"
              style={{ position: 'absolute' as const, top: -80, right: -80, opacity: 0.15, pointerEvents: 'none' as const }}
              aria-hidden="true"
            >
              <circle cx={160} cy={160} r={140} fill="none" stroke="var(--cream)" strokeWidth={1} />
              <circle cx={160} cy={160} r={105} fill="none" stroke="var(--cream)" strokeWidth={1} />
              <circle cx={160} cy={160} r={70}  fill="none" stroke="var(--cream)" strokeWidth={1} />
            </svg>

            {/* Badge */}
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '5px 12px',
              borderRadius: 999,
              background: 'rgba(202,138,4,0.18)',
              border: '1px solid var(--gold-border)',
              color: 'var(--gold)',
              fontFamily: 'var(--font-body)',
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase' as const,
              marginBottom: '1.5rem',
              alignSelf: 'flex-start',
              position: 'relative' as const,
              zIndex: 1,
            }}>
              Dossier du mois
            </span>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 36,
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1.15,
              marginBottom: '1.5rem',
              marginTop: 0,
              position: 'relative' as const,
              zIndex: 1,
            }}>
              Les grands Bordeaux : l&apos;héritage
              <br />
              <em style={{ color: 'var(--gold)' }}>d&apos;un terroir légendaire</em>
            </h3>

            <Link href="/blog" style={{ textDecoration: 'none', position: 'relative' as const, zIndex: 1 }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '12px 22px',
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                color: 'var(--cream)',
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase' as const,
                borderRadius: 2,
              }}>
                Lire le dossier →
              </span>
            </Link>
          </div>

          {/* 2 cards secondaires empilées */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '1.5rem' }}>
            {([
              {
                label: 'Idée cadeau',
                title: 'Coffrets cadeaux',
                desc: "Des sélections prêtes à offrir, des grands classiques aux découvertes audacieuses.",
                href: '/catalogue',
              },
              {
                label: 'Tendance',
                title: 'Vins naturels',
                desc: "L'émergence d'une viticulture vivante : biodynamie, nature et sans soufre ajouté.",
                href: '/catalogue',
              },
            ] as const).map((card, i) => (
              <Link key={i} href={card.href} style={{ textDecoration: 'none', flex: 1 }}>
                <div style={{
                  background: 'var(--glass)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 2,
                  padding: '2rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column' as const,
                  justifyContent: 'space-between',
                  minHeight: 160,
                }}>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase' as const,
                      color: 'var(--gold)',
                      marginBottom: '0.75rem',
                    }}>
                      {card.label}
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 26,
                      fontWeight: 400,
                      color: 'var(--cream)',
                      marginBottom: '0.5rem',
                      marginTop: 0,
                    }}>
                      {card.title}
                    </h3>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 13,
                      color: 'var(--muted-dark)',
                      lineHeight: 1.65,
                      margin: 0,
                    }}>
                      {card.desc}
                    </p>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase' as const,
                    color: 'var(--gold)',
                    marginTop: '1rem',
                    display: 'inline-block',
                  }}>
                    Découvrir →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 6 — EXCLUSIVE MEMBERSHIP CTA
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: '#0C0A09',
        padding: '7rem 6rem',
        textAlign: 'center' as const,
        position: 'relative' as const,
        overflow: 'hidden',
      }}>
        {/* Glow gold ambient */}
        <div style={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 800,
          height: 400,
          background: 'radial-gradient(ellipse at center, rgba(202,138,4,0.08) 0%, transparent 70%)',
          pointerEvents: 'none' as const,
        }} />

        <div style={{ position: 'relative' as const, zIndex: 1, maxWidth: 900, margin: '0 auto' }}>
          {/* Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '6px 16px',
              borderRadius: 999,
              border: '1px solid var(--gold-border)',
              background: 'rgba(202,138,4,0.08)',
              color: 'var(--gold)',
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase' as const,
            }}>
              <StarIcon size={9} />
              Accès exclusif
            </span>
          </div>

          {/* H2 */}
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 62,
            fontWeight: 400,
            color: 'var(--gold)',
            fontStyle: 'italic',
            lineHeight: 1.08,
            marginBottom: '1rem',
            marginTop: 0,
          }}>
            Tentez de remporter
            <br />
            des vins d&apos;exception
          </h2>

          {/* Sous-titre */}
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            color: 'rgba(250,250,249,0.6)',
            marginBottom: '3.5rem',
            marginTop: 0,
          }}>
            à partir de 10€/mois
          </p>

          {/* Prize cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
            marginBottom: '3rem',
          }}>
            {([
              { name: 'Château Margaux 2015',        value: '1 800 €', hint: 'Premier Grand Cru Classé · Margaux' },
              { name: 'Romanée-Conti 2018',           value: '2 500 €', hint: 'DRC · Grand Cru · Bourgogne' },
              { name: "Krug Clos d'Ambonnay 2008",    value: '800 €',   hint: 'Blanc de noirs · Champagne' },
            ] as const).map((prize, i) => (
              <div key={i} style={{
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                borderRadius: 2,
                padding: '2rem 1.5rem',
                textAlign: 'center' as const,
              }}>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase' as const,
                  color: 'var(--muted-dark)',
                  marginBottom: '0.75rem',
                }}>
                  {prize.hint}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 20,
                  fontWeight: 400,
                  color: 'var(--cream)',
                  lineHeight: 1.2,
                  marginBottom: '0.75rem',
                }}>
                  {prize.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 28,
                  fontWeight: 400,
                  color: 'var(--gold)',
                }}>
                  {prize.value}
                </div>
              </div>
            ))}
          </div>

          {/* Dual CTAs */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap' as const,
          }}>
            <Link href="/tirages" style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 32px',
              background: 'var(--gold)',
              color: '#0C0A09',
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase' as const,
              borderRadius: 2,
              textDecoration: 'none',
            }}>
              Voir les tirages
            </Link>
            <Link href="/abonnement" style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 32px',
              background: 'var(--glass)',
              border: '1px solid var(--glass-border)',
              color: 'var(--cream)',
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase' as const,
              borderRadius: 2,
              textDecoration: 'none',
            }}>
              Nos formules
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 7 — NEWSLETTER
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: '#0A0706',
        padding: '4rem 6rem',
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Left */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 38,
              fontWeight: 400,
              fontStyle: 'italic',
              color: 'var(--gold)',
              lineHeight: 1.15,
              marginBottom: '1rem',
              marginTop: 0,
            }}>
              Sélections &amp; offres
              <br />
              en avant-première
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: 'var(--muted-dark)',
              lineHeight: 1.75,
              maxWidth: 380,
              margin: 0,
            }}>
              Recevez nos conseils de dégustation, les millésimes en exclusivité
              et les annonces de tirages avant tout le monde.
            </p>
          </div>

          {/* Right */}
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            justifyContent: 'center',
            gap: '0.75rem',
          }}>
            <input
              type="email"
              placeholder="Votre adresse e-mail"
              style={{
                width: '100%',
                padding: '14px 18px',
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                borderRadius: 2,
                color: 'var(--cream)',
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px 24px',
                background: 'var(--gold)',
                color: '#0C0A09',
                border: 'none',
                borderRadius: 2,
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase' as const,
                cursor: 'pointer',
              }}
            >
              S&apos;inscrire
            </button>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              color: 'var(--muted-dark)',
              lineHeight: 1.6,
              margin: 0,
            }}>
              Pas de spam. Désinscription à tout moment. Vos données restent confidentielles.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
