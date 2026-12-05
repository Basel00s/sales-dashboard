import { Controller, Get } from '@nestjs/common';
import { SalesService } from './sales.service.js';

@Controller('sales')
export class SalesController {
    constructor( private readonly SalesService:SalesService) {}
    @Get('monthly')
    getMonthly() {
        return this.SalesService.getMonthly();
    }
}
