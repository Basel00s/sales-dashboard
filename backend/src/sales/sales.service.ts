import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
@Injectable()
export class SalesService {
    constructor(private readonly databaseService: DatabaseService) { }
    getMonthly() {
        return this.databaseService.db
            .prepare(
                `SELECT month, ROUND(SUM(revenue), 2) AS revenue, SUM(units) AS units
       FROM sales
       GROUP BY month
       ORDER BY month`,
            )
            .all() as { month: string; revenue: number; units: number }[];
    }
    getByBranch() {
        return this.databaseService.db
            .prepare(
                `SELECT b.id AS branch_id, b.name AS branch, ROUND(SUM(s.revenue), 2) AS revenue, SUM(s.units) AS units
       FROM sales s JOIN branches b ON b.id = s.branch_id
          GROUP BY b.id ORDER BY SUM(s.revenue) DESC`,
            )
            .all() as { branch_id: number; branch: string; revenue: number; units: number }[];
    }
    getByCategory() {
        return this.databaseService.db
            .prepare(
                `SELECT c.id AS category_id, c.name AS category, ROUND(SUM(s.revenue), 2) AS revenue, SUM(s.units) AS units
       FROM sales s JOIN products p ON p.id = s.product_id
       JOIN categories c ON c.id = p.category_id
          GROUP BY c.id ORDER BY SUM(s.revenue) DESC`,
            )
            .all() as { category_id: number; category: string; revenue: number; units: number }[];
    }
    getByBranchCategory() {
        return this.databaseService.db
            .prepare(
                `SELECT b.id AS branch_id, b.name AS branch, c.id AS category_id, c.name AS category, ROUND(SUM(s.revenue), 2) AS revenue
       FROM sales s JOIN branches b ON b.id = s.branch_id
       JOIN products p ON p.id = s.product_id
       JOIN categories c ON c.id = p.category_id
          GROUP BY b.id, c.id ORDER BY SUM(s.revenue) DESC`,
            )
            .all() as {
                branch_id: number;
                branch: string;
                category_id: number;
                category: string;
                revenue: number;
            }[];
    }

    getByProduct(limit: number) {
        return this.databaseService.db
            .prepare(
                `SELECT p.id AS product_id, p.name AS product, c.name AS category,
                        ROUND(SUM(s.revenue), 2) AS revenue, SUM(s.units) AS units
                 FROM sales s
                 JOIN products p ON p.id = s.product_id
                 JOIN categories c ON c.id = p.category_id
                 GROUP BY p.id
                 ORDER BY SUM(s.revenue) DESC
                 LIMIT ?`,
            )
            .all(limit) as {
            product_id: number;
            product: string;
            category: string;
            revenue: number;
            units: number;
        }[];
    }
}
