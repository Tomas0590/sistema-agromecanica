import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ping = searchParams.get('t') || Date.now();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  // Consulta sin caché
  const { count, error } = await supabase
    .from('clientes')
    .select('*', { count: 'exact', head: true });

  return NextResponse.json(
    {
      ok: !error,
      ping,
      count: count ?? 0,
      timestamp: new Date().toISOString(),
      error: error?.message || null
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
      }
    }
  );
}
