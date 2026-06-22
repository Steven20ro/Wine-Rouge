import { wines } from '@/data/wines';
import { BottleSVG } from '@/components/BottleSVG';
import { WineCard } from '@/components/WineCard';
import { AddToCart } from '@/components/AddToCart';
import { ProductTabs } from '@/components/ProductTabs';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// ─── Bottle color map ────────────────────────────────────────────────────────
const BOTTLE_COLOR: Record<string, string> = {
  rouge:      '#2A0E0E',
  blanc:      '#7A6A20',
  rosé:       '#7A2040',
  champagne:  '#8A7A20',
  spiritueux: '#3A2808',
};

// ─── Star rating (server-renderable, no state needed) ───────────────────────
function StarRating({ rating }: { rating: number }) {
  const full  = Math.floor(rating);
  const half  = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} width={14} height={14} viewBox="0 0 14 14" fill="var(--gold)" aria-hidden="true">
          <polygon points="7,1 8.8,5.5 13.5,5.5 9.8,8.5 11.2,13 7,10.2 2.8,13 4.2,8.5 0.5,5.5 5.2,5.5" />
        </svg>
      ))}
      {half && (
        <svg key="h" width={14} height={14} viewBox="0 0 14 14" aria-hidden="true">
          <defs>
            <clipPath id="half-star-clip">
              <rect x={0} y={0} width={7} height={14} />
            </clipPath>
          </defs>
          <polygon
            points="7,1 8.8,5.5 13.5,5.5 9.8,8.5 11.2,13 7,10.2 2.8,13 4.2,8.5 0.5,5.5 5.2,5.5"
            fill="rgba(26,16,16,0.12)"
          />
          <polygon
            points="7,1 8.8,5.5 13.5,5.5 9.8,8.5 11.2,13 7,10.2 2.8,13 4.2,8.5 0.5,5.5 5.2,5.5"
            fill="var(--gold)"
            clipPath="url(#half-star-clip)"
          />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} width={14} height={14} viewBox="0 0 14 14" fill="rgba(26,16,16,0.12)" aria-hidden="true">
          <polygon points="7,1 8.8,5.5 13.5,5.5 9.8,8.5 11.2,13 7,10.2 2.8,13 4.2,8.5 0.5,5.5 5.2,5.5" />
        </svg>
      ))}
      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        color: 'var(--muted)',
        marginLeft: 4,
      }}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
