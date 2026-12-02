import {access,writeFile} from 'node:fs/promises';
const out=new URL('../apps/web/out/',import.meta.url);
await access(new URL('index.html',out));
await writeFile(new URL('.nojekyll',out),'');
console.log('Prepared static Pages export (.nojekyll).');
