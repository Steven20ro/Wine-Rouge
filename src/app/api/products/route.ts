import { NextRequest, NextResponse } from 'next/server';
import { wines } from '@/data/wines';
import type { Wine } from '@/data/wines';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const couleur   = searchParams.get('couleur');   // 'rouge' | 'blanc' | 'rosé' | 'champagne' | 'spiritueux'
  const region    = searchParams.get('region');    // ex. 'Bordeaux'
  const minPrice  = searchParams.get('minPrice');  // nombre
  const maxPrice  = searchParams.get('maxPrice');  // nombre
  const bio       = searchParams.get('bio');       // 'true' | 'false'
  const sort      = searchParams.get('sort');      // 'price_asc' | 'price_desc' | 'rating' | 'vintage'

  let result: Wine[] = [...wines];

  // ── Filtres ──
  if (couleur) {
    const couleurs = couleur.split(',').map((c) => c.trim());
    result = result.filter((w) => couleurs.includes(w.color));
  }

  if (region) {
    const regions = region.split(',').map((r) => r.trim().toLowerCase());
    result = result.filter((w) => regions.includes(w.region.toLowerCase()));
  }

  if (minPrice) {
    const min = parseFloat(minPrice);
    if (!isNaN(min)) result = result.filter((w) => w.price >= min);
  }

  if (maxPrice) {
    const max = parseFloat(maxPrice);
    if (!isNaN(max)) result = result.filter((w) => w.price <= max);
  }

  if (bio === 'true') {
    result = result.filter((w) => w.bio === true);
  } else if (bio === 'false') {
    result = result.filter((w) => w.bio === false);
  }

  // ── Tri ──
  switch (sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'vintage':
      result.sort((a, b) => b.vintage - a.vintage);
      break;
    default:
      // Pas de tri explicite — ordre d'origine
      break;
  }

  return NextResponse.json({
    count: result.length,
    wines: result,
  });
}
