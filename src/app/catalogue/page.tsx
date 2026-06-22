import { wines } from '@/data/wines';
import { WineCard } from '@/components/WineCard';
import Link from 'next/link';

// ─── Color map for bottle SVG (matches WineCard) ───────────────────────────
const BOTTLE_COLOR: Record<string, string> = {
  rouge:      '#2A0E0E',
  blanc:      '#7A6A20',
  rosé:       '#7A2040',
  champagne:  '#8A7A20',
  spiritueux: '#3A2808',
};

const COULEURS = ['rouge', 'blanc', 'rosé', 'champagne', 'spiritueux'] as const;
const REGIONS  = ['Bordeaux', 'Bourgogne', 'Champagne', 'Loire', 'Rhône', 'Languedoc'] as const;
const PRIX     = [
  { label: '< 50 €',       min: 0,   max: 50   },
  { label: '50 – 150 €',   min: 50,  max: 150  },
  { label: '150 – 300 €',  min: 150, max: 300  },
  { label: '> 300 €',      min: 300, max: Infinity },
] as const;
const SORTS = [
  { value: 'pertinence',   label: 'Pertinence'       },
  { value: 'prix-asc',     label: 'Prix croissant'   },
  { value: 'prix-desc',    label: 'Prix décroissant' },
  { value: 'note',         label: 'Note'             },
] as const;

// ─── Helpers ────────────────────────────────────────────────────────────────

