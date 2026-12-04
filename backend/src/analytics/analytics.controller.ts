import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Controller()
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }
    @Get('filters')
    async getFilters() {
        const years = await this.analyticsService.getYears();
        const branches = await this.analyticsService.getBranches();
        const categories = await this.analyticsService.getCategories();
        return { years, branches, categories };
    }


}
