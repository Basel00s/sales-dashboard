import { Module } from '@nestjs/common';
import { TargetsController } from './targets.controller.js';
import { TargetsService } from './targets.service.js';
import { DatabaseModule } from '../database/database.module.js';
@Module({
  controllers: [TargetsController],
  providers: [TargetsService],
  imports: [DatabaseModule],
})
export class TargetsModule {}
