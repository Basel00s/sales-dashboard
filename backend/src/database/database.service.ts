import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Category,Branch,Product,Sale,Target } from './database.types.js';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly connection: Database.Database;
  private readonly logger = new Logger(DatabaseService.name);

  constructor() {
    const databasePath = process.env.VERCEL
      ? join('/tmp', 'sales.db')
      : join(process.cwd(), 'sales.db');
    this.connection = new Database(databasePath);
  }

  get db(): Database.Database {
    return this.connection;
  }

  onModuleInit(): void {
    const schema = readFileSync(
      join(process.cwd(), 'src', 'database', 'schema.sql'),
      'utf8',
    );
    //drop the tables and fill it back with seeds  :)
    this.connection.exec(schema); 
    this.seed(); 
  }

  private seed(): void {
    const categories = this.readJson<Category[]>('categories.json');
    const branches = this.readJson<Branch[]>('branches.json');
    const products = this.readJson<Product[]>('products.json');
    const sales = this.readJson<Sale[]>('sales.json');
    const targets = this.readJson<Target[]>('targets.json');
    
    
//
    
    const insertCategory = this.db.prepare(
      'INSERT INTO categories (id, name) VALUES (@id, @name)',
    );
    const insertBranch = this.db.prepare(
      'INSERT INTO branches (id, name, region, country) VALUES (@id, @name, @region, @country)',
    );
    const insertProduct = this.db.prepare(
      'INSERT INTO products (id, name, category_id, unit_price) VALUES (@id, @name, @category_id, @unit_price)',
    );
    const insertSale = this.db.prepare(
      'INSERT INTO sales (id, branch_id, product_id, month, units, revenue) VALUES (@id, @branch_id, @product_id, @month, @units, @revenue)',
    );
    const insertTarget = this.db.prepare(
      'INSERT INTO targets (id, branch_id, month, target) VALUES (@id, @branch_id, @month, @target)',
    );
    
//
    
    const insertAll = this.db.transaction(() => {
      for (const category of categories) {
        insertCategory.run(category);
      }
      for (const branch of branches) {
        insertBranch.run(branch);
      }
      for (const product of products) {
        insertProduct.run(product);
      }
      for (const sale of sales) {
        insertSale.run(sale);
      }
      for (const target of targets) {
        insertTarget.run(target);
      }
    });
    insertAll();

//
    this.verifyCount('categories', 5);
    this.verifyCount('branches', 10);
    this.verifyCount('products', 15);
    this.verifyCount('sales', 3600);
    this.verifyCount('targets', 240);
  }

  private verifyCount(table: string, expected: number): void {
    // A table name can't be a placeholder, so it goes into the text.
    // That's safe only because `table` is always a constant you wrote.
    const { n } = this.db
      .prepare(`SELECT COUNT(*) AS n FROM ${table}`)
      .get() as { n: number };
    if (n !== expected) {
      throw new Error(`${table}: expected ${expected} rows, found ${n}`);
    }
    this.logger.log(`${table}: ${n} rows`);
  }

  private readJson<T>(fileName: string): T {
    const filePath = join(process.cwd(), '..', 'mock', fileName);
    return JSON.parse(readFileSync(filePath, 'utf8')) as T;
  }
}

export { Database };
