import { SignUpForm } from '@/components/SignUpForm';

export const metadata = {
  title: 'Créer un compte | Wine Rouge',
  description: "Rejoignez Wine Rouge et accédez à des tirages au sort exclusifs pour remporter des bouteilles d'exception.",
};

export default function SignUpPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'var(--dark)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 2rem',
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
            'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(139,26,26,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'var(--glass)',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(20px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
          borderRadius: 6,
          padding: '2.5rem 2rem',
          position: 'relative',
        }}
      >
        {/* Logo */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              fontWeight: 400,
              letterSpacing: '0.04em',
            }}
          >
            <span style={{ color: 'var(--cream)' }}>Wine </span>
            <em style={{ fontStyle: 'italic', color: 'var(--rouge)' }}>Rouge</em>
          </span>
        </div>

        {/* H2 */}
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            fontWeight: 400,
            color: 'var(--cream)',
            textAlign: 'center',
            marginBottom: '1.75rem',
          }}
        >
          Créer un compte
        </h2>

        <SignUpForm />
      </div>
    </main>
  );
}
