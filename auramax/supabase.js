
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://jtpjdnuuqaolzridbshu.supabase.co'

const SUPABASE_KEY = 'sb_publishable_nIiHhtm0CMR2RXff_Tf9Tg_1Eq8LfNp'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)

