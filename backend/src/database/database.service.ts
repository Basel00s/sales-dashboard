import { Injectable, OnModuleInit } from '@nestjs/common';
import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly connection: Database.Database;

  constructor() {
    this.connection = new Database(join(process.cwd(), 'sales.db'));
  }

  get db(): Database.Database {
    return this.connection;
  }

  onModuleInit(): void {
    const schema = readFileSync(
      join(process.cwd(), 'src', 'database', 'schema.sql'),
      'utf8',
    );
    this.connection.exec(schema);
    this.seed();
  }

  private seed(): void {
    // TODO: fill sales.db from the JSON files in ../mock (branches, categories,
    // products, sales, targets).
    // Load each file with readJson<T>() below, typing it with the interface of
    // the same name from './database.types.js', then loop the rows and insert
    // them with a prepared statement on this.db.
    // Import the parent rows first (branches, categories, products) so the
    // foreign keys resolve, then sales and targets.
  }

  private readJson<T>(fileName: string): T {
    const filePath = join(process.cwd(), '..', 'mock', fileName);
    return JSON.parse(readFileSync(filePath, 'utf8')) as T;
  }
}
