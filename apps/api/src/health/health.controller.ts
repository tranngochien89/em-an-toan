import {Controller,Get,ServiceUnavailableException} from '@nestjs/common';
import {DatabaseService} from '../db/database.service.js';
@Controller('health')
export class HealthController{
 constructor(private readonly db:DatabaseService){}
 @Get() async health(){const db=await this.db.status();if(db==='unavailable')throw new ServiceUnavailableException({status:'degraded',database:db});return {status:'ok',database:db}}
}
