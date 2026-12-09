begin;

create table public.academy_saves (
  owner uuid primary key references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 8000000)
);

alter table public.academy_saves enable row level security;
revoke all on public.academy_saves from public, anon, authenticated;
grant select on public.academy_saves to authenticated;
create policy read_own on public.academy_saves for select to authenticated using (owner = (select auth.uid()));

create function public.save_academy_progress(expected_version integer, new_payload jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  saved_revision integer;
begin
  if caller is null or expected_version is null or expected_version < 0 then
    raise exception 'Sign in and select a valid save revision.';
  end if;
  if expected_version = 0 then
    insert into public.academy_saves(owner, revision, payload)
      values (caller, 1, new_payload)
      on conflict (owner) do nothing
      returning revision into saved_revision;
  else
    update public.academy_saves
       set revision = revision + 1, payload = new_payload
     where owner = caller and revision = expected_version
     returning revision into saved_revision;
  end if;
  if saved_revision is null then
    raise exception 'The cloud save changed on another device.';
  end if;
  return saved_revision;
end;
$$;
revoke all on function public.save_academy_progress(integer,jsonb) from public, anon, authenticated;
grant execute on function public.save_academy_progress(integer,jsonb) to authenticated;

commit;
