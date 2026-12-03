import type {Metadata} from 'next';
import Link from 'next/link';
import catalog from '../../../generated/catalog.json';
import {parseScenario} from '@eat/content-sdk';
import {Experience,AssetShowcase} from '../../../components/ux03/experience';
import '../../ux02/ux02.css';
import '../ux03.css';
export const metadata:Metadata={title:'Em An Toàn — UX03 Design & Asset Showcase',robots:{index:false,follow:false}};
export default function Page(){const scenarios=catalog.scenarios.map(parseScenario);if(scenarios.some(s=>s.status!=='published'))throw Error('Unpublished scenario');return <div className="u3-showcase"><header><Link href="/ux03/">← Về bản game</Link><h1>UX03 · Game design showcase</h1><p>15 hợp đồng màn hình chạy thật, trạng thái thử rỗng, không ghi tiến độ học liệu.</p></header><Experience scenarios={scenarios} review/><AssetShowcase/></div>}
