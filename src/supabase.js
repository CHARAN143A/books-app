import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://mnwndhvbayzragqsydsf.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ud25kaHZiYXl6cmFncXN5ZHNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5OTE5NjYsImV4cCI6MjA5NjU2Nzk2Nn0.G2L77Ib1HjXsZkrJFphNQr04oqLkKNXiXhBMmaBbca0";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);