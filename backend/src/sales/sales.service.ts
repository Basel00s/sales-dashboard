import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
@Injectable()
export class SalesService {
    constructor(private readonly databaseService: DatabaseService) {}
}
