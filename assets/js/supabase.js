
/* =====================================
   TNC DIE MAINTENANCE REPORT
   NEW SUPABASE PROJECT
===================================== */

const SUPABASE_URL = "https://aoweizrhzkyyjzkjelpe.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_IqhzkoMpPW_XyCbHsfyC9w_8EfPKJNX";

if (!window.supabase) {
    throw new Error("Supabase library not loaded");
}

window.TNC = window.TNC || {};

window.TNC.db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
