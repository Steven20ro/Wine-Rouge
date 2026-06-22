import { NextResponse } from 'next/server';
import { raffles } from '@/data/wines';

export async function GET() {
  const active = raffles.filter((r) => r.status === 'open');

  return NextResponse.json({
    count: active.length,
    raffles: active,
  });
}
