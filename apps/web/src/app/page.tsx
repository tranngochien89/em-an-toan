import catalog from '../generated/catalog.json';
import { parseScenario } from '@eat/content-sdk';
import { Adventure } from '../components/adventure';
export default function Page() {
  const scenarios=catalog.scenarios.map(parseScenario);
  if(scenarios.some(s=>s.status!=='published'))throw new Error('Unpublished scenario in generated catalog');
  return <Adventure scenarios={scenarios} />;
}
