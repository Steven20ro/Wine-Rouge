'use client';
import Link from 'next/link';

const catalogue = [
  { label: 'Vins rouges',   href: '/catalogue?couleur=rouge' },
  { label: 'Champagnes',    href: '/catalogue?couleur=champagne' },
  { label: 'Vins blancs',   href: '/catalogue?couleur=blanc' },
  { label: 'Vins rosés',    href: '/catalogue?couleur=rose' },
  { label: 'Spiritueux',    href: '/catalogue?type=spiritueux' },
  { label: 'Collections',   href: '/catalogue?type=collection' },
];

const services = [
  { label: 'Livraison',           href: '/services/livraison' },
  { label: 'Retours',             href: '/services/retours' },
  { label: 'Cave privée',         href: '/services/cave-privee' },
  { label: 'Coffrets cadeaux',    href: '/services/coffrets' },
  { label: 'Conseils sommelier',  href: '/services/sommelier' },
];

const maison = [
  { label: 'Notre histoire',  href: '/a-propos' },
  { label: 'Les domaines',    href: '/domaines' },
  { label: 'Blog & recettes', href: '/blog' },
  { label: 'Contact',         href: '/contact' },
  { label: 'Presse',          href: '/presse' },
];

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      style={{
        fontSize: 13, fontFamily: 'var(--font-body)',
        color: 'var(--muted-dark)', textDecoration: 'none',
        transition: 'color 200ms ease',
        lineHeight: 1.5,
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--muted-dark)'; }}
    >
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer style={{
      background: '#0A0706',
      borderTop: '1px solid var(--glass-border)',
    }}>
      {/* Main content */}
      <div style={{
        maxWidth: 1440, margin: '0 auto',
        padding: '64px 36px 48px',
        display: 'grid',
        gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
        gap: 48,
      }}>
        {/* Column 1 — Brand */}
        <div>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: 24, fontWeight: 300,
              color: 'var(--cream)',
              display: 'flex', gap: 5, alignItems: 'baseline',
              letterSpacing: '0.04em',
            }}>
              Wine
              <em style={{ color: 'var(--rouge)', fontStyle: 'italic', fontWeight: 400 }}>Rouge</em>
            </span>
          </Link>
          <p style={{
            marginTop: 16, fontSize: 13,
            color: 'var(--muted-dark)', lineHeight: 1.8,
            maxWidth: 240, fontFamily: 'var(--font-body)',
          }}>
            Une sélection exigeante de vins d'exception, sourcés directement auprès des meilleurs domaines de France et d'Europe.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
            {[
              // Instagram
              <svg key="ig" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                <rect x={2} y={2} width={20} height={20} rx={5} />
                <circle cx={12} cy={12} r={4} />
                <circle cx={17.5} cy={6.5} r={0.5} fill="currentColor" stroke="none" />
              </svg>,
              // Pinterest
              <svg key="pi" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.62 7.86 6.35 9.4-.09-.77-.17-1.95.04-2.79l.98-4.15s-.25-.5-.25-1.24c0-1.17.68-2.04 1.52-2.04.72 0 1.07.54 1.07 1.18 0 .72-.46 1.8-.7 2.8-.2.84.42 1.52 1.24 1.52 1.48 0 2.47-1.89 2.47-4.13 0-1.7-1.14-2.99-3.22-2.99-2.34 0-3.8 1.75-3.8 3.71 0 .67.19 1.15.5 1.52.14.17.16.24.11.43l-.18.72c-.06.24-.23.32-.43.23-1.19-.49-1.74-1.8-1.74-3.27 0-2.42 2.05-5.34 6.1-5.34 3.26 0 5.41 2.37 5.41 4.92 0 3.37-1.86 5.9-4.6 5.9-.92 0-1.79-.5-2.09-1.07l-.59 2.28c-.2.77-.6 1.53-.96 2.12.72.22 1.48.34 2.26.34 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>,
              // YouTube
              <svg key="yt" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                <rect x={2} y={5} width={20} height={14} rx={4} />
                <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
              </svg>,
            ].map((icon, i) => (
              <a key={i} href="#" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 36, height: 36, borderRadius: 18,
                border: '1px solid var(--glass-border)',
                color: 'var(--muted-dark)', textDecoration: 'none',
                transition: 'border-color 200ms ease, color 200ms ease',
              }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'var(--gold-border)';
                  el.style.color = 'var(--gold)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'var(--glass-border)';
                  el.style.color = 'var(--muted-dark)';
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Catalogue */}
        <div>
          <div style={{
            fontSize: 10, fontWeight: 600, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--cream)',
            fontFamily: 'var(--font-body)', marginBottom: 20,
          }}>
            Catalogue
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {catalogue.map((l) => <FooterLink key={l.label} {...l} />)}
          </div>
        </div>

        {/* Column 3 — Services */}
        <div>
          <div style={{
            fontSize: 10, fontWeight: 600, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--cream)',
            fontFamily: 'var(--font-body)', marginBottom: 20,
          }}>
            Services
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {services.map((l) => <FooterLink key={l.label} {...l} />)}
          </div>
        </div>

        {/* Column 4 — La Maison */}
        <div>
          <div style={{
            fontSize: 10, fontWeight: 600, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--cream)',
            fontFamily: 'var(--font-body)', marginBottom: 20,
          }}>
            La Maison
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {maison.map((l) => <FooterLink key={l.label} {...l} />)}
          </div>
        </div>
      </div>

      {/* Gold separator */}
      <div style={{
        maxWidth: 1440, margin: '0 auto',
        padding: '0 36px',
      }}>
        <div style={{ height: 1, background: 'var(--gold-border)' }} />
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1440, margin: '0 auto',
        padding: '20px 36px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <span style={{
          fontSize: 11, color: 'var(--muted-dark)',
          fontFamily: 'var(--font-body)', opacity: 0.6,
        }}>
          © {new Date().getFullYear()} Wine Rouge — Tous droits réservés
        </span>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {[
            { label: 'CGV',             href: '/cgv' },
            { label: 'Mentions légales', href: '/mentions-legales' },
            { label: 'Confidentialité', href: '/confidentialite' },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{
                fontSize: 11, color: 'var(--muted-dark)',
                opacity: 0.6, textDecoration: 'none',
                fontFamily: 'var(--font-body)',
                transition: 'opacity 200ms ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.6'; }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
