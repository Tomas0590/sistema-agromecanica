import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ping = searchParams.get('t') || Date.now();

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  // Ejecuta una consulta real en PostgreSQL sin depender de RLS
  const { data, error } = await supabase.rpc('ping_keep_alive');

  return NextResponse.json(
    {
      ok: !error,
      ping,
      dbTime: data || null,
      error: error?.message || null
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
      }
    }
  );
}
