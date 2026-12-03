import type {Metadata} from 'next';
import catalog from '../../generated/catalog.json';
import {parseScenario} from '@eat/content-sdk';
import {Experience} from '../../components/ux03/experience';
import '../ux02/ux02.css';
import './ux03.css';
export const metadata:Metadata={title:'Em An Toàn — Cuộc phiêu lưu quanh em · UX03',robots:{index:false,follow:false}};
export default function Page(){const scenarios=catalog.scenarios.map(parseScenario);if(scenarios.some(s=>s.status!=='published'))throw Error('Unpublished scenario');return <Experience scenarios={scenarios}/>}
