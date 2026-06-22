'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

const subNav = [
  { label: 'Vins rouges',  href: '/catalogue?couleur=rouge' },
  { label: 'Champagnes',   href: '/catalogue?couleur=champagne' },
  { label: 'Vins blancs',  href: '/catalogue?couleur=blanc' },
  { label: 'Rosés',        href: '/catalogue?couleur=rose' },
  { label: 'Spiritueux',   href: '/catalogue?type=spiritueux' },
  { label: 'Tirages',      href: '/tirages' },
];

// ─── Icon helpers ────────────────────────────────────────────────────────────

function IconSearch() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none"
      stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
      <circle cx={7.5} cy={7.5} r={5} />
      <line x1={11.5} y1={11.5} x2={16} y2={16} />
    </svg>
  );
}

function IconAccount() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
      <circle cx={10} cy={7} r={4} />
      <path d="M2.5 18c0-4.14 3.36-7.5 7.5-7.5s7.5 3.36 7.5 7.5" />
    </svg>
  );
}

function IconHeart({ filled }: { filled?: boolean }) {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20"
      fill={filled ? 'var(--rouge)' : 'none'}
      stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
      <path d="M10 17s-7-5-7-9.5A4.5 4.5 0 0 1 10 4.13 4.5 4.5 0 0 1 17 7.5C17 12 10 17 10 17z" />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
      <path d="M2 2h2l2.6 9.4A2 2 0 0 0 8.5 13h7.1a2 2 0 0 0 1.89-1.34L19 6H5" />
      <circle cx={8.5} cy={17} r={1} fill="currentColor" stroke="none" />
      <circle cx={16} cy={17} r={1} fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width={22} height={22} viewBox="0 0 22 22" fill="none"
      stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
      <line x1={3} y1={7} x2={19} y2={7} />
      <line x1={3} y1={11} x2={19} y2={11} />
      <line x1={3} y1={15} x2={15} y2={15} />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width={22} height={22} viewBox="0 0 22 22" fill="none"
      stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
      <line x1={5} y1={5} x2={17} y2={17} />
      <line x1={17} y1={5} x2={5} y2={17} />
    </svg>
  );
}

// ─── Icon button wrapper ──────────────────────────────────────────────────────

function NavIconBtn({ children, href, label }: { children: React.ReactNode; href: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} aria-label={label}
      style={{ textDecoration: 'none' }}>
      <span
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: 44, height: 44, borderRadius: 22,
          background: hovered ? 'var(--gold-light)' : 'transparent',
          color: 'var(--muted-dark)',
          transition: 'background 200ms ease, color 200ms ease',
          cursor: 'pointer',
        }}
      >
        {children}
      </span>
    </Link>
  );
}

// ─── Sub-nav item ─────────────────────────────────────────────────────────────

function SubNavItem({ label, href, active }: { label: string; href: string; active: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <span
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '0 18px', height: '100%',
          fontSize: 11, fontFamily: 'var(--font-body)',
          fontWeight: 500, letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: active || hovered ? 'var(--gold)' : 'var(--muted-dark)',
          background: hovered ? 'var(--gold-light)' : 'transparent',
          borderBottom: active ? '2px solid var(--gold)' : '2px solid transparent',
          transition: 'color 200ms ease, background 200ms ease',
          whiteSpace: 'nowrap', cursor: 'pointer',
        }}
      >
        {label}
      </span>
    </Link>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

