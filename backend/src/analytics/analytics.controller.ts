import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Controller()
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }
    @Get('filters')
    async getFilters() {
        return this.analyticsService.getFilters();
    }


}
