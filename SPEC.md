# DSAI 203 Sales Dashboard: Spec and Roadmap

Developer: Basel Kasim. All code written by me. This is my working spec, not a tutorial.

Deadline for phase 1: 00:00 Cairo time at the start of Sunday Dec 6, 2026 (Saturday night).

## 1. What exists

- A fresh repo (the old `dsai203-sales-dashboard` was deleted).
- Dataset: merged mock JSON with 10 branches, 15 products, 3,600 sales rows, 240 targets.
- A contract doc, `docs/SCHEMA_AND_API.md`, defines exact endpoint paths and response shapes. Re-add it and the mock JSON to this repo. If they are lost, rebuild the contract from section 3 before coding.
- Note: an earlier plan said 2,880 sales rows. The merged JSON has 3,600. Seed one dataset only, and make the report and database match it.

## 2. Phase 1: uni submission

### Stack

- Backend: NestJS (modules, controllers, services only). No TypeORM, no auth, no Swagger, no Jest yet.
- Database: SQLite via plain `better-sqlite3`.
- Charts: amCharts 5 only. No other chart library.
- Deployment: Render free tier. Data must come from the remote server.
- SQLite must reseed deterministically on every boot (free tier disk is ephemeral): create schema, then load the mock JSON in a fixed order.

### Data mapping

Mock JSON maps to tables: branches (10), categories, products (15), sales (3,600), targets (240). Use foreign keys and indexes on branch, product and date.

## 3. API: 8 REST endpoints, 4 areas

Exact paths and shapes come from `docs/SCHEMA_AND_API.md`. Do not invent routes.

| Area | Purpose |
|---|---|
| filters | lists for the UI filters (branches, products, categories, years) |
| kpis | headline numbers (total sales, units, target attainment) |
| sales | aggregated sales for charts (by time, branch, product, category) |
| targets | target vs actual per branch and period |

## 4. Phase 1 checklist

1. Repo set up, docs and mock JSON restored.
2. SQLite schema and deterministic seed (row counts check: 10 / 15 / 3,600 / 240).
3. All 8 endpoints working and matching the contract.
4. Frontend fetches from the API, never from local JSON.
5. 6 to 7 solid amCharts 5 charts, with filters wired in.
6. Layout clean and consistent (design is graded).
7. Deployed on Render, public URL works after a cold boot.
8. PDF report: sections [a], [b], [c], screenshots, layout criticisms. Numbers match the seeded dataset.
9. `how_to_run.doc` written and tested from a clean clone.
10. TA discussion prep: be able to explain every endpoint, query, chart and schema choice.

## 5. Grading

| Part | Points |
|---|---|
| Design | 4 |
| Implementation + TA discussion | 8 |
| SQLite | 4 |
| Documentation | 4 |

## 6. Schedule (suggested order)

- Tue Dec 1: repo, schema, seed, row counts verified.
- Wed Dec 2: endpoints (filters, kpis, then sales, targets).
- Thu Dec 3: frontend, first 3 to 4 charts, filters.
- Fri Dec 4: remaining charts, polish, deploy to Render, test cold boot.
- Sat Dec 5: report, screenshots, how_to_run, TA prep, final check, submit before 00:00.

Rule: if charts are still missing on Saturday, cut scope, not testing. Docs are for the problem in front of me, not browsing.

## 7. Phase 2: growth project (after submission)

1. Engineering backbone: TypeORM with migrations, DTO validation (class-validator), global error handling, logging, env config, Docker, CI on GitHub running Jest on every push.
2. Auth and roles: JWT login. CEO sees all 10 branches, a regional director sees only theirs. Guards plus filtering in services.
3. Product features: Excel export (exceljs), email/alert when a branch misses its monthly target, drill-down from map to branch, date-range picker.
4. Data science edge: forecasting endpoint (start with moving average or linear regression) for next month per branch, anomaly flags for unusual months.
5. Portfolio finish: Swagger docs on the live deployment, README with screenshots and architecture diagram, 2-minute demo video.

Each step stands alone. Do 1 and 2 at minimum.

## 8. Key decisions and why

- NestJS, kept minimal: it is the learning goal, and minimal Nest is about 20% more work than Express. Plain better-sqlite3 avoids an ORM during the deadline week.
- amCharts 5 only: assignment requirement.
- SQLite reseeded on boot: Render free has no persistent disk, so a deterministic seed keeps the data identical every deploy.
- Remote data: the assignment requires data from a server, not local files.
- Contract first: `SCHEMA_AND_API.md` fixes routes and shapes so frontend and backend do not drift.
- Phase 2 after the deadline: ORM, auth and forecasting are deliberately out of phase 1 to protect Saturday.
