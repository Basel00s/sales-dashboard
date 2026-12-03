# DSAI 203 Sales Dashboard: Spec and Roadmap

Repo: Basel00s/sales-dashboard. Deadline: 00:00 Cairo at the start of Sunday Dec 6, 2026 (Saturday night). Last updated Thu Dec 3, 2026.

## 1. Team and ownership

| Owner | Scope |
|---|---|
| Basel | NestJS backend, SQLite schema and seed, deployment (Render), PDF report, how_to_run.doc, TA discussion prep |
| Charts owner (friend) | amCharts 5 frontend: the 6-7 charts, layout, filters UI, screenshots for the report |

The backend, SQLite, deploy and report sections are Basel's and stay solo-critical. The friend must be able to explain the charts at the TA discussion. Basel must be able to explain the whole system.

## 2. What exists

- Old repo `dsai203-sales-dashboard` was deleted. `docs/SCHEMA_AND_API.md` and the old `public/mock/` JSON are lost. This spec replaces the API contract (section 5) and the mock dataset (section 4).
- New repo: https://github.com/Basel00s/sales-dashboard (fresh start, all code written by Basel and the friend).
- Fresh mock dataset in `mock/` (branches, categories, products, sales, targets).

## 3. Phase 1: university submission

### Stack
- NestJS (minimal: modules, controllers, services), TypeScript.
- SQLite through better-sqlite3. No ORM in phase 1.
- amCharts 5 only for charts. No other chart library.
- Render free tier. Data must come from the remote server.
- The DB reseeds deterministically on every boot: create tables, truncate, load `mock/*.json`. Render free disks are ephemeral, so this is required.

### Grading
Design 4, implementation + TA discussion 8, SQLite 4, documentation 4.

### Deliverables
- Deployed backend + frontend reading from the remote API.
- 8 REST endpoints (section 5).
- 6-7 solid amCharts 5 charts.
- PDF report with sections [a], [b], [c], screenshots and layout criticisms. Numbers in the report must match the seeded dataset.
- `how_to_run.doc`.
- TA discussion prep (section 8).

### Checklist: backend track (Basel)
- [ ] Nest project scaffold, `GET /health`
- [ ] SQLite schema (section 4) with foreign keys and indexes on `sales(month)`, `sales(branch_id)`, `sales(product_id)`
- [ ] Seed script reads `mock/*.json`, runs on boot, deterministic
- [ ] 8 endpoints per section 5, with query param filtering done in SQL
- [ ] CORS enabled for the frontend origin
- [ ] Deploy to Render, confirm the seed runs on a cold boot
- [ ] Verify seeded counts: 10 branches, 5 categories, 15 products, 3,600 sales, 240 targets
- [ ] PDF report [a][b][c] with screenshots and layout criticisms
- [ ] how_to_run.doc tested on a clean clone

### Checklist: charts track (friend)
- [ ] Frontend scaffold (plain HTML/TS or Vite), amCharts 5 installed
- [ ] Data layer: one `api.js` with a base URL switch (mock vs live)
- [ ] KPI cards (total revenue, units, target attainment, top branch)
- [ ] Chart 1: monthly revenue line (sales/monthly)
- [ ] Chart 2: revenue by branch bar (sales/by-branch)
- [ ] Chart 3: revenue by category pie or donut (sales/by-category)
- [ ] Chart 4: branch x category stacked or heat view (sales/by-branch-category)
- [ ] Chart 5: top products bar (sales/by-product)
- [ ] Chart 6: actual vs target by month (targets/monthly)
- [ ] Chart 7 (optional): units vs revenue scatter or branch map
- [ ] Filter bar: year, branches, categories (from /filters)
- [ ] Screenshots of every chart for the report, plus notes on layout weaknesses

### Schedule (Cairo time)
| Day | Backend track (Basel) | Charts track (friend) |
|---|---|---|
| Tue Dec 1 | Scaffold, schema, seed from mock JSON | Scaffold, load mock JSON, KPI cards |
| Wed Dec 2 | Endpoints 1-4 (filters, kpis, sales/monthly, sales/by-branch) | Charts 1-3 on mock data |
| Thu Dec 3 | Endpoints 5-8, local tests, Render deploy | Charts 4-6, filter bar on mock data |
| Fri Dec 4 | Integration day: friend switches to live API, fix mismatches together | Switch fetch URLs to live API, fix chart bugs |
| Sat Dec 5 | Report, how_to_run.doc, TA prep, final deploy check, submit before midnight | Screenshots, layout criticisms, polish, TA prep |
| Sun Dec 6 00:00 | Deadline | |

Cut line: if Thursday slips, drop chart 7 first, then polish. Do not cut the deploy or the report.

## 4. Mock data for parallel work

The friend builds charts directly against the mock JSON, with no need to wait for the API. Either import the files in code, or serve the folder statically (`npx serve mock` or `python3 -m http.server`). When Basel's endpoints are live, the friend only changes the fetch base URL in `api.js`.

The same JSON files seed SQLite. Table and column names match the JSON field names exactly, so nothing gets re-mapped.

Theme: Nexora Global, fictional multinational electronics and cloud company. All data is fake.

Size: 10 branches, 5 categories, 15 products, 3,600 sales rows (10 branches x 15 products x 24 months), 240 targets (10 branches x 24 months). Period: 2024-01 to 2025-12. Some branches are bigger (New York, Tokyo, London), sales have seasonality with a Nov/Dec peak and mild growth over time.

### Field shapes

