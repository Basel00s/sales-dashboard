/**
 * Row shapes of the mock JSON files in mock/.
 * They match the files one to one, so the seed can insert them as they are.
 */

/** mock/branches.json */
export interface Branch {
  id: number;
  name: string;
  country: string;
  /** One of: Europe, MEA, Americas, APAC. */
  region: string;
}

/** mock/categories.json */
export interface Category {
  id: number;
  name: string;
}

/** mock/products.json */
export interface Product {
  id: number;
  name: string;
  category_id: number;
  unit_price: number;
}

/** mock/sales.json */
export interface Sale {
  id: number;
  branch_id: number;
  product_id: number;
  /** Month in YYYY-MM form, for example 2024-01. */
  month: string;
  units: number;
  revenue: number;
}

/** mock/targets.json */
export interface Target {
  id: number;
  branch_id: number;
  /** Month in YYYY-MM form, for example 2024-01. */
  month: string;
  target: number;
}
