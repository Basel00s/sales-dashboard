PRAGMA foreign_keys = ON;




DROP TABLE IF EXISTS targets;
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS branches;
DROP TABLE IF EXISTS categories;




CREATE TABLE categories (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE branches (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  country TEXT NOT NULL,
  region  TEXT NOT NULL
);


CREATE TABLE products (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  unit_price  REAL NOT NULL CHECK (unit_price > 0)
);

CREATE TABLE sales (
  id         INTEGER PRIMARY KEY,
  branch_id  INTEGER NOT NULL REFERENCES branches(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  month      TEXT    NOT NULL CHECK (month GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]'), 
  units      INTEGER NOT NULL CHECK (units >= 0),
  revenue    REAL    NOT NULL CHECK (revenue >= 0),                                  
  UNIQUE (branch_id, product_id, month)  
);

CREATE TABLE targets (
  id        INTEGER PRIMARY KEY,
  branch_id INTEGER NOT NULL REFERENCES branches(id),
  month     TEXT    NOT NULL CHECK (month GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]'),  
  target    REAL    NOT NULL CHECK (target > 0),                                      
  UNIQUE (branch_id, month)         
);


CREATE INDEX idx_sales_month   ON sales(month);
CREATE INDEX idx_sales_branch  ON sales(branch_id);
CREATE INDEX idx_sales_product ON sales(product_id);