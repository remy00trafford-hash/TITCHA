// Public client configuration for the TITCHA Supabase project.
// These values are intentionally public (publishable key), never use a service-role key here.
const projectUrl = 'https://htkynieftrrkdylcuzyt.supabase.co';
const publishableKey = 'sb_publishable_WoQ51-6qSSRGDk66qk79Kg_mrmiXFU7';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || projectUrl;
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  publishableKey;
