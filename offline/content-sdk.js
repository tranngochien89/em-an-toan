/** R03 schema v1. Draft R00 schema is retained for reference, not consumed. */
export const topics = ['water-safety', 'fire-safety', 'personal-safety', 'road-safety'];
export const grades = ['primary-early', 'primary-late', 'lower-secondary'];
export const gameKinds = ['G01', 'G02', 'G03', 'G04', 'G05', 'G06'];
const rec = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const str = (x) => typeof x === 'string' && x.trim().length > 0 && x.length <= 4000;
const token = (x) => typeof x === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(x);
const int = (x) => Number.isSafeInteger(x) && Number(x) > 0 && Number(x) <= 4294967295;
const member = (x, values) => typeof x === 'string' && values.includes(x);
function need(condition, message) {
    if (!condition)
        throw new Error(message);
}
function exactKeys(x, keys, message) {
    need(Object.keys(x).every(k => keys.includes(k)) && keys.every(k => Object.hasOwn(x, k)), message);
}
// Shared, data-only rich payload: no HTML, external URLs or dynamic execution.
const richToken = (x) => token(x) && !['__proto__', 'constructor', 'prototype'].includes(x);
function richItems(value) {
    need(Array.isArray(value) && value.length >= 2 && value.length <= 12, 'Rich items');
    const seen = new Set();
    for (const item of value) {
        need(rec(item), 'Rich item');
        exactKeys(item, ['id', 'label'], 'Rich item fields');
        need(richToken(item.id) && str(item.label) && item.label.length <= 240 && !seen.has(item.id), 'Rich item identity');
        seen.add(item.id);
    }
    return value;
}
const uniqueList = (x, ids) => Array.isArray(x) && new Set(x).size === x.length && x.every(v => typeof v === 'string' && ids.has(v));
function validRichRoute(a, path, complete) {
    const ids = new Set(a.items.map(i => i.id));
    if (!uniqueList(path, ids) || path.length === 0 || path[0] !== a.start || path.slice(0, -1).includes(a.goal))
        return false;
    if (!path.slice(1).every((n, i) => a.edges.some(([from, to]) => from === path[i] && to === n)))
        return false;
    if (!complete)
        return true;
    if (path.at(-1) !== a.goal)
        return false;
    let k = 0;
    for (const id of path)
        if (id === a.checkpoints[k])
            k++;
    return k === a.checkpoints.length;
}
export function parseRichActivity(value) {
    need(rec(value) && member(value.kind, ['G02', 'G03', 'G04', 'G05', 'G06']), 'Rich activity kind');
    const kind = value.kind;
    exactKeys(value, ['kind', 'items', 'answer', ...(kind === 'G03' ? ['targets'] : kind === 'G05' ? ['start', 'goal', 'edges', 'checkpoints'] : kind === 'G06' ? ['reveal'] : [])], 'Rich activity fields');
    const items = richItems(value.items), ids = new Set(items.map(i => i.id)), a = value.answer;
    if (kind === 'G02' || kind === 'G04') {
        need(uniqueList(a, ids) && a.length > 0 && (kind !== 'G04' || a.length === ids.size), 'Rich answer set/order');
    }
    else if (kind === 'G03') {
        const targets = new Set(richItems(value.targets).map(i => i.id));
        need(rec(a) && Object.keys(a).length === ids.size && Object.entries(a).every(([k, v]) => ids.has(k) && typeof v === 'string' && targets.has(v)), 'Rich matching');
    }
    else if (kind === 'G05') {
        need(items.length <= 12 && richToken(value.start) && richToken(value.goal) && ids.has(value.start) && ids.has(value.goal) && value.start !== value.goal, 'Rich route endpoints');
        need(uniqueList(value.checkpoints, ids) && !value.checkpoints.includes(value.start) && !value.checkpoints.includes(value.goal), 'Rich checkpoints');
        need(Array.isArray(value.edges) && value.edges.length >= 1 && value.edges.length <= 120, 'Rich route edges');
        const keys = new Set();
        for (const edge of value.edges) {
            need(Array.isArray(edge) && edge.length === 2 && richToken(edge[0]) && richToken(edge[1]) && ids.has(edge[0]) && ids.has(edge[1]) && edge[0] !== edge[1], 'Rich route edge');
            const key = edge.join('>');
            need(!keys.has(key), 'Duplicate route edge');
            keys.add(key);
        }
        need(validRichRoute(value, a, true), 'Rich route proof');
    }
    else
        need(typeof a === 'string' && ids.has(a) && str(value.reveal) && value.reveal.length <= 1000, 'Rich recall');
    return value;
}
export function richRouteNext(raw, path) {
    const a = parseRichActivity(raw);
    if (a.kind !== 'G05' || !validRichRoute(a, path, false) || path.at(-1) === a.goal)
        return [];
    return a.edges.filter(([from, to]) => from === path.at(-1) && !path.includes(to)).map(([, to]) => to);
}
export function evaluateRichActivity(raw, response) {
    const a = parseRichActivity(raw);
    if (a.kind === 'G02' || a.kind === 'G04') {
        if (!uniqueList(response, new Set(a.items.map(i => i.id))) || response.length !== a.answer.length)
            return false;
        return a.kind === 'G02' ? a.answer.every(x => response.includes(x)) : a.answer.every((x, i) => x === response[i]);
    }
    if (a.kind === 'G03')
        return rec(response) && Object.keys(response).length === Object.keys(a.answer).length && Object.entries(a.answer).every(([k, v]) => Object.hasOwn(response, k) && response[k] === v);
    if (a.kind === 'G05')
        return validRichRoute(a, response, true);
    return typeof response === 'string' && response === a.answer;
}
export function parseScenario(input) {
    need(rec(input), 'Scenario must be an object');
    exactKeys(input, ['schemaVersion', 'id', 'revision', 'locale', 'topic', 'grade', 'title', 'objective', 'gameKind', 'status', 'start', 'nodes', 'sources'], 'Scenario fields');
    need((input.schemaVersion === 1 || input.schemaVersion === 2) && typeof input.id === 'string' && input.id.length <= 80 && /^[A-Z]+-[0-9]{3}$/.test(input.id) && int(input.revision), 'Scenario identity');
    need(input.locale === 'vi-VN' && member(input.topic, topics) && member(input.grade, grades) && member(input.gameKind, gameKinds), 'Scenario classification');
    need(str(input.title) && str(input.objective) && member(input.status, ['draft', 'published']) && token(input.start), 'Scenario metadata');
    need(input.schemaVersion === 2 ? input.gameKind !== 'G01' : input.status !== 'published' || input.gameKind === 'G01', 'Unsupported published adapter/schema');
    need(Array.isArray(input.sources) && input.sources.length <= 50, 'Sources');
    const sourceKeys = new Set();
    for (const s of input.sources) {
        need(rec(s) && token(s.id) && str(s.locator), 'Invalid source');
        exactKeys(s, ['id', 'locator'], 'Source fields');
        need(!sourceKeys.has(s.id), 'Duplicate source');
        sourceKeys.add(s.id);
    }
    need(Array.isArray(input.nodes) && input.nodes.length >= 1 && input.nodes.length <= 50, 'Invalid node count');
    const nodes = new Map();
    for (const n of input.nodes) {
        need(rec(n) && token(n.id) && str(n.prompt) && Array.isArray(n.options) && n.options.length >= 2 && n.options.length <= 4, 'Invalid node');
        exactKeys(n, ['id', 'prompt', 'options', ...(input.schemaVersion === 2 ? ['activity'] : [])], 'Node fields');
        if (input.schemaVersion === 2) {
            const a = parseRichActivity(n.activity);
            need(a.kind === input.gameKind && n.options.length === 2, 'Rich node adapter mismatch');
        }
        need(!nodes.has(n.id), 'Duplicate node');
        const ids = new Set();
        let correct = 0;
        for (const o of n.options) {
            need(rec(o) && token(o.id) && str(o.label) && str(o.feedback) && typeof o.correct === 'boolean' && (o.next === null || token(o.next)), 'Invalid option');
            exactKeys(o, ['id', 'label', 'feedback', 'correct', 'next'], 'Option fields');
            need(!ids.has(o.id), 'Duplicate option');
            ids.add(o.id);
            if (o.correct)
                correct++;
            else
                need(o.next === null, 'Incorrect choice must not advance');
        }
        need(correct >= 1, 'No safe/correct option');
        if (input.schemaVersion === 2)
            need(correct === 1, 'Rich node requires one completion and one retry response');
        nodes.set(n.id, n);
    }
    need(nodes.has(input.start), 'Start node missing');
    for (const n of nodes.values())
        for (const o of n.options)
            need(o.next === null || nodes.has(o.next), 'Broken node reference');
    const visited = new Set();
    const stack = new Set();
    function visit(id) {
        need(!stack.has(id), 'Cycle in scenario');
        if (visited.has(id))
            return;
        stack.add(id);
        const n = nodes.get(id);
        for (const o of n.options)
            if (o.correct && o.next !== null)
                visit(o.next);
        stack.delete(id);
        visited.add(id);
    }
    visit(input.start);
    need(visited.size === nodes.size, 'Unreachable node');
    if (input.status === 'published')
        need(input.sources.length > 0, 'Published scenario requires sources');
    return input;
}
/** No cryptographic identity claim: trusted repository maintainers must verify review evidence. */
export function verifyReleaseEntry(entry, rawScenario, sha256, denied, sourceIds) {
    const scenario = parseScenario(rawScenario);
    need(rec(entry), 'Invalid release entry');
    exactKeys(entry, ['id', 'revision', 'sha256', 'reviews'], 'Release entry fields');
    need(scenario.status === 'published' && entry.id === scenario.id && entry.revision === scenario.revision, 'Not an approved revision');
    need(typeof entry.sha256 === 'string' && /^[a-f0-9]{64}$/.test(entry.sha256) && entry.sha256 === sha256, 'Content hash mismatch');
    need(!denied.has(scenario.id) && !denied.has(scenario.id + '@' + scenario.revision), 'Revoked scenario');
    need(scenario.sources.every(s => sourceIds.has(s.id)), 'Source not in verified register');
    need(Array.isArray(entry.reviews) && entry.reviews.length === 3, 'Three reviews required');
    const roles = new Set(), reviewers = new Set();
    for (const r of entry.reviews) {
        need(rec(r) && member(r.role, ['expert', 'pedagogy', 'rights']) && token(r.reviewerId) && str(r.evidence) && r.revision === scenario.revision && r.sha256 === sha256, 'Invalid review evidence');
        exactKeys(r, ['role', 'reviewerId', 'evidence', 'revision', 'sha256'], 'Review fields');
        roles.add(r.role);
        reviewers.add(r.reviewerId.toLowerCase());
    }
    need(roles.size === 3 && reviewers.size === 3, 'Independent role reviews required');
    return entry;
}
