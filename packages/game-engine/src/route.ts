/** A route is a bounded fictional graph, never real-world directions. */
export type RouteGraph={nodes:readonly string[];edges:readonly (readonly [string,string])[];start:string;goal:string;checkpoints:readonly string[]};
export function validateRouteGraph(g:RouteGraph):void{
 const valid=(v:unknown)=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v);
 if(!g||!Array.isArray(g.nodes)||g.nodes.length<2||g.nodes.length>30||!g.nodes.every(valid)||new Set(g.nodes).size!==g.nodes.length)throw new Error('Invalid route nodes');
 const ids=new Set(g.nodes);
 if(!ids.has(g.start)||!ids.has(g.goal)||g.start===g.goal||!Array.isArray(g.checkpoints)||new Set(g.checkpoints).size!==g.checkpoints.length||g.checkpoints.some(x=>!ids.has(x)||x===g.start||x===g.goal))throw new Error('Invalid route endpoints/checkpoints');
 if(!Array.isArray(g.edges)||g.edges.length<1||g.edges.length>120)throw new Error('Invalid edges');
 const seen=new Set<string>();
 for(const e of g.edges){if(!Array.isArray(e)||e.length!==2||!ids.has(e[0])||!ids.has(e[1])||e[0]===e[1])throw new Error('Invalid edge');const k=e[0]+'>'+e[1];if(seen.has(k))throw new Error('Duplicate edge');seen.add(k)}
}
export function routeNext(g:RouteGraph,path:readonly string[]):string[]{
 validateRouteGraph(g);
 if(!Array.isArray(path)||path.length<1||path[0]!==g.start||path.length>g.nodes.length||new Set(path).size!==path.length||path.some(n=>!g.nodes.includes(n)))return [];
 for(let i=1;i<path.length;i++)if(!g.edges.some(([a,b])=>a===path[i-1]&&b===path[i]))return [];
 const last=path[path.length-1];
 if(last===g.goal)return [];
 return g.edges.filter(([a,b])=>a===last&&!path.includes(b)).map(([,b])=>b);
}
export function evaluateRoute(g:RouteGraph,path:readonly string[]):boolean{
 validateRouteGraph(g);
 if(!Array.isArray(path)||path.length<2||path.length>g.nodes.length||path[0]!==g.start||path.at(-1)!==g.goal||path.slice(0,-1).includes(g.goal)||new Set(path).size!==path.length||path.some(n=>!g.nodes.includes(n)))return false;
 if(!path.slice(1).every((n,i)=>g.edges.some(([a,b])=>a===path[i]&&b===n)))return false;
 let index=0;for(const n of path)if(n===g.checkpoints[index])index++;
 return index===g.checkpoints.length;
}
