-- Run once in Supabase SQL Editor
grant select on public.projects, public.certificates, public.site_settings, public.portfolio_comments to anon, authenticated;
grant insert on public.portfolio_comments to anon, authenticated;
grant insert, update, delete on public.projects, public.certificates, public.site_settings to authenticated;
grant update, delete on public.portfolio_comments to authenticated;
grant select on public.profiles to authenticated;
grant usage, select on all sequences in schema public to authenticated;

alter table public.projects enable row level security;
drop policy if exists "v2 read projects" on public.projects;
create policy "v2 read projects" on public.projects for select using (true);
drop policy if exists "v2 owner projects" on public.projects;
create policy "v2 owner projects" on public.projects for all to authenticated
using (auth.jwt()->>'email' = 'mz442281@gmail.com')
with check (auth.jwt()->>'email' = 'mz442281@gmail.com');

alter table public.certificates enable row level security;
drop policy if exists "v2 read certificates" on public.certificates;
create policy "v2 read certificates" on public.certificates for select using (true);
drop policy if exists "v2 owner certificates" on public.certificates;
create policy "v2 owner certificates" on public.certificates for all to authenticated
using (auth.jwt()->>'email' = 'mz442281@gmail.com')
with check (auth.jwt()->>'email' = 'mz442281@gmail.com');

alter table public.site_settings enable row level security;
drop policy if exists "v2 read site_settings" on public.site_settings;
create policy "v2 read site_settings" on public.site_settings for select using (true);
drop policy if exists "v2 owner site_settings" on public.site_settings;
create policy "v2 owner site_settings" on public.site_settings for all to authenticated
using (auth.jwt()->>'email' = 'mz442281@gmail.com')
with check (auth.jwt()->>'email' = 'mz442281@gmail.com');

alter table public.portfolio_comments enable row level security;
drop policy if exists "v2 read portfolio_comments" on public.portfolio_comments;
create policy "v2 read portfolio_comments" on public.portfolio_comments for select using (true);
drop policy if exists "v2 owner portfolio_comments" on public.portfolio_comments;
create policy "v2 owner portfolio_comments" on public.portfolio_comments for all to authenticated
using (auth.jwt()->>'email' = 'mz442281@gmail.com')
with check (auth.jwt()->>'email' = 'mz442281@gmail.com');

drop policy if exists "v2 public comment" on public.portfolio_comments;
create policy "v2 public comment" on public.portfolio_comments for insert with check (is_pinned = false);

drop policy if exists "v2 owner files" on storage.objects;
create policy "v2 owner files" on storage.objects for all to authenticated
using (bucket_id in ('project-images','certificate-images','profile-images') and auth.jwt()->>'email' = 'mz442281@gmail.com')
with check (bucket_id in ('project-images','certificate-images','profile-images') and auth.jwt()->>'email' = 'mz442281@gmail.com');