interface ProductPageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await Promise.resolve(params);

  const wine = wines.find((w) => w.id === id);
  if (!wine) notFound();

  const bottleColor = BOTTLE_COLOR[wine.color] ?? '#2A0E0E';

  const related = wines
    .filter((w) => w.region === wine.region && w.id !== wine.id)
    .slice(0, 4);

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh' }}>

      {/* ── Hero dark — breadcrumb ── */}
      <div style={{ background: '#0C0A09', padding: '2rem 6rem' }}>
        <nav
          aria-label="Fil d'Ariane"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            letterSpacing: '0.06em',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/" style={{ color: 'rgba(250,250,249,0.5)', textDecoration: 'none' }}>
            Accueil
          </Link>
          <span style={{ color: 'rgba(250,250,249,0.2)' }}>/</span>
          <Link href="/catalogue" style={{ color: 'rgba(250,250,249,0.5)', textDecoration: 'none' }}>
            Catalogue
          </Link>
          <span style={{ color: 'rgba(250,250,249,0.2)' }}>/</span>
          <Link
            href={`/catalogue?region=${encodeURIComponent(wine.region)}`}
            style={{ color: 'rgba(250,250,249,0.5)', textDecoration: 'none' }}
          >
            {wine.region}
          </Link>
          <span style={{ color: 'rgba(250,250,249,0.2)' }}>/</span>
          <span style={{ color: 'var(--cream)' }}>{wine.name}</span>
        </nav>
      </div>

      {/* ── Contenu principal : 2 colonnes ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: '4rem',
        padding: '4rem 6rem',
        alignItems: 'start',
      }}>

        {/* ════ Colonne gauche ════ */}
        <div>
          {/* Grande bouteille */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            padding: '3rem 2rem 2rem',
            background: 'rgba(246,242,236,0.6)',
            border: '1px solid var(--border)',
            borderRadius: 2,
            marginBottom: 28,
          }}>
            <BottleSVG color={bottleColor} height={420} vintage={wine.vintage} />
          </div>

          {/* Notes de dégustation circulaires */}
          {wine.notes.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: 14,
              }}>
                Notes de dégustation
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {wine.notes.map(({ label, score }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <div style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      border: '2px solid var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(202,138,4,0.07)',
                      flexShrink: 0,
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 18,
                        fontWeight: 500,
                        color: 'var(--rouge)',
                        lineHeight: 1,
                      }}>
                        {score}
                      </span>
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 9,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--muted)',
                      textAlign: 'center',
                      maxWidth: 60,
                    }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Petits badges pill */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { label: 'Millésime', value: String(wine.vintage) },
              { label: 'Volume',    value: `${wine.volume} ml`  },
              { label: 'Alcool',    value: `${wine.alcohol} %`  },
              { label: 'Garde',     value: wine.garde            },
            ].map(({ label, value }) => (
              <div key={label} style={{
                padding: '6px 14px',
                border: '1px solid var(--border)',
                borderRadius: 20,
                background: 'var(--cream)',
              }}>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 9,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  display: 'block',
                  marginBottom: 1,
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--ink)',
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ════ Colonne droite ════ */}
        <div>
          {/* Badges Bio + Coup de cœur */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {wine.bio && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 2,
                background: 'rgba(34,100,18,0.1)',
                border: '1px solid rgba(34,100,18,0.25)',
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#2d6e14',
              }}>
                <svg width={10} height={10} viewBox="0 0 10 10" fill="none" stroke="#2d6e14" strokeWidth={1.4} aria-hidden="true">
                  <path d="M5 1C2 1 1 4 1 5.5c1.5 0 3-1 4-2.5C6 4.5 7.5 5.5 9 5.5 9 4 8 1 5 1z" />
                  <line x1={5} y1={5} x2={5} y2={9} />
                </svg>
                Bio
              </span>
            )}
            {wine.coup_de_coeur && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 2,
                background: 'rgba(139,26,26,0.1)',
                border: '1px solid rgba(139,26,26,0.25)',
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--rouge)',
              }}>
                <svg width={10} height={10} viewBox="0 0 10 10" fill="var(--rouge)" aria-hidden="true">
                  <polygon points="5,0 6.2,3.5 10,3.5 7,5.6 8.2,9 5,6.9 1.8,9 3,5.6 0,3.5 3.8,3.5" />
                </svg>
                Coup de cœur
              </span>
            )}
          </div>

          {/* Nom du vin */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 44,
            fontWeight: 400,
            color: 'var(--ink)',
            lineHeight: 1.05,
            marginBottom: 8,
          }}>
            {wine.name}
          </h1>

          {/* Millésime + appellation */}
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 16,
            color: 'var(--gold)',
            marginBottom: 12,
          }}>
            {wine.vintage} — {wine.appellation}
          </p>

          {/* Étoiles */}
          <div style={{ marginBottom: 24 }}>
            <StarRating rating={wine.rating} />
          </div>

          {/* Séparateur */}
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 24 }} />

          {/* Prix */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 36,
                fontWeight: 400,
                color: 'var(--rouge)',
                letterSpacing: '-0.5px',
              }}>
                {wine.price.toLocaleString('fr-FR')} €
              </span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                color: 'var(--muted)',
              }}>
                bouteille {wine.volume} ml
              </span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              color: 'var(--muted)',
            }}>
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: wine.stock > 0 ? '#3d8c22' : '#cc4400',
                flexShrink: 0,
              }} />
              {wine.stock > 0
                ? `En stock · ${wine.stock} bouteille${wine.stock > 1 ? 's' : ''} disponible${wine.stock > 1 ? 's' : ''}`
                : 'Rupture de stock'}
            </div>
          </div>

          {/* AddToCart — client component */}
          <AddToCart wine={wine} />

          {/* Tabs — client component */}
          <ProductTabs wine={wine} />
        </div>
      </div>

      {/* ── Section "Vous aimerez aussi" ── */}
      {related.length > 0 && (
        <section style={{ background: '#0C0A09', padding: '4rem 6rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 38,
              fontWeight: 400,
              color: 'var(--cream)',
              lineHeight: 1,
            }}>
              Vous aimerez aussi
            </h2>
            <Link
              href={`/catalogue?region=${encodeURIComponent(wine.region)}`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                textDecoration: 'none',
                opacity: 0.85,
              }}
            >
              Voir tout {wine.region} →
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(related.length, 4)}, 1fr)`,
            gap: 1,
            background: 'var(--glass-border)',
          }}>
            {related.map((w) => (
              <WineCard key={w.id} wine={w} dark={true} />
            ))}
          </div>
        </section>
      )}

      {/* Responsive breakpoints */}
      <style>{`
        @media (max-width: 1024px) {
          .produit-main-grid {
            grid-template-columns: 1fr !important;
            padding: 2.5rem 2rem !important;
            gap: 2rem !important;
          }
          .produit-hero { padding: 1.5rem 2rem !important; }
          .produit-related { padding: 3rem 2rem !important; }
        }
        @media (max-width: 600px) {
          .produit-main-grid { padding: 1.5rem 1rem !important; }
          .produit-h1 { font-size: 32px !important; }
        }
      `}</style>
    </div>
  );
}
