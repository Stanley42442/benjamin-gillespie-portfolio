-- Keep the free-tier portfolio database active and expose only a harmless health row.
create table if not exists public.keep_alive_log (
  id smallint primary key default 1 check (id = 1),
  last_ping timestamptz not null default now()
);
insert into public.keep_alive_log (id, last_ping)
values (1, now())
on conflict (id) do nothing;
alter table public.keep_alive_log enable row level security;
revoke all on table public.keep_alive_log from public, anon, authenticated;
grant select on table public.keep_alive_log to anon;
drop policy if exists "Public can read keep-alive status" on public.keep_alive_log;
create policy "Public can read keep-alive status"
  on public.keep_alive_log for select to anon using (true);
