import {Injectable,OnModuleDestroy,OnModuleInit} from '@nestjs/common';
import {DataSource} from 'typeorm';
import {dbOptions} from './options.js';
@Injectable()
export class DatabaseService implements OnModuleInit,OnModuleDestroy{
 private source:DataSource|undefined;
 async onModuleInit(){const enabled=process.env.EAT_DB_ENABLED||'false';if(enabled!=='false'&&enabled!=='true')throw new Error('Invalid EAT_DB_ENABLED');if(enabled==='true'){this.source=new DataSource(dbOptions());await this.source.initialize()}}
 async onModuleDestroy(){if(this.source?.isInitialized)await this.source.destroy()}
 async status(){if(!this.source)return 'disabled';try{await this.source.query('SELECT 1');return 'connected'}catch{return 'unavailable'}}
}
