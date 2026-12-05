import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function GET() {
  // TEMP: pull Nasir Grant's full registration record for the consent doc.
  // Revert immediately after.
  const { data, error } = await supabaseAdmin
    .from('registrants')
    .select('*')
    .ilike('player_first_name', 'nasir%')
    .ilike('player_last_name', 'grant%')

  return NextResponse.json({
    ok: !error,
    error: error?.message || null,
    count: data?.length || 0,
    records: data || [],
  })
}
