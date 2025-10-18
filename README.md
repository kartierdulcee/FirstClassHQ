## First Class Head Quarters

Operational HQ for SOPs, tooling shortcuts, team visibility, and KPI embeds. Built with:

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4** for the black-and-white Notion-inspired UI
- **Clerk** for user authentication (email + password)
- **Supabase** for data persistence and API access

The repository ships with reusable UI primitives (`Card`, `Button`, `Table`), a responsive sidebar + navbar shell, mock data, and live Supabase hooks with safe fallbacks.

---

### 1. Quick start

```bash
npm install
cp .env.local.example .env.local
# populate Clerk and Supabase keys in .env.local
npm run dev
```

Visit `http://localhost:3000`. Without keys the dashboard runs in demo mode; add them to unlock auth and persistence.

---

### 2. Environment variables (`.env.local`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk frontend key used by `ClerkProvider` and client widgets |
| `CLERK_SECRET_KEY` | Back-office key used by middleware and server helpers |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Optional override for the sign-in route (defaults to `/sign-in`) |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Optional override for the sign-up route (defaults to `/sign-up`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key for browser reads |
| `SUPABASE_SERVICE_ROLE_KEY` | (Optional) service key for privileged server actions |

> Copy `.env.local.example` to `.env.local` and replace the placeholders before running in production or deploying.

---

### 3. Supabase primer

The app auto-loads static mock data when Supabase credentials are absent. Connect a project to go live:

1. Create a table named `sops` with at least the following columns:
   - `id` (uuid, primary key, default `uuid_generate_v4()`)
   - `title` (text)
   - `description` (text)
   - `checklist` (text[])
2. (Optional) Mirror additional tables for tools, team members, or resources and plug them into the pages.
3. Set Row Level Security policies as needed and paste the project URL + anon/service keys into `.env.local`.

`src/lib/supabase/client.ts` and `src/lib/supabase/server.ts` expose ready-made helpers for browser and server contexts, while `app/api/sops/route.ts` demonstrates a typed Supabase query with graceful fallbacks.

---

### 4. Auth flow with Clerk

- `ClerkProvider` wraps the app when keys are present; otherwise the UI stays in demo mode with helpful banners.
- `middleware.ts` protects routes once both Clerk keys are configured.
- `app/(auth)/sign-in` and `app/(auth)/sign-up` render hosted Clerk components or an onboarding message if keys are missing.
- `TopNav` swaps the `UserButton` for a simple “Sign in” link when running without Clerk.

---

### 5. Crew roles & access

| Role Name | Analogy | Access Level | Description |
| --- | --- | --- | --- |
| **✈️ Captain** | Pilot-in-command (CEO / Founder) | 🔥 Full access | Oversees the entire system: SOPs, Tools, KPIs, Team. Can add/remove users, change policies, and publish updates. |
| **🛫 First Officer** | Co-pilot / Operations Director | ✅ High access | Manages teams, creates and edits SOPs, monitors KPIs, but cannot delete the main frameworks or users. |
| **🧭 Flight Engineer** | Systems Operator | ⚙️ Moderate access | Executes tasks, updates SOP steps, adds new tools/resources, and reports incidents. |
| **🛠 Ground Crew** | Support & Maintenance | 🧱 Limited access | Can view SOPs, checklists, and KPIs. Cannot modify or create documents. |
| **🎧 Air Traffic Control** | Mission Coordinator / PM | 📡 Specialized access | Monitors team activities, assigns tasks, and ensures communication flow. Can’t change structure, only coordinate. |
| **🧑‍✈️ Flight Attendant** | Client Success / Frontline Ops | 🪶 Viewer access | Delivers client-facing execution. Can only view checklists, training, and client protocols. |

- `src/config/roles.ts` centralises metadata (badges, colors, focus areas) for every role.
- Team profiles render the wings via `RoleBadge`; captains shine gold, first officers silver, and crew blue/emerald.
- Role-aware Checklist Mode lives at `/sop-library` via `RoleAwareSopLibrary`, tailoring SOP steps and quick actions per crew seat.

**Assigning roles via API**

Use the built-in route handler to update Clerk metadata, e.g. making `user_34ExbHn2qj7WD` a Captain:

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $CLERK_SECRET_KEY" \
  -d '{"role":"captain"}' \
  http://localhost:3000/api/users/user_34ExbHn2qj7WD/role
```

> The handler requires valid Clerk keys in your environment. Swap the domain for production once deployed.

### 6. UI structure

- `TopNav` + `Sidebar` create a responsive command center wrapper.
- Pages under `app/(dashboard)/` cover SOP Library, Tools, Team, KPI embeds, and Resources.
- `Card`, `Button`, and `Table` components live in `src/components/ui` for reuse across new views.
- Mock datasets live in `src/data/mock-data.ts` and power the initial render until Supabase is wired up.
- `Flight Log` at `/flight-log` displays the mission history (or Supabase-backed entries) with role-colored wings.

---

### 7. Supabase RLS policies

`supabase/rls-policies.sql` ships with opinionated Row Level Security rules:

- `crew_role_assignments` table stores every Clerk user → crew role mapping.
- Captains have full access. First Officers can insert/update SOPs, tools, and KPIs. Flight Engineers can update SOP steps. Ground Crew & Flight Attendants are read-only. Air Traffic Control manages the `communications` table.
- Flight logs (`flight_logs`) accept inserts from command roles and expose read access to the full crew.

Apply the SQL file in the Supabase SQL editor or CI pipeline after creating the referenced tables (`sops`, `tools`, `kpi_dashboards`, `communications`, `flight_logs`).

---

### 8. Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server (Turbopack) |
| `npm run lint` | Run ESLint across the repo |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

Deploy to Vercel with `vercel --prod` (or through the dashboard) after setting matching environment variables.

Happy shipping! ✈️
