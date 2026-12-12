-- إعداد قاعدة بيانات «مرفأ التحلية» على Supabase (نفس مشروع خميسنا أحلى، بجداول مستقلة تبدأ بـ marfa_)
-- يُشغَّل مرة واحدة: SQL Editor ← New query ← لصق ← Run

create extension if not exists pgcrypto;

-- ١. إعدادات الشاشة (المحتوى، أوقات الحصص، سؤال الأسبوع...) يقرؤها الجميع ولا يكتبها إلا الإدارة
create table if not exists marfa_state (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);
insert into marfa_state (id, data) values (1, '{}'::jsonb) on conflict do nothing;

-- ٢. إجابات الطالبات: ترسلها الشاشة، ولا يقرؤها إلا من يملك الرمز السري
create table if not exists marfa_answers (
  id text primary key check (length(id) < 40),
  qid text not null check (length(qid) < 40),
  name text not null check (length(name) < 80),
  cls text check (length(cls) < 60),
  a int check (a between 0 and 9),
  ok boolean,
  s text check (length(s) < 60),
  c text check (length(c) < 60),
  t bigint,
  created_at timestamptz default now()
);

-- ٣. الصور (ملصقات الحملات والإعلانات والشعارات)
create table if not exists marfa_images (
  id text primary key check (length(id) < 40),
  d text not null check (length(d) < 6000000),
  updated_at timestamptz default now()
);

-- ٤. الرمز السري (مشفّر)
create table if not exists marfa_secrets (k text primary key, h text not null);

alter table marfa_state enable row level security;
alter table marfa_answers enable row level security;
alter table marfa_images enable row level security;
alter table marfa_secrets enable row level security;

grant usage on schema public to anon;
grant select on marfa_state, marfa_images to anon;
grant insert on marfa_answers to anon;
revoke all on marfa_secrets from anon, authenticated;

drop policy if exists "marfa read state" on marfa_state;
create policy "marfa read state" on marfa_state for select to anon using (true);
drop policy if exists "marfa read images" on marfa_images;
create policy "marfa read images" on marfa_images for select to anon using (true);
drop policy if exists "marfa send answers" on marfa_answers;
create policy "marfa send answers" on marfa_answers for insert to anon with check (true);

create or replace function _marfa_ok(p_pin text) returns boolean
language sql security definer set search_path = public, extensions as $$
  select exists(select 1 from marfa_secrets where k = 'admin' and h = crypt(p_pin, h));
$$;

create or replace function marfa_login(p_pin text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin perform pg_sleep(0.5); return _marfa_ok(p_pin); end $$;

create or replace function marfa_save_state(p_pin text, p_data jsonb) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _marfa_ok(p_pin) then raise exception 'unauthorized'; end if;
  update marfa_state set data = p_data, updated_at = now() where id = 1;
end $$;

create or replace function marfa_answers_all(p_pin text) returns setof json
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _marfa_ok(p_pin) then raise exception 'unauthorized'; end if;
  return query select json_build_object('id',id,'qid',qid,'name',name,'cls',cls,'a',a,'ok',ok,'s',s,'c',c,'t',t)
    from marfa_answers order by t;
end $$;

create or replace function marfa_save_img(p_pin text, p_id text, p_d text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _marfa_ok(p_pin) then raise exception 'unauthorized'; end if;
  insert into marfa_images(id,d,updated_at) values (p_id,p_d,now())
  on conflict (id) do update set d = excluded.d, updated_at = now();
end $$;

create or replace function marfa_change_pin(p_pin text, p_new text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _marfa_ok(p_pin) then raise exception 'unauthorized'; end if;
  update marfa_secrets set h = crypt(p_new, gen_salt('bf')) where k = 'admin';
end $$;

revoke all on function _marfa_ok(text) from public, anon;
grant execute on function marfa_login(text), marfa_save_state(text,jsonb), marfa_answers_all(text),
  marfa_save_img(text,text,text), marfa_change_pin(text,text) to anon;

-- الرمز السري الأول (غيّريه من الإعدادات بعد أول دخول)
insert into marfa_secrets(k,h) values ('admin', crypt('1234', gen_salt('bf'))) on conflict (k) do nothing;

select 'marfa ready' as status;
