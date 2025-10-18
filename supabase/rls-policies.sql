-- Crew role lookup
create table if not exists public.crew_role_assignments (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (
    role in (
      'captain',
      'first_officer',
      'flight_engineer',
      'ground_crew',
      'air_traffic_control',
      'flight_attendant'
    )
  ),
  assigned_at timestamptz not null default now()
);

alter table public.crew_role_assignments enable row level security;

create policy "crew members can view their role" on public.crew_role_assignments
  for select
  using (auth.uid() = user_id);

-- Helper function to test roles inside policies
create or replace function public.has_role(target_role text)
returns boolean
language sql stable as $$
  select exists (
    select 1
    from public.crew_role_assignments
    where user_id = auth.uid()
      and role = target_role
  );
$$;

-- === SOP library permissions ===
alter table public.sops enable row level security;

-- Captains: full access
create policy "captain full sop access" on public.sops
  using (public.has_role('captain'))
  with check (public.has_role('captain'));

-- First officers: manage SOPs (insert/update) without deleting frameworks
create policy "first officer manage sop" on public.sops
  for select
  using (public.has_role('captain') or public.has_role('first_officer') or public.has_role('flight_engineer') or public.has_role('ground_crew') or public.has_role('flight_attendant'));

create policy "first officer write sop" on public.sops
  for insert
  with check (public.has_role('captain') or public.has_role('first_officer'));

create policy "first officer update sop" on public.sops
  for update
  using (public.has_role('captain') or public.has_role('first_officer') or public.has_role('flight_engineer'))
  with check (public.has_role('captain') or public.has_role('first_officer'));

-- Flight engineers can update steps
create policy "flight engineer update steps" on public.sops
  for update
  using (public.has_role('flight_engineer'))
  with check (public.has_role('flight_engineer'));

-- Ground crew & flight attendants: read only (already covered by select policy above)

-- === Tools catalog ===
alter table public.tools enable row level security;

create policy "tools read access" on public.tools
  for select
  using (
    public.has_role('captain') or
    public.has_role('first_officer') or
    public.has_role('flight_engineer') or
    public.has_role('ground_crew') or
    public.has_role('flight_attendant')
  );

create policy "tools manage" on public.tools
  for all
  using (public.has_role('captain') or public.has_role('first_officer'))
  with check (public.has_role('captain') or public.has_role('first_officer'));

-- === KPI dashboards ===
alter table public.kpi_dashboards enable row level security;

create policy "kpi read" on public.kpi_dashboards
  for select
  using (
    public.has_role('captain') or
    public.has_role('first_officer') or
    public.has_role('flight_engineer') or
    public.has_role('ground_crew') or
    public.has_role('flight_attendant')
  );

create policy "kpi manage" on public.kpi_dashboards
  for update
  using (public.has_role('captain') or public.has_role('first_officer'))
  with check (public.has_role('captain') or public.has_role('first_officer'));

-- === Communications (Air Traffic Control) ===
alter table public.communications enable row level security;

create policy "comms read" on public.communications
  for select
  using (
    public.has_role('captain') or
    public.has_role('first_officer') or
    public.has_role('air_traffic_control') or
    public.has_role('flight_engineer')
  );

create policy "comms manage" on public.communications
  for all
  using (public.has_role('captain') or public.has_role('air_traffic_control'))
  with check (public.has_role('captain') or public.has_role('air_traffic_control'));

-- === Flight logs (audit trail) ===
alter table public.flight_logs enable row level security;

create policy "logs write" on public.flight_logs
  for insert
  with check (
    public.has_role('captain') or
    public.has_role('first_officer') or
    public.has_role('flight_engineer') or
    public.has_role('air_traffic_control')
  );

create policy "logs read" on public.flight_logs
  for select
  using (
    public.has_role('captain') or
    public.has_role('first_officer') or
    public.has_role('flight_engineer') or
    public.has_role('ground_crew') or
    public.has_role('flight_attendant') or
    public.has_role('air_traffic_control')
  );

-- === Utility: automatically grant captains full access ===
-- Note: for additional tables you create in the future, duplicate the patterns
-- above or default to granting captains explicit policies per table.
