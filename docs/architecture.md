# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Build small route components for activities, teams, leaderboard, and workouts that consume a shared API client. Keep loading, empty, and accessible error states in each capability component while keeping routing and presentation separate.
- Logic tier decision: Add Express routes and service functions that validate input, translate model results into the `/api` response shapes, and return deliberate 4xx responses for invalid references or unknown users.
- Data tier decision: Define and validate Mongoose schemas for users, teams, activities, and workouts first, with required fields and sensible defaults, then seed representative fixtures through the existing seed script without deleting unrelated records.
- Activity tracking approach: Validate `userId` and `teamId` as ObjectIds and existing records; reject malformed or missing references with 4xx responses. Create activities with the submitted relationships and type/minutes, then compute positive points and set the occurrence date.
- Team management approach: Require a team name and mascot, default members to an empty array, accept existing user IDs, and preserve submitted name/mascot and member relationships in create/list responses.
- Leaderboard approach: Aggregate activity `points` by team, sort totals highest first, assign 1-based ranks, and return `teamName`, `totalPoints`, and `rank`.
- Workout suggestions approach: Find the seeded or stored user by email, derive the first suggestion from recent activity type or fitness goal, select a matching workout, and explain the match in `reason`; return a 4xx for unknown emails.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Current result: 4 failures and 1 pass.
  - Failures mean the Mongoose contracts are incomplete: required User identity/goal fields, Team name/mascot and member defaults, Activity relationships/type/metrics/date fields, and Workout focus/duration/difficulty fields are not yet validated.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Current result: 4 failures.
  - Failures mean the route/service implementations are incomplete: activity validation/creation, team validation/creation, leaderboard aggregation/ranking, and workout suggestion matching/unknown-user handling still need work.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Current result: 15 failures.
  - Failures mean the presentation tier is incomplete: capability pages, shared API rendering, the Mona suggestion request, loading states, empty states, and accessible API failure alerts still need implementation.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Run after the data and API tests pass to verify TypeScript compilation and the backend build.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Run after frontend tests pass to verify TypeScript compilation and the Vite production build.
