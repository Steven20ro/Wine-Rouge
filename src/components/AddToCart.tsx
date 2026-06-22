'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import type { Wine } from '@/data/wines';

interface AddToCartProps {
  wine: Wine;
}

function CheckIcon() {
  return (
    <svg
      width={14} height={14}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="2,7 5.5,11 12,4" />
    </svg>
  );
}

export function AddToCart({ wine }: AddToCartProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        id: wine.id,
        name: wine.name,
        price: wine.price,
        vintage: wine.vintage,
        domaine: wine.domaine,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Qty + Add button row */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
        {/* Quantity selector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid var(--border)',
            borderRadius: 2,
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            style={{
              width: 40,
              height: 52,
              background: 'transparent',
              border: 'none',
              fontSize: 18,
              fontWeight: 300,
              color: 'var(--muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 150ms ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(26,16,16,0.04)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            }}
            aria-label="Diminuer la quantité"
          >
            −
          </button>
          <span
            style={{
              width: 44,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-body)',
              fontSize: 15,
              fontWeight: 500,
              color: 'var(--ink)',
              borderLeft: '1px solid var(--border)',
              borderRight: '1px solid var(--border)',
            }}
          >
            {qty}
          </span>
          <button
            onClick={() => setQty(Math.min(12, qty + 1))}
            style={{
              width: 40,
              height: 52,
              background: 'transparent',
              border: 'none',
              fontSize: 18,
              fontWeight: 300,
              color: 'var(--muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 150ms ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(26,16,16,0.04)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            }}
            aria-label="Augmenter la quantité"
          >
            +
          </button>
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAdd}
          style={{
            flex: 1,
            height: 52,
            background: added ? 'rgba(34,100,18,0.88)' : 'var(--gold)',
            color: added ? '#fff' : '#0C0A09',
            border: 'none',
            borderRadius: 2,
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            transition: 'background 200ms ease, color 200ms ease',
          }}
          onMouseEnter={(e) => {
            if (!added) {
              (e.currentTarget as HTMLButtonElement).style.background = '#B87A04';
            }
          }}
          onMouseLeave={(e) => {
            if (!added) {
              (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)';
            }
          }}
        >
          {added ? <CheckIcon /> : null}
          {added ? 'Ajouté au panier' : 'Ajouter au panier'}
        </button>
      </div>

      {/* Trust signals */}
      <div
        style={{
          display: 'flex',
          gap: 18,
          paddingTop: 10,
          borderTop: '1px solid var(--border)',
        }}
      >
        {[
          'Paiement sécurisé',
          'Emballage soigné',
          'Livraison 48h',
        ].map((label) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              color: 'var(--muted)',
              letterSpacing: '0.04em',
            }}
          >
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: '50%',
                background: 'var(--gold)',
                opacity: 0.7,
                flexShrink: 0,
              }}
            />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