export function Nav() {
  const pathname = usePathname();
  const { count } = useCart();
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,7,6,0.85)',
      backdropFilter: 'blur(16px) saturate(1.4)',
      WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
      borderBottom: '1px solid var(--glass-border)',
    }}>
      {/* ── Main bar ──────────────────────────────────────────────────── */}
      <nav style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px', height: 64,
        maxWidth: 1440, margin: '0 auto', width: '100%',
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22, fontWeight: 300,
            color: 'var(--cream)',
            letterSpacing: '0.04em',
            display: 'flex', alignItems: 'baseline', gap: 4,
          }}>
            Wine
            <em style={{ color: 'var(--rouge)', fontStyle: 'italic', fontWeight: 400 }}>Rouge</em>
          </span>
        </Link>

        {/* Search bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          flex: 1, maxWidth: 440, margin: '0 32px',
          background: 'var(--glass)',
          border: `1px solid ${searchFocused ? 'var(--gold)' : 'var(--glass-border)'}`,
          borderRadius: 2,
          padding: '9px 14px',
          outline: searchFocused ? '2px solid var(--gold)' : '2px solid transparent',
          outlineOffset: 2,
          transition: 'border 200ms ease, outline 200ms ease',
        }}>
          <span style={{ color: 'var(--muted-dark)', flexShrink: 0, display: 'flex' }}>
            <IconSearch />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Vin, domaine, millésime…"
            style={{
              border: 'none', outline: 'none', background: 'transparent',
              width: '100%', fontSize: 13,
              color: 'var(--cream)', fontFamily: 'var(--font-body)',
            }}
          />
        </div>

        {/* Icons — desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          <NavIconBtn href="/compte" label="Mon compte">
            <IconAccount />
          </NavIconBtn>
          <NavIconBtn href="/liste-souhaits" label="Liste de souhaits">
            <IconHeart />
          </NavIconBtn>

          {/* Cart with badge */}
          <Link href="/panier" style={{ textDecoration: 'none', position: 'relative' }}>
            <CartIconBtn count={count} />
          </Link>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            style={{
              display: 'none',
              width: 44, height: 44,
              background: 'none', border: 'none',
              color: 'var(--muted-dark)',
              cursor: 'pointer', alignItems: 'center', justifyContent: 'center',
              // shown via media query workaround — handled by inline style below
            }}
          />
        </div>
      </nav>

      {/* ── Sub-nav ───────────────────────────────────────────────────── */}
      <div style={{
        borderTop: '1px solid var(--glass-border)',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        <div style={{
          display: 'flex', alignItems: 'stretch',
          height: 40, maxWidth: 1440,
          margin: '0 auto', padding: '0 12px',
        }}>
          {subNav.map((item) => (
            <SubNavItem
              key={item.label}
              label={item.label}
              href={item.href}
              active={pathname?.startsWith(item.href.split('?')[0]) ?? false}
            />
          ))}
        </div>
      </div>

      {/* ── Mobile menu overlay ───────────────────────────────────────── */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(10,7,6,0.97)',
          backdropFilter: 'blur(16px)',
          display: 'flex', flexDirection: 'column',
          padding: '24px 28px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 300,
              color: 'var(--cream)', display: 'flex', gap: 4, alignItems: 'baseline',
            }}>
              Wine<em style={{ color: 'var(--rouge)', fontStyle: 'italic' }}>Rouge</em>
            </span>
            <button onClick={() => setMobileOpen(false)} style={{
              background: 'none', border: 'none',
              color: 'var(--muted-dark)', cursor: 'pointer',
              width: 44, height: 44, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <IconClose />
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {subNav.map((item) => (
              <Link key={item.label} href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300,
                  color: 'var(--cream)', textDecoration: 'none',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--glass-border)',
                }}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div style={{ marginTop: 'auto', display: 'flex', gap: 12 }}>
            <Link href="/compte" onClick={() => setMobileOpen(false)}
              style={{ fontSize: 12, color: 'var(--muted-dark)', textDecoration: 'none' }}>
              Mon compte
            </Link>
            <Link href="/liste-souhaits" onClick={() => setMobileOpen(false)}
              style={{ fontSize: 12, color: 'var(--muted-dark)', textDecoration: 'none' }}>
              Wishlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// Separate component so we can use hooks at top level
function CartIconBtn({ count }: { count: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 44, height: 44, borderRadius: 22, position: 'relative',
        background: hovered ? 'var(--gold-light)' : 'transparent',
        color: 'var(--muted-dark)',
        transition: 'background 200ms ease',
        cursor: 'pointer',
      }}
    >
      <IconCart />
      {count > 0 && (
        <span style={{
          position: 'absolute', top: 6, right: 6,
          minWidth: 17, height: 17,
          background: 'var(--rouge)',
          borderRadius: 9,
          fontSize: 10, fontWeight: 600,
          color: '#fff', fontFamily: 'var(--font-body)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '0 4px',
          lineHeight: 1,
        }}>
          {count > 99 ? '99+' : count}
        </span>
      )}
    </span>
  );
}
