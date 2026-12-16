import { createBrowserClient } from '@supabase/ssr'

// HARDCODE: Memaksa koneksi langsung tanpa lewat env Vercel
const supabaseUrl = 'https://bogwjftgdrcxfeyinmib.supabase.co'
const supabaseKey = 'sb_publishable_yn3Mgxbt3PcUtTzYjuVpNg_QD3m6yi1'

export const supabase = createBrowserClient(supabaseUrl, supabaseKey)