function buildHref(
  current: Record<string, string | undefined>,
  patch: Record<string, string | undefined>,
): string {
  const next = { ...current, ...patch };
  const qs = Object.entries(next)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v!)}`)
    .join('&');
  return `/catalogue${qs ? `?${qs}` : ''}`;
}

// ─── Sub-components (server, no state needed) ────────────────────────────────

function FilterLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'var(--gold)',
      marginBottom: 12,
    }}>
      {children}
    </p>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

interface CataloguePageProps {
  searchParams: { couleur?: string; region?: string; sort?: string; bio?: string; prix?: string };
}

export default async function CataloguePage({ searchParams }: CataloguePageProps) {
  // Next.js 15: searchParams can be a Promise in some contexts — resolve it
  const params = await Promise.resolve(searchParams);

  const couleur = params.couleur ?? '';
  const region  = params.region  ?? '';
  const sort    = params.sort    ?? 'pertinence';
  const bio     = params.bio     ?? '';
  const prix    = params.prix    ?? '';

  const current = { couleur, region, sort, bio, prix };

  // ── Filtering ──
  let filtered = wines.filter((w) => {
    if (couleur && w.color !== couleur) return false;
    if (region  && w.region !== region) return false;
    if (bio     && !w.bio)              return false;
    if (prix) {
      const range = PRIX.find((p) => p.label === decodeURIComponent(prix));
      if (range && (w.price < range.min || w.price > range.max)) return false;
    }
    return true;
  });

  // ── Sorting ──
  if (sort === 'prix-asc')  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'prix-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'note')      filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const count = filtered.length;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--ink)' }}>

      {/* ── Page header ── */}
      <div style={{
        background: '#0C0A09',
        padding: '3rem 6rem',
      }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 52,
          fontWeight: 400,
          color: 'var(--cream)',
          lineHeight: 1,
          marginBottom: 10,
        }}>
          Notre Cave
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted-dark)',
          letterSpacing: '0.04em',
        }}>
          Une sélection rigoureuse de {wines.length} références — grands crus, domaines confidentiels, millésimes rares.
        </p>
      </div>

      {/* ── Body: sidebar + grid ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>

        {/* ════ SIDEBAR ════ */}
        <aside style={{
          width: 280,
          flexShrink: 0,
          borderRight: '1px solid var(--border)',
          padding: '28px 24px',
          position: 'sticky',
          top: 80,
          maxHeight: 'calc(100vh - 80px)',
          overflowY: 'auto',
          background: 'var(--cream)',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: 24,
            paddingBottom: 14,
            borderBottom: '1px solid var(--border)',
          }}>
            Filtres
          </p>

          {/* ── Couleur ── */}
          <div style={{ marginBottom: 28 }}>
            <FilterLabel>Couleur</FilterLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {/* "Tous" reset */}
              <Link
                href={buildHref(current, { couleur: undefined })}
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  borderRadius: 2,
                  border: !couleur ? '1px solid var(--rouge)' : '1px solid var(--border)',
                  background: !couleur ? 'rgba(139,26,26,0.08)' : 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  color: !couleur ? 'var(--rouge)' : 'var(--muted)',
                  cursor: 'pointer',
                  width: '100%',
                  letterSpacing: '0.06em',
                }}>
                  Toutes
                </div>
              </Link>
              {COULEURS.map((c) => {
                const active = couleur === c;
                return (
                  <Link key={c} href={buildHref(current, { couleur: active ? undefined : c })} style={{ textDecoration: 'none' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 14px',
                      borderRadius: 2,
                      border: active ? '1px solid var(--rouge)' : '1px solid var(--border)',
                      background: active ? 'rgba(139,26,26,0.08)' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 150ms ease',
                    }}>
                      <span style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: BOTTLE_COLOR[c],
                        flexShrink: 0,
                        border: '1px solid rgba(0,0,0,0.1)',
                      }} />
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 11,
                        color: active ? 'var(--rouge)' : 'var(--muted)',
                        textTransform: 'capitalize',
                        letterSpacing: '0.06em',
                        fontWeight: active ? 500 : 400,
                      }}>
                        {c.charAt(0).toUpperCase() + c.slice(1)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Région ── */}
          <div style={{ marginBottom: 28 }}>
            <FilterLabel>Région</FilterLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {REGIONS.map((r) => {
                const active = region === r;
                const count  = wines.filter((w) => w.region === r).length;
                return (
                  <Link key={r} href={buildHref(current, { region: active ? undefined : r })} style={{ textDecoration: 'none' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '5px 4px',
                      cursor: 'pointer',
                    }}>
                      {/* Custom checkbox */}
                      <div style={{
                        width: 14,
                        height: 14,
                        border: `1px solid ${active ? 'var(--rouge)' : 'rgba(26,16,16,0.25)'}`,
                        background: active ? 'var(--rouge)' : 'transparent',
                        borderRadius: 1,
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 150ms ease',
                      }}>
                        {active && (
                          <svg width={8} height={8} viewBox="0 0 8 8" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round">
                            <polyline points="1.5,4 3.5,6 6.5,2" />
                          </svg>
                        )}
                      </div>
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 11,
                        color: active ? 'var(--ink)' : 'var(--muted)',
                        flex: 1,
                        letterSpacing: '0.04em',
                        fontWeight: active ? 500 : 400,
                      }}>
                        {r}
                      </span>
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        color: 'rgba(26,16,16,0.22)',
                      }}>
                        {count}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Prix ── */}
          <div style={{ marginBottom: 28 }}>
            <FilterLabel>Prix</FilterLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {PRIX.map((p) => {
                const encoded = encodeURIComponent(p.label);
                const active  = prix === encoded || prix === p.label;
                return (
                  <Link key={p.label} href={buildHref(current, { prix: active ? undefined : p.label })} style={{ textDecoration: 'none' }}>
                    <div style={{
                      padding: '7px 12px',
                      border: active ? '1px solid var(--rouge)' : '1px solid var(--border)',
                      background: active ? 'rgba(139,26,26,0.07)' : 'transparent',
                      borderRadius: 2,
                      fontFamily: 'var(--font-body)',
                      fontSize: 11,
                      color: active ? 'var(--rouge)' : 'var(--muted)',
                      cursor: 'pointer',
                      letterSpacing: '0.04em',
                      fontWeight: active ? 500 : 400,
                      transition: 'all 150ms ease',
                    }}>
                      {p.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Options ── */}
          <div style={{ marginBottom: 28 }}>
            <FilterLabel>Options</FilterLabel>
            <Link href={buildHref(current, { bio: bio ? undefined : '1' })} style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 4px', cursor: 'pointer' }}>
                <div style={{
                  width: 14,
                  height: 14,
                  border: `1px solid ${bio ? 'var(--rouge)' : 'rgba(26,16,16,0.25)'}`,
                  background: bio ? 'var(--rouge)' : 'transparent',
                  borderRadius: 1,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 150ms ease',
                }}>
                  {bio && (
                    <svg width={8} height={8} viewBox="0 0 8 8" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round">
                      <polyline points="1.5,4 3.5,6 6.5,2" />
                    </svg>
                  )}
                </div>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  color: bio ? 'var(--ink)' : 'var(--muted)',
                  letterSpacing: '0.04em',
                  fontWeight: bio ? 500 : 400,
                }}>
                  Bio uniquement
                </span>
              </div>
            </Link>
          </div>

          {/* ── Réinitialiser ── */}
          <Link href="/catalogue" style={{ textDecoration: 'none' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              border: '1px solid rgba(139,26,26,0.35)',
              borderRadius: 2,
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              color: 'var(--rouge)',
              cursor: 'pointer',
              letterSpacing: '0.08em',
              fontWeight: 500,
              background: 'transparent',
              width: '100%',
              justifyContent: 'center',
            }}>
              <svg width={11} height={11} viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                <path d="M1.5 5.5a4 4 0 1 1 1 2.8" />
                <polyline points="1.5,8.5 1.5,5.5 4.5,5.5" />
              </svg>
              Réinitialiser
            </div>
          </Link>
        </aside>

        {/* ════ PRODUITS ════ */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* ── Header grille : compteur + tri ── */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 32px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--cream)',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              color: 'var(--muted)',
              letterSpacing: '0.06em',
            }}>
              <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>{count}</strong>{' '}
              {count === 1 ? 'résultat' : 'résultats'}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                color: 'var(--muted)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}>
                Trier par
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {SORTS.map(({ value, label }) => {
                  const active = sort === value;
                  return (
                    <Link key={value} href={buildHref(current, { sort: value })} style={{ textDecoration: 'none' }}>
                      <div style={{
                        padding: '6px 12px',
                        border: active ? '1px solid var(--rouge)' : '1px solid var(--border)',
                        background: active ? 'rgba(139,26,26,0.07)' : 'transparent',
                        fontFamily: 'var(--font-body)',
                        fontSize: 10,
                        letterSpacing: '0.06em',
                        color: active ? 'var(--rouge)' : 'var(--muted)',
                        cursor: 'pointer',
                        borderRadius: 2,
                        fontWeight: active ? 500 : 400,
                        whiteSpace: 'nowrap',
                        transition: 'all 150ms ease',
                      }}>
                        {label}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Grille ── */}
          {count === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6rem 2rem',
              gap: 16,
              textAlign: 'center',
            }}>
              <svg width={48} height={48} viewBox="0 0 48 48" fill="none" stroke="rgba(26,16,16,0.2)" strokeWidth={1.2}>
                <circle cx={24} cy={24} r={20} />
                <line x1={16} y1={16} x2={32} y2={32} />
                <line x1={32} y1={16} x2={16} y2={32} />
              </svg>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                color: 'var(--ink)',
                fontWeight: 400,
              }}>
                Aucun résultat
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                color: 'var(--muted)',
                maxWidth: 320,
                lineHeight: 1.6,
              }}>
                Aucun vin ne correspond à vos filtres. Essayez d'ajuster votre sélection.
              </p>
              <Link href="/catalogue" style={{ textDecoration: 'none' }}>
                <div style={{
                  padding: '10px 24px',
                  background: 'var(--rouge)',
                  color: '#fff',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  borderRadius: 2,
                }}>
                  Réinitialiser les filtres
                </div>
              </Link>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 1,
              background: 'var(--border)',
              padding: 1,
            }}>
              {filtered.map((wine) => (
                <div key={wine.id} style={{ background: 'var(--bg)' }}>
                  <WineCard wine={wine} dark={false} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Responsive overrides via <style> ── */}
      <style>{`
        @media (max-width: 900px) {
          .catalogue-body { flex-direction: column; }
          .catalogue-sidebar { width: 100% !important; position: static !important; max-height: none !important; border-right: none !important; border-bottom: 1px solid var(--border); }
          .catalogue-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .catalogue-header { padding: 2rem 2rem !important; }
        }
        @media (max-width: 600px) {
          .catalogue-grid { grid-template-columns: 1fr !important; }
          .catalogue-header { padding: 2rem 1.5rem !important; }
        }
      `}</style>
    </div>
  );
}
