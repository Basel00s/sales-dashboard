import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class TargetsService {
  constructor(private readonly databaseService: DatabaseService) {}

  getMonthly() {
    return this.databaseService.db
      .prepare(
        `SELECT monthly_targets.month,
                ROUND(monthly_targets.target, 2) AS target,
                ROUND(COALESCE(monthly_sales.actual, 0), 2) AS actual,
                ROUND(COALESCE(monthly_sales.actual, 0) * 100.0 / monthly_targets.target, 2) AS attainment_pct
         FROM (
           SELECT month, SUM(target) AS target
           FROM targets
           GROUP BY month
         ) AS monthly_targets
         LEFT JOIN (
           SELECT month, SUM(revenue) AS actual
           FROM sales
           GROUP BY month
         ) AS monthly_sales ON monthly_sales.month = monthly_targets.month
         ORDER BY monthly_targets.month`,
      )
      .all() as {
      month: string;
      target: number;
      actual: number;
      attainment_pct: number;
    }[];
  }
}
