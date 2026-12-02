import catalog from '../generated/catalog.json';
import { parseScenario } from '@eat/content-sdk';
import { Adventure } from '../components/adventure';
export default function Page() {
  return <Adventure scenarios={catalog.scenarios.map(parseScenario)} />;
}
