import { Controller, Get, Query } from '@nestjs/common';
import { SalesService } from './sales.service.js';

@Controller('sales')
export class SalesController {
    constructor( private readonly SalesService:SalesService) {}
    @Get('monthly')
    getMonthly() {
        return this.SalesService.getMonthly();
    }
    @Get('by-branch')
    getByBranch() {
        return this.SalesService.getByBranch();
    }
    @Get('by-category')
    getByCategory() {
        return this.SalesService.getByCategory();
    }
    @Get('by-branch-category')
    getByBranchCategory() {
        return this.SalesService.getByBranchCategory();
    }
    @Get('by-product')
    getByProduct(@Query('limit') limit?: string) {
        return this.SalesService.getByProduct(
            limit === undefined ? 15 : Number(limit),
        );
    }
}
