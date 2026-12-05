import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Controller()
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }
    @Get('filters')
    getFilters() {
        return this.analyticsService.getFilters();
    }
    @Get('kpis')
    getKpis() {
        return this.analyticsService.getKpis();
    }
    @Get('health')
    getHealth() {
        return { status: 'ok' };
    }
}
