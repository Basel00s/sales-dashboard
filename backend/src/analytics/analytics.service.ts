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
    getKpis() {
        const totals = this.databaseService.db
            .prepare(
                `SELECT ROUND(SUM(revenue), 2) AS total_revenue,
              SUM(units) AS total_units,
                            (SELECT ROUND(SUM(target), 2) FROM targets) AS total_target,
              ROUND(SUM(revenue) * 100.0 / (SELECT SUM(target) FROM targets), 2) AS target_attainment_pct
       FROM sales`,
            )
            .get() as {
                total_revenue: number;
                total_units: number;
                total_target: number;
                target_attainment_pct: number;
            };
        const topBranch = this.databaseService.db
            .prepare(
                `SELECT b.id, b.name, ROUND(SUM(s.r1evenue), 2) AS revenue
       FROM sales s JOIN branches b ON b.id = s.branch_id
       GROUP BY b.id ORDER BY SUM(s.revenue) DESC LIMIT 1`,
            )
            .get() as { id: number; name: string; revenue: number };
        const topCategory = this.databaseService.db
            .prepare(
                `SELECT c.id, c.name, ROUND(SUM(s.revenue), 2) AS revenue
       FROM sales s
       JOIN products p ON p.id = s.product_id
       JOIN categories c ON c.id = p.category_id
       GROUP BY c.id ORDER BY SUM(s.revenue) DESC LIMIT 1`,
            )
            .get() as { id: number; name: string; revenue: number };
        return {
            ...totals,
            top_branch: topBranch,
            top_category: topCategory,
        };
    }
}
