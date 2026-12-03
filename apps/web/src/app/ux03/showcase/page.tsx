import type {Metadata} from 'next';
import Link from 'next/link';
import catalog from '../../../generated/catalog.json';
import {parseScenario} from '@eat/content-sdk';
import {Experience,AssetShowcase} from '../../../components/ux03/experience';
import '../../ux02/ux02.css';
import '../ux03.css';
export const metadata:Metadata={title:'Em An Toàn — UX03 Design & Asset Showcase',robots:{index:false,follow:false}};
export default async function Page(){const scenarios=catalog.scenarios.map(parseScenario);if(scenarios.some(s=>s.status!=='published'))throw Error('Unpublished scenario');const GallerySwitch=process.env.NODE_ENV==='development'?(await import('../../../components/ux03/gallery-switch')).ComponentGallerySwitch:null;return <div className="u3-showcase"><header><Link href="/ux03/">← Về bản game</Link><h1>UX03 · Game design showcase</h1><p>15 hợp đồng màn hình chạy thật, trạng thái thử rỗng, không ghi tiến độ học liệu.</p>{GallerySwitch&&<GallerySwitch/>}</header><Experience scenarios={scenarios} review/><AssetShowcase/></div>}
