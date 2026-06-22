'use client';
import { useState } from 'react';
import type { Wine } from '@/data/wines';

const TABS = ['Dégustation', 'Accord mets', 'Domaine', 'Fiche technique'] as const;
type Tab = (typeof TABS)[number];

interface ProductTabsProps {
  wine: Wine;
}

export function ProductTabs({ wine }: ProductTabsProps) {
  const [active, setActive] = useState<Tab>('Dégustation');

  return (
    <div style={{ marginTop: 32 }}>
      {/* Tab nav */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border)',
        gap: 0,
        overflowX: 'auto',
      }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: active === tab ? 'var(--rouge)' : 'var(--muted)',
              background: 'transparent',
              border: 'none',
              borderBottom: active === tab ? '2px solid var(--rouge)' : '2px solid transparent',
              padding: '12px 16px',
              cursor: 'pointer',
              transition: 'color 150ms ease, border-color 150ms ease',
              marginBottom: -1,
              whiteSpace: 'nowrap',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ paddingTop: 24 }}>

        {active === 'Dégustation' && (
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 17,
            lineHeight: 1.8,
            color: 'rgba(26,16,16,0.72)',
          }}>
            {wine.tasting}
          </p>
        )}

        {active === 'Accord mets' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {wine.pairings.map((pairing) => (
              <div key={pairing} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 14px',
                border: '1px solid var(--border)',
                borderRadius: 2,
                background: 'var(--cream)',
              }}>
                <svg width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="var(--gold)" strokeWidth={1.4} strokeLinecap="round">
                  <polyline points="2,7 5.5,11 12,4" />
                </svg>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  color: 'var(--ink)',
                }}>
                  {pairing}
                </span>
              </div>
            ))}
          </div>
        )}

        {active === 'Domaine' && (
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 26,
              fontWeight: 400,
              color: 'var(--ink)',
              marginBottom: 14,
              lineHeight: 1.1,
            }}>
              {wine.domaine}
            </h3>
            <div style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 18,
            }}>
              {[
                { label: 'Région',  value: wine.region  },
                { label: 'Pays',    value: wine.country },
                {
                  label: wine.bio ? 'Certification' : 'Type',
                  value: wine.bio
                    ? 'Agriculture biologique'
                    : 'Viticulture conventionnelle',
                },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  padding: '6px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: 2,
                  background: 'var(--cream)',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 9,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    display: 'block',
                    marginBottom: 2,
                  }}>
                    {label}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    fontWeight: 500,
                    color: 'var(--ink)',
                  }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              lineHeight: 1.78,
              color: 'var(--muted)',
            }}>
              {wine.domaine} est l'un des domaines emblématiques de la région {wine.region},
              réputé pour l'excellence de ses terroirs et la précision de sa vinification.
              Chaque millésime reflète un engagement profond envers la qualité et l'expression
              authentique du cépage {wine.grape.split(',')[0].trim()}.
            </p>
          </div>
        )}

        {active === 'Fiche technique' && (
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontFamily: 'var(--font-body)',
            fontSize: 12,
          }}>
            <tbody>
              {([
                ['Région',      wine.region],
                ['Appellation', wine.appellation],
                ['Cépage(s)',   wine.grape],
                ['Alcool',      `${wine.alcohol} % vol.`],
                ['Garde',       wine.garde],
                ['Volume',      `${wine.volume} ml`],
                ['Millésime',   String(wine.vintage)],
                ['Pays',        wine.country],
              ] as [string, string][]).map(([label, value], i) => (
                <tr
                  key={label}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    background: i % 2 === 0 ? 'var(--cream)' : 'transparent',
                  }}
                >
                  <td style={{
                    padding: '10px 14px',
                    color: 'var(--muted)',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontSize: 10,
                    width: '38%',
                  }}>
                    {label}
                  </td>
                  <td style={{
                    padding: '10px 14px',
                    color: 'var(--ink)',
                  }}>
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
