import {Module} from '@nestjs/common';
import {CatalogController} from './catalog/catalog.controller.js';
import {CatalogService} from './catalog/catalog.service.js';
import {HealthController} from './health/health.controller.js';
import {DatabaseService} from './db/database.service.js';
@Module({controllers:[CatalogController,HealthController],providers:[CatalogService,DatabaseService]})
export class AppModule {}
