// Public configuration for TITCHA's Supabase project.
// A publishable/anon key is designed to be exposed in browser applications.
// Never place a service-role or secret key in this file.
const projectUrl = 'https://htkynieftrrkdylcuzyt.supabase.co';
const projectPublishableKey = 'sb_publishable_WoQ51-6qSSRGDk66qk79Kg_mrmiXFU7';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || projectUrl;
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  projectPublishableKey;
