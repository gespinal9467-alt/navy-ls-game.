begin;
create table if not exists public.academy_exam_scores (
  player uuid not null references auth.users(id) on delete cascade,
  grade text not null check (grade in ('E5','E6')),
  edition text not null check (edition in ('ls2-profile-v1','ls1-mixed-v1')),
  score integer not null check (score between 0 and 175),
  primary key (player,grade,edition)
);
alter table public.academy_exam_scores enable row level security;
revoke all on public.academy_exam_scores from public, anon, authenticated;

create or replace function public.academy_exam_rank(
  exam_grade text, exam_edition text, practice_score integer, operation text
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  personal_best integer;
  peers integer;
  higher integer;
  lower_scores integer;
begin
  if caller is null then raise exception 'Sign in to use practice rankings'; end if;
  if (exam_grade,exam_edition) not in (('E5','ls2-profile-v1'),('E6','ls1-mixed-v1'))
      or exam_grade is null or exam_edition is null then
    raise exception 'Unknown practice exam';
  end if;
  if operation = 'submit' then
    if practice_score is null or practice_score not between 0 and 175 then raise exception 'Invalid practice score'; end if;
    insert into public.academy_exam_scores as scores(player,grade,edition,score)
      values(caller,exam_grade,exam_edition,practice_score)
      on conflict(player,grade,edition) do update set score=greatest(scores.score,excluded.score);
  elsif operation = 'remove' then
    delete from public.academy_exam_scores where player=caller and grade=exam_grade and edition=exam_edition;
    return jsonb_build_object('removed',true);
  elsif operation is distinct from 'view' then
    raise exception 'Unknown ranking operation';
  end if;
  select score into personal_best from public.academy_exam_scores where player=caller and grade=exam_grade and edition=exam_edition;
  if personal_best is null then return jsonb_build_object('ranked',false); end if;
  select count(*), count(*) filter(where score>personal_best), count(*) filter(where score<personal_best)
    into peers,higher,lower_scores from public.academy_exam_scores where grade=exam_grade and edition=exam_edition and player<>caller;
  return jsonb_build_object('ranked',true,'best',personal_best,'rank',higher+1,'players',peers+1,
    'percentile',case when peers>0 then round(100.0*lower_scores/peers) else null end);
end;
$$;
revoke all on function public.academy_exam_rank(text,text,integer,text) from public, anon, authenticated;
grant execute on function public.academy_exam_rank(text,text,integer,text) to authenticated;
commit;
