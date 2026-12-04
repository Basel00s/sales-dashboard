import { Module } from '@nestjs/common';
import { SalesController } from './sales.controller.js';
import { SalesService } from './sales.service.js';
import { DatabaseModule } from '../database/database.module.js';
@Module({
  controllers: [SalesController],
  providers: [SalesService],
  imports: [DatabaseModule],
})
export class SalesModule {}
