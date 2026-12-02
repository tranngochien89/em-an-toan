import {Controller,Get,NotFoundException,Param} from '@nestjs/common';
import {CatalogService} from './catalog.service.js';
@Controller('catalog')
export class CatalogController {
 constructor(private readonly catalog:CatalogService){}
 @Get() list(){return this.catalog.list()}
 @Get(':id') get(@Param('id') id:string){
  if(!/^[A-Z]+-[0-9]{3}$/.test(id))throw new NotFoundException();
  const s=this.catalog.find(id);if(!s)throw new NotFoundException();return s;
 }
}
