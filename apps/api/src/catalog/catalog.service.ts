import {Injectable,OnModuleInit} from '@nestjs/common';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
type PublishedScenario={id:string;revision:number;status:'published';topic:string;grade:string;title:string;[key:string]:unknown};
@Injectable()
export class CatalogService implements OnModuleInit {
 private scenarios:PublishedScenario[]=[];
 onModuleInit(){
  // Built by the content gate before API startup. Never read content/drafts.
  const data:unknown=JSON.parse(readFileSync(resolve(process.cwd(),'generated/catalog.json'),'utf8'));
  if(!data||typeof data!=='object'||!('schemaVersion' in data)||data.schemaVersion!==1||!('scenarios' in data)||!Array.isArray(data.scenarios))throw new Error('Invalid generated catalog');
  const ids=new Set<string>();
  for(const item of data.scenarios){
   if(!item||typeof item!=='object'||Array.isArray(item)||item.status!=='published'||typeof item.id!=='string'||item.id.length>80||!/^[A-Z]+-[0-9]{3}$/.test(item.id)||!Number.isSafeInteger(item.revision)||item.revision<1||item.revision>4294967295||typeof item.title!=='string'||!item.title.trim()||!['water-safety','fire-safety','personal-safety','road-safety'].includes(item.topic)||!['primary-early','primary-late','lower-secondary'].includes(item.grade)||ids.has(item.id))throw new Error('Unpublished, duplicate or malformed catalog');
   ids.add(item.id);
  }
  this.scenarios=data.scenarios as PublishedScenario[];
 }
 list(){return {schemaVersion:1,scenarios:this.scenarios.map(({id,revision,topic,grade,title})=>({id,revision,topic,grade,title}))}}
 find(id:string){return this.scenarios.find(s=>s.id===id)}
}
