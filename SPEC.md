# DSAI 203 Sales Dashboard: Spec and Roadmap

Repo: Basel00s/sales-dashboard. Deadline: 00:00 Cairo at the start of Sunday Dec 6, 2026 (Saturday night). Last updated Tue Dec 1, 2026.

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
CREATE TABLE sales (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), product_id INTEGER NOT NULL REFERENCES products(id), month TEXT NOT NULL, units INTEGER NOT NULL, revenue REAL NOT NULL);
CREATE TABLE targets (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), month TEXT NOT NULL, target REAL NOT NULL);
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

Repo: Basel00s/sales-dashboard. Deadline: 00:00 Cairo at the start of Sunday Dec 6, 2026 (Saturday night). Last updated Tue Dec 1, 2026.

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
CREATE TABLE sales (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), product_id INTEGER NOT NULL REFERENCES products(id), month TEXT NOT NULL, units INTEGER NOT NULL, revenue REAL NOT NULL);
CREATE TABLE targets (id INTEGER PRIMARY KEY, branch_id INTEGER NOT NULL REFERENCES branches(id), month TEXT NOT NULL, target REAL NOT NULL);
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
