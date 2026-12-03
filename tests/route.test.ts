import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateRoute,routeNext,validateRouteGraph,type RouteGraph} from '../packages/game-engine/src/index.ts';
const g:RouteGraph={nodes:['gate','flowers','fountain','star'],edges:[['gate','flowers'],['gate','fountain'],['flowers','star'],['fountain','star']],start:'gate',goal:'star',checkpoints:['flowers']};
test('route must be connected and visit the required waypoint',()=>{
 assert.deepEqual(routeNext(g,['gate']),['flowers','fountain']);assert.deepEqual(routeNext(g,['gate','flowers']),['star']);
 assert.equal(evaluateRoute(g,['gate','flowers','star']),true);
 for(const p of [['gate','fountain','star'],['gate','star'],['gate','flowers','gate','star'],['flowers','star'],['gate','flowers'],['gate','flowers','star','gate']])assert.equal(evaluateRoute(g,p),false);
 assert.deepEqual(routeNext(g,['gate','star']),[]);assert.deepEqual(routeNext(g,['gate','flowers','star']),[]);
});
test('route graph rejects invalid edges, duplicates and invalid checkpoints',()=>{
 for(const bad of [{...g,nodes:['gate','gate','star']},{...g,edges:[['gate','missing']]},{...g,checkpoints:['star']},{...g,edges:[...g.edges,g.edges[0]!]},{...g,goal:'gate'}])assert.throws(()=>validateRouteGraph(bad as RouteGraph));
});
