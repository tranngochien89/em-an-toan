import 'reflect-metadata';
import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module.js';
async function bootstrap(){
 const app=await NestFactory.create(AppModule,{logger:['error','warn','log']});
 app.setGlobalPrefix('api/v1');
 app.enableShutdownHooks();
 // Same-origin/reverse proxy deployment; do not enable wildcard CORS.
 const raw=process.env.PORT||'3001';
 const port=Number(raw);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid PORT');
 await app.listen(port,process.env.HOST||'127.0.0.1');
}
bootstrap().catch(()=>{console.error('API failed to start; review environment and catalog build.');process.exitCode=1});
