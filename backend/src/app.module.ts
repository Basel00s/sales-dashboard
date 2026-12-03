import { Module } from '@nestjs/common';
// import { AppController } from './app.controller.js';
// import { AppService } from './app.service.js';
import { SalesModule } from './sales/sales.module.js';
import { DatabaseModule } from './database/database.module.js';
import { TargetsModule } from './targets/targets.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';

@Module({
  imports: [SalesModule, DatabaseModule, TargetsModule, AnalyticsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
