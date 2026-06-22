'use client';
import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  drawDate: string | Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 4, minWidth: 56,
    }}>
      <div style={{
        background: 'var(--glass)',
        border: '1px solid var(--gold-border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRadius: 3,
        width: 56, height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 32, fontWeight: 400,
          color: 'var(--rouge)', lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span style={{
        fontSize: 9, fontWeight: 500, letterSpacing: '0.15em',
        textTransform: 'uppercase', fontFamily: 'var(--font-body)',
        color: 'var(--muted-dark)',
      }}>
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span style={{
      fontFamily: 'var(--font-display)',
      fontSize: 24, color: 'var(--gold)',
      opacity: 0.5, alignSelf: 'flex-start',
      marginTop: 12, userSelect: 'none',
    }}>
      :
    </span>
  );
}

export function CountdownTimer({ drawDate }: CountdownTimerProps) {
  const target = drawDate instanceof Date ? drawDate : new Date(drawDate);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(target));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);
    return () => clearInterval(id);
  }, [target.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps

  // Avoid hydration mismatch — render zeros on server
  if (!mounted) {
    const zero = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return <TimerLayout t={zero} />;
  }

  return <TimerLayout t={timeLeft} />;
}

function TimerLayout({ t }: { t: TimeLeft }) {
  const expired = t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0;

  if (expired) {
    return (
      <span style={{
        fontFamily: 'var(--font-display)', fontStyle: 'italic',
        fontSize: 14, color: 'var(--muted-dark)',
      }}>
        Tirage terminé
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
      <TimeBox value={t.days}    label="Jours" />
      <Separator />
      <TimeBox value={t.hours}   label="Heures" />
      <Separator />
      <TimeBox value={t.minutes} label="Min" />
      <Separator />
      <TimeBox value={t.seconds} label="Sec" />
    </div>
  );
}
