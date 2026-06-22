'use client';

import { useState } from 'react';
import Link from 'next/link';

function GoogleIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function SignUpForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [cgv, setCgv] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '13px 16px',
    borderRadius: 3,
    border: `1px solid ${focusedField === field ? 'rgba(139,26,26,0.5)' : 'var(--glass-border)'}`,
    background: 'var(--glass)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: 'var(--cream)',
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 200ms ease',
    boxSizing: 'border-box' as const,
  });

  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    color: 'var(--muted-dark)',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return;
    // Auth logic here
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* First + Last name row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="signup-firstname" style={labelStyle}>
            Prénom
          </label>
          <input
            id="signup-firstname"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onFocus={() => setFocusedField('firstname')}
            onBlur={() => setFocusedField(null)}
            placeholder="Jean"
            autoComplete="given-name"
            required
            style={inputStyle('firstname')}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="signup-lastname" style={labelStyle}>
            Nom
          </label>
          <input
            id="signup-lastname"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            onFocus={() => setFocusedField('lastname')}
            onBlur={() => setFocusedField(null)}
            placeholder="Dupont"
            autoComplete="family-name"
            required
            style={inputStyle('lastname')}
          />
        </div>
      </div>

      {/* Email */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label htmlFor="signup-email" style={labelStyle}>
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
          placeholder="votre@email.com"
          autoComplete="email"
          required
          style={inputStyle('email')}
        />
      </div>

      {/* Password */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label htmlFor="signup-password" style={labelStyle}>
          Mot de passe
        </label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setFocusedField('password')}
          onBlur={() => setFocusedField(null)}
          placeholder="••••••••"
          autoComplete="new-password"
          required
          minLength={8}
          style={inputStyle('password')}
        />
      </div>

      {/* Confirm password */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label htmlFor="signup-confirm" style={labelStyle}>
          Confirmer le mot de passe
        </label>
        <input
          id="signup-confirm"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          onFocus={() => setFocusedField('confirm')}
          onBlur={() => setFocusedField(null)}
          placeholder="••••••••"
          autoComplete="new-password"
          required
          style={{
            ...inputStyle('confirm'),
            borderColor:
              confirmPassword && confirmPassword !== password
                ? 'rgba(139,26,26,0.6)'
                : focusedField === 'confirm'
                ? 'rgba(139,26,26,0.5)'
                : 'var(--glass-border)',
          }}
        />
        {confirmPassword && confirmPassword !== password && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              color: 'var(--rouge)',
              marginTop: 2,
            }}
          >
            Les mots de passe ne correspondent pas
          </p>
        )}
      </div>

      {/* CGV checkbox */}
      <label
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
          cursor: 'pointer',
          marginTop: 2,
        }}
      >
        {/* Custom checkbox */}
        <span
          onClick={() => setCgv(!cgv)}
          style={{
            width: 18,
            height: 18,
            borderRadius: 2,
            border: `1.5px solid ${cgv ? 'var(--rouge)' : 'rgba(250,250,249,0.25)'}`,
            background: cgv ? 'var(--rouge)' : 'transparent',
            flexShrink: 0,
            marginTop: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 150ms ease, border-color 150ms ease',
            cursor: 'pointer',
          }}
        >
          {cgv && (
            <svg
              width={11}
              height={11}
              viewBox="0 0 12 12"
              fill="none"
              stroke="#fff"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <polyline points="2,6 5,9 10,3" />
            </svg>
          )}
        </span>
        <input
          type="checkbox"
          checked={cgv}
          onChange={(e) => setCgv(e.target.checked)}
          required
          style={{ display: 'none' }}
        />
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'var(--muted-dark)',
            lineHeight: 1.6,
          }}
        >
          J'accepte les{' '}
          <Link
            href="/cgv"
            style={{ color: 'var(--cream)', textDecoration: 'underline' }}
          >
            conditions générales de vente
          </Link>{' '}
          et la{' '}
          <Link
            href="/confidentialite"
            style={{ color: 'var(--cream)', textDecoration: 'underline' }}
          >
            politique de confidentialité
          </Link>
        </span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        style={{
          width: '100%',
          padding: '14px 24px',
          borderRadius: 2,
          border: 'none',
          background: 'linear-gradient(135deg, var(--rouge), var(--rouge-h))',
          color: '#fff',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          marginTop: 4,
        }}
      >
        Créer mon compte
      </button>

      {/* Separator */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: '2px 0',
        }}
      >
        <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            color: 'var(--muted-dark)',
            letterSpacing: '0.08em',
          }}
        >
          ou
        </span>
        <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
      </div>

      {/* Google OAuth */}
      <button
        type="button"
        style={{
          width: '100%',
          padding: '12px 24px',
          borderRadius: 2,
          border: '1px solid rgba(26,16,16,0.15)',
          background: '#fff',
          color: 'var(--ink)',
          fontSize: 12,
          fontWeight: 600,
          fontFamily: 'var(--font-body)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        <GoogleIcon />
        Continuer avec Google
      </button>

      {/* Sign in link */}
      <p
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted-dark)',
          marginTop: 4,
        }}
      >
        Déjà membre ?{' '}
        <Link
          href="/auth/signin"
          style={{
            color: 'var(--cream)',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Se connecter
        </Link>
      </p>
    </form>
  );
}
