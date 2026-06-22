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

export function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auth logic here
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Email */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label
          htmlFor="signin-email"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--muted-dark)',
          }}
        >
          Email
        </label>
        <input
          id="signin-email"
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
        <label
          htmlFor="signin-password"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--muted-dark)',
          }}
        >
          Mot de passe
        </label>
        <input
          id="signin-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setFocusedField('password')}
          onBlur={() => setFocusedField(null)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
          style={inputStyle('password')}
        />
      </div>

      {/* Forgot password */}
      <div style={{ textAlign: 'right', marginTop: -8 }}>
        <Link
          href="/auth/forgot-password"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'var(--muted-dark)',
            textDecoration: 'none',
          }}
        >
          Mot de passe oublié ?
        </Link>
      </div>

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
        Se connecter
      </button>

      {/* Separator */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: '4px 0',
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

      {/* Sign up link */}
      <p
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted-dark)',
          marginTop: 4,
        }}
      >
        Pas encore membre ?{' '}
        <Link
          href="/auth/signup"
          style={{
            color: 'var(--cream)',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Créer un compte
        </Link>
      </p>
    </form>
  );
}
