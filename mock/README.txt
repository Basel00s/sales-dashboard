Fake data for charts. Same shape as the real API (docs/SCHEMA_AND_API.md).
filters.json            -> GET /api/filters
kpis.json               -> GET /api/kpis
monthly.json            -> GET /api/sales/monthly
by-branch.json          -> GET /api/sales/by-branch
by-category.json        -> GET /api/sales/by-category
by-branch-category.json -> GET /api/sales/by-branch-category (metric=revenue)
  ...-profit.json / ...-units.json = same endpoint with metric=profit / metric=units
by-product.json         -> GET /api/sales/by-product
targets-monthly.json    -> GET /api/targets/monthly
Put the mock folder in public/mock/ and use fetch('mock/kpis.json').
Later only the URL changes to /api/...
