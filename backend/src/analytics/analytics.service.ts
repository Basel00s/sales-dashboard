import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class AnalyticsService {
    constructor(private readonly databaseService: DatabaseService) { }
    getYears(): number[] {
        const rows = this.databaseService.db
            .prepare(
                `SELECT DISTINCT CAST(substr(month, 1, 4) AS INTEGER) AS year
                FROM sales ORDER BY year`,
            )
            .all() as { year: number }[];
        return rows.map((r) => r.year);
    }
    getBranches(): { id: number; name: string }[] {
        return this.databaseService.db
            .prepare(`SELECT id, name FROM branches ORDER BY name`)
            .all() as { id: number; name: string }[];
    }

    getCategories(): { id: number; name: string }[] {
        return this.databaseService.db
            .prepare(`SELECT id, name FROM categories ORDER BY name`)
            .all() as { id: number; name: string }[];
    }
    getFilters() {
        return {
            years: this.getYears(),
            branches: this.getBranches(),
            categories: this.getCategories(),
        };
    }
    
}
