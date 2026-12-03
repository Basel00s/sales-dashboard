Mock data for the sales dashboard. SPEC.md (repo root) is the contract: field definitions, API endpoints and business logic live there.

There are 5 data files in this folder.

Lookup tables
  branches.json    10 branches
  categories.json  5 product categories
  products.json    15 products, each linked to a category

Facts
  sales.json       3,600 transaction rows (Jan 2024 to Dec 2025), one per branch,
                   product and month. Fields: branch_id, product_id, month, units, revenue
  targets.json     240 monthly sales targets (one per branch and month)

Use: the backend seed loads these files into SQLite on boot, and charts can read
them directly while the API is not ready. All aggregates (by branch, by category,
monthly, KPIs) are computed from sales.json and targets.json, see SPEC.md.
