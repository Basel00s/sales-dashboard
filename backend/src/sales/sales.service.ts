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
}
