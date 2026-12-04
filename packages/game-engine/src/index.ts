/** Pure game mechanics: no UI, storage, networking or safety decisions. */
export function sameSet(expected: readonly string[], actual: readonly string[]): boolean {
  return new Set(expected).size===expected.length && new Set(actual).size===actual.length &&
    expected.length===actual.length && expected.every(x=>actual.includes(x));
}
export function sameOrder(expected: readonly string[], actual: readonly string[]): boolean {
  return expected.length===actual.length && expected.every((x,i)=>x===actual[i]);
}
export function toggle(values: readonly string[], item: string): string[] {
  return values.includes(item)?values.filter(x=>x!==item):[...values,item];
}
export function move(values: readonly string[], index: number, delta: -1|1): string[] {
  const result=[...values], target=index+delta;
  if ((delta!==-1&&delta!==1)||!Number.isInteger(index)||index<0||index>=result.length||target<0||target>=result.length) return result;
  [result[index],result[target]]=[result[target]!,result[index]!];
  return result;
}
export function matchPairs(expected: Readonly<Record<string,string>>, actual: Readonly<Record<string,string>>): boolean {
  return Object.keys(expected).length===Object.keys(actual).length &&
    Object.entries(expected).every(([key,value])=>Object.hasOwn(actual,key)&&actual[key]===value);
}
export const gameNames = {G01:'Câu chuyện',G02:'Tìm trong tranh',G03:'Ghép cặp',G04:'Sắp xếp',G05:'Chọn đường',G06:'Thẻ ôn tập'} as const;

export {parseActivity,evaluateActivity,type Activity,type Item,type ActivityResponse} from './activities.ts';

export {validateRouteGraph,routeNext,evaluateRoute,type RouteGraph} from './route.ts';

export {TypedEventBus,type EventListener,type EventPayloads,type EventScope,type GameEngineEvents} from './event-bus.ts';

export {GameStateStore,type StateListener,type StateReducer} from './state-store.ts';
