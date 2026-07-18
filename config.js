// ⬇️ این دو مقدار رو از پنل Supabase خودت بردار و اینجا جایگزین کن
// مسیر: Supabase Dashboard → Project Settings → API
const SUPABASE_URL = "YOUR_SUPABASE_URL"; // مثال: https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
