import type {DataSourceOptions} from 'typeorm';
import {readFileSync} from 'node:fs';
import {CreateContentRegistry1764700000000} from './migrations/1764700000000-create-content-registry.js';
import {EnforceContentRevision1764700001000} from './migrations/1764700001000-enforce-content-revision.js';
function required(key:string){const value=process.env[key];if(!value)throw new Error('Missing '+key);return value}
export function dbOptions():DataSourceOptions{
 const port=Number(process.env.DB_PORT||'3306');
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid DB_PORT');
 const database=required('DB_NAME');
 if(!/^[A-Za-z0-9_]+$/.test(database))throw new Error('Invalid DB_NAME');
 return {type:'mariadb',host:required('DB_HOST'),port,database,username:required('DB_USER'),password:required('DB_PASSWORD'),
  charset:'utf8mb4',synchronize:false,migrationsRun:false,logging:false,
  ...(process.env.DB_TLS_CA_FILE?{ssl:{ca:readFileSync(process.env.DB_TLS_CA_FILE),rejectUnauthorized:true}}:{}),
  entities:[],migrations:[CreateContentRegistry1764700000000,EnforceContentRevision1764700001000]};
}
