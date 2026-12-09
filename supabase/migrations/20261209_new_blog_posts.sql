-- New .ae blog (project smunvlziaxppavmrhtcl). Written 2026-12-09 (Dubai).
-- Does NOT touch seo_pages or the old blog_posts table.

-- 1. Who is an admin. Only SQL / service role can change this table (RLS on, no policies).
create table if not exists public.blog_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.blog_admins enable row level security;
revoke all on public.blog_admins from anon, authenticated;

create or replace function public.is_blog_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.blog_admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function public.is_blog_admin() from public;
grant execute on function public.is_blog_admin() to anon, authenticated;

-- 2. Posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  meta_description text check (meta_description is null or char_length(meta_description) <= 320),
  cover_image_url text,
  cover_alt text check (cover_alt is null or char_length(cover_alt) <= 300),
  body text not null default '',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_published_has_date check (status = 'draft' or published_at is not null)
);
create index if not exists posts_status_published_idx on public.posts (status, published_at desc);

create or replace function public.posts_touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists posts_touch_updated_at on public.posts;
create trigger posts_touch_updated_at before update on public.posts
  for each row execute function public.posts_touch_updated_at();

alter table public.posts enable row level security;
revoke insert, update, delete, truncate on public.posts from anon;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

drop policy if exists "posts: public reads published" on public.posts;
create policy "posts: public reads published" on public.posts
  for select to anon, authenticated using (status = 'published');
drop policy if exists "posts: admins read all" on public.posts;
create policy "posts: admins read all" on public.posts
  for select to authenticated using ((select public.is_blog_admin()));
drop policy if exists "posts: admins insert" on public.posts;
create policy "posts: admins insert" on public.posts
  for insert to authenticated with check ((select public.is_blog_admin()));
drop policy if exists "posts: admins update" on public.posts;
create policy "posts: admins update" on public.posts
  for update to authenticated using ((select public.is_blog_admin())) with check ((select public.is_blog_admin()));
drop policy if exists "posts: admins delete" on public.posts;
create policy "posts: admins delete" on public.posts
  for delete to authenticated using ((select public.is_blog_admin()));

-- 3. Storage bucket for blog images: public read by URL, admin-only writes.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-media', 'blog-media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif','image/gif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "blog-media: admins list" on storage.objects;
create policy "blog-media: admins list" on storage.objects
  for select to authenticated using (bucket_id = 'blog-media' and (select public.is_blog_admin()));
drop policy if exists "blog-media: admins upload" on storage.objects;
create policy "blog-media: admins upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'blog-media' and (select public.is_blog_admin()));
drop policy if exists "blog-media: admins update" on storage.objects;
create policy "blog-media: admins update" on storage.objects
  for update to authenticated using (bucket_id = 'blog-media' and (select public.is_blog_admin())) with check (bucket_id = 'blog-media' and (select public.is_blog_admin()));
drop policy if exists "blog-media: admins delete" on storage.objects;
create policy "blog-media: admins delete" on storage.objects
  for delete to authenticated using (bucket_id = 'blog-media' and (select public.is_blog_admin()));
