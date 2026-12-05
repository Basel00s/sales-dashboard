import { Controller, Get } from '@nestjs/common';
import { TargetsService } from './targets.service.js';

@Controller('targets')
export class TargetsController {
  constructor(private readonly targetsService: TargetsService) {}

  @Get('monthly')
  getMonthly() {
    return this.targetsService.getMonthly();
  }
}