`branches.json`
```json
{ "id": 1, "name": "Nexora Cairo", "country": "Egypt", "region": "MEA" }
```
region has 4 allowed values: Europe, MEA, Americas, APAC.
`categories.json`
```json
{ "id": 1, "name": "Laptops" }
```
`products.json`
```json
{ "id": 1, "name": "Nexora Book Air", "category_id": 1, "unit_price": 1100 }
```
`sales.json` (one row per branch, product, month)
```json
{ "id": 1, "branch_id": 1, "product_id": 1, "month": "2024-01", "units": 16, "revenue": 16799.84 }
```
`targets.json` (one row per branch, month)
```json
{ "id": 1, "branch_id": 1, "month": "2024-01", "target": 195500 }
```

`month` is always `YYYY-MM`. `revenue` and `target` are in USD.

### SQLite schema
```sql
CREATE TABLE branches (id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL, region TEXT NOT NULL);
CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category_id INTEGER NOT NULL REFERENCES categories(id), unit_price REAL NOT NULL);
CREATE TABLE sales (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), product_id INTEGER NOT NULL REFERENCES products(id), month TEXT NOT NULL, units INTEGER NOT NULL, revenue REAL NOT NULL, UNIQUE (branch_id, product_id, month));
CREATE TABLE targets (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), month TEXT NOT NULL, target REAL NOT NULL, UNIQUE (branch_id, month));
```

## 5. API contract (8 endpoints)

Defined here because `docs/SCHEMA_AND_API.md` was lost. Base path `/api`. JSON responses.

Common query params on endpoints 2-8:
- `year`: 2024 or 2025. Omit for both.
- `branches`: comma-separated branch ids, e.g. `1,3,6`. Omit for all.
- `categories`: comma-separated category ids. Omit for all.

Fields in responses use the same names as the JSON files.

1. `GET /api/filters`
```json
{ "years": [2024, 2025],
  "branches": [{ "id": 1, "name": "Nexora Cairo" }],
  "categories": [{ "id": 1, "name": "Laptops" }] }
```
2. `GET /api/kpis`
```json
{ "total_revenue": 0, "total_units": 0, "total_target": 0, "target_attainment_pct": 0,
  "top_branch": { "id": 6, "name": "Nexora New York", "revenue": 0 },
  "top_category": { "id": 1, "name": "Laptops", "revenue": 0 } }
```
3. `GET /api/sales/monthly`
```json
[{ "month": "2024-01", "revenue": 0, "units": 0 }]
```
4. `GET /api/sales/by-branch`
```json
[{ "branch_id": 1, "branch": "Nexora Cairo", "revenue": 0, "units": 0 }]
```
5. `GET /api/sales/by-category`
```json
[{ "category_id": 1, "category": "Laptops", "revenue": 0, "units": 0 }]
```
6. `GET /api/sales/by-branch-category`
```json
[{ "branch_id": 1, "branch": "Nexora Cairo", "category_id": 1, "category": "Laptops", "revenue": 0 }]
```
7. `GET /api/sales/by-product` (extra param `limit`, default 15, sorted by revenue desc)
```json
[{ "product_id": 1, "product": "Nexora Book Air", "category": "Laptops", "revenue": 0, "units": 0 }]
```
8. `GET /api/targets/monthly`
```json
[{ "month": "2024-01", "target": 0, "actual": 0, "attainment_pct": 0 }]
```

Rules: arrays sorted by `month` ascending (time series) or `revenue` descending (rankings). Unknown ids return an empty array, not an error. Invalid `year` returns 400.

Note for Basel: the old plan mentioned 2,880 sales rows. The new dataset has 3,600. The report must state 3,600 and the numbers must come from the seeded DB.

## 6. Integration day (Fri Dec 4)

1. Basel confirms the Render URL and that `/api/filters` responds.
2. Friend sets the base URL in `api.js` to live.
3. Walk through each chart against each endpoint. Any shape mismatch is fixed on the backend to match section 5, unless the contract is wrong, in which case update this spec first.
4. Test all filter combinations, including empty results.
5. Cold-boot check on Render (free tier sleeps): first request may take 30-60 seconds. Add a loading state in the UI.

## 7. Phase 2: growth project (after submission)

1. Engineering backbone: TypeORM replaces raw better-sqlite3, migrations, DTO validation, structured logging, Docker, CI with Vitest tests.
2. Auth: JWT with roles. CEO sees all branches, regional director sees only their region.
3. Product features: Excel export, target-miss alerts, drill-down (region to branch to product), date range picker.
4. Data science edge: sales forecasting endpoint (monthly forecast per branch), anomaly flags on unusual months.
5. Portfolio finish: Swagger docs, strong README, demo video. Present as a software engineering project.

## 8. TA discussion prep

- Why SQLite and better-sqlite3 (synchronous, simple, file based, fits the dataset size).
- Why reseed on boot (ephemeral disk on Render free).
- How a request flows: controller, service, SQL, JSON, chart.
- Why each chart type fits its data.
- Both people: know the other half well enough to answer a question about it.

## 9. Key decisions and why

- Minimal Nest, no ORM: less to explain, fits the grading on SQLite and implementation. ORM comes in phase 2.
- Mock JSON as the single source for both the charts and the seed: the friend is unblocked from day one, no re-mapping.
- Contract in this spec: the old schema doc is lost, and two people need one agreed shape.
- Filtering in SQL, not in the frontend: shows real SQLite use for the 4 SQLite points.
- Deterministic seed (fixed JSON, no randomness at boot): the report numbers always match the live data.
- Integration day Friday: leaves Saturday for the report and polish.
