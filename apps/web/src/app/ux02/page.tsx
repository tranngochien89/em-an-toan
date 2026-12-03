import type {Metadata} from 'next';
import catalog from '../../generated/catalog.json';
import {parseScenario} from '@eat/content-sdk';
import {Immersive} from '../../components/ux02/immersive';
import './ux02.css';
export const metadata:Metadata={title:'Em An Toàn — Cuộc phiêu lưu quanh em',robots:{index:false,follow:false}};
export default function Page(){
 const scenarios=catalog.scenarios.map(parseScenario);
 if(scenarios.some(s=>s.status!=='published'))throw Error('Unpublished scenario');
 return <Immersive scenarios={scenarios}/>;
}
