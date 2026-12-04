import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Controller()
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }
    @Get('filters')
    async getFilters() {
        const years =  this.analyticsService.getYears();
        const branches =  this.analyticsService.getBranches();
        const categories =  this.analyticsService.getCategories();
        return { years, branches, categories };
    }


}
