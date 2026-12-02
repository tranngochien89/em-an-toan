import 'reflect-metadata';
import {DataSource} from 'typeorm';
import {dbOptions} from './options.js';
if(process.env.EAT_DB_ENABLED!=='true')throw new Error('Set EAT_DB_ENABLED=true intentionally for migration.');
if(!/^eat_(dev|test_[a-z0-9_]+|ci)$/.test(process.env.DB_NAME||''))throw new Error('R03 migrations allowed only on dedicated eat_dev/eat_ci/eat_test_* schema.');
export default new DataSource(dbOptions());
