-- Optional per-post SEO title and FAQ JSON-LD (2026-12-15). Nullable; existing posts unaffected.
-- Already applied to Supabase project smunvlziaxppavmrhtcl via apply_migration (posts_seo_title_faq_jsonld).
alter table public.posts add column if not exists seo_title text check (seo_title is null or char_length(seo_title) <= 200);
alter table public.posts add column if not exists faq_jsonld text check (faq_jsonld is null or char_length(faq_jsonld) <= 20000);
