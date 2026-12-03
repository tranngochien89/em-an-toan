import {readFile} from 'node:fs/promises';
import {analyzeQueue} from './ux03-queue-core.mjs';
const spec=JSON.parse(await readFile(new URL('../docs/UX03/PM/TASK-REGISTRY.json',import.meta.url),'utf8'));
const report=analyzeQueue(spec);
if(process.argv.includes('--json'))console.log(JSON.stringify(report,null,2));
else {
 console.log('UX03 task states:',JSON.stringify(report.counts));
 console.log('Next technical task:',report.next?report.next.id+' #'+report.next.issue+' — '+report.next.title:'NONE');
 console.log('Eligible:',report.eligible.map(t=>t.id+' (#'+t.issue+')').join(', ')||'none');
 console.log('External preparation only:',report.externalPreparation.map(t=>t.id).join(', ')||'none');
 console.log('Stale downstream evidence:',report.stale.map(t=>t.id).join(', ')||'none');
 console.log('Release review ready:',report.releaseReviewReady,'automatic deploy: false');
}
if(report.stale.length)process.exitCode=1;
