/** R03 schema v1. Draft R00 schema is retained for reference, not consumed. */
export const topics = ['water-safety','fire-safety','personal-safety','road-safety'] as const;
export const grades = ['primary-early','primary-late','lower-secondary'] as const;
export const gameKinds = ['G01','G02','G03','G04','G05','G06'] as const;
export type Topic = typeof topics[number];
export type Grade = typeof grades[number];
export type GameKind = typeof gameKinds[number];
export type Option = { id: string; label: string; feedback: string; correct: boolean; next: string | null };
export type ScenarioNode = { id: string; prompt: string; options: Option[] };
export type Scenario = {
  schemaVersion: 1; id: string; revision: number; locale: 'vi-VN';
  topic: Topic; grade: Grade; title: string; objective: string; gameKind: GameKind;
  status: 'draft' | 'published'; start: string; nodes: ScenarioNode[];
  sources: { id: string; locator: string }[];
};
export type Review = { role: 'expert' | 'pedagogy' | 'rights'; reviewerId: string; evidence: string; revision: number; sha256: string };
export type ReleaseEntry = { id: string; revision: number; sha256: string; reviews: Review[] };
const rec = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const str = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0 && x.length <= 4000;
const token = (x: unknown): x is string => typeof x === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(x);
const int = (x: unknown): x is number => Number.isSafeInteger(x) && Number(x) > 0 && Number(x) <= 4294967295;
const member = (x: unknown, values: readonly string[]) => typeof x === 'string' && values.includes(x);
function need(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
function exactKeys(x: Record<string, unknown>, keys: readonly string[], message: string) {
  need(Object.keys(x).every(k => keys.includes(k)) && keys.every(k => Object.hasOwn(x,k)), message);
}
export function parseScenario(input: unknown): Scenario {
  need(rec(input), 'Scenario must be an object');
  exactKeys(input,['schemaVersion','id','revision','locale','topic','grade','title','objective','gameKind','status','start','nodes','sources'],'Scenario fields');
  need(input.schemaVersion === 1 && typeof input.id === 'string' && input.id.length <= 80 && /^[A-Z]+-[0-9]{3}$/.test(input.id) && int(input.revision),'Scenario identity');
  need(input.locale === 'vi-VN' && member(input.topic,topics) && member(input.grade,grades) && member(input.gameKind,gameKinds),'Scenario classification');
  need(str(input.title) && str(input.objective) && member(input.status,['draft','published']) && token(input.start),'Scenario metadata');
  need(Array.isArray(input.sources) && input.sources.length <= 50,'Sources');
  const sourceKeys = new Set<string>();
  for (const s of input.sources) {
    need(rec(s) && token(s.id) && str(s.locator),'Invalid source');
    exactKeys(s,['id','locator'],'Source fields');
    need(!sourceKeys.has(s.id),'Duplicate source'); sourceKeys.add(s.id);
  }
  need(Array.isArray(input.nodes) && input.nodes.length >= 1 && input.nodes.length <= 50,'Invalid node count');
  const nodes = new Map<string,ScenarioNode>();
  for (const n of input.nodes) {
    need(rec(n) && token(n.id) && str(n.prompt) && Array.isArray(n.options) && n.options.length >= 2 && n.options.length <= 4,'Invalid node');
    exactKeys(n,['id','prompt','options'],'Node fields');
    need(!nodes.has(n.id),'Duplicate node');
    const ids = new Set<string>(); let correct = 0;
    for (const o of n.options) {
      need(rec(o) && token(o.id) && str(o.label) && str(o.feedback) && typeof o.correct === 'boolean' && (o.next === null || token(o.next)),'Invalid option');
      exactKeys(o,['id','label','feedback','correct','next'],'Option fields');
      need(!ids.has(o.id),'Duplicate option'); ids.add(o.id);
      if (o.correct) correct++;
      else need(o.next === null,'Incorrect choice must not advance');
    }
    need(correct >= 1,'No safe/correct option');
    nodes.set(n.id,n as ScenarioNode);
  }
  need(nodes.has(input.start),'Start node missing');
  for (const n of nodes.values()) for (const o of n.options) need(o.next === null || nodes.has(o.next),'Broken node reference');
  const visited = new Set<string>(); const stack = new Set<string>();
  function visit(id: string) {
    need(!stack.has(id),'Cycle in scenario');
    if (visited.has(id)) return;
    stack.add(id);
    const n = nodes.get(id)!;
    for (const o of n.options) if (o.correct && o.next !== null) visit(o.next);
    stack.delete(id); visited.add(id);
  }
  visit(input.start); need(visited.size === nodes.size,'Unreachable node');
  if (input.status === 'published') need(input.sources.length > 0,'Published scenario requires sources');
  return input as Scenario;
}
/** No cryptographic identity claim: trusted repository maintainers must verify review evidence. */
export function verifyReleaseEntry(entry: unknown, rawScenario: unknown, sha256: string, denied: ReadonlySet<string>, sourceIds: ReadonlySet<string>) {
  const scenario=parseScenario(rawScenario);
  need(rec(entry),'Invalid release entry');
  exactKeys(entry,['id','revision','sha256','reviews'],'Release entry fields');
  need(scenario.status === 'published' && entry.id === scenario.id && entry.revision === scenario.revision,'Not an approved revision');
  need(typeof entry.sha256 === 'string' && /^[a-f0-9]{64}$/.test(entry.sha256) && entry.sha256 === sha256,'Content hash mismatch');
  need(!denied.has(scenario.id) && !denied.has(scenario.id+'@'+scenario.revision),'Revoked scenario');
  need(scenario.sources.every(s=>sourceIds.has(s.id)),'Source not in verified register');
  need(Array.isArray(entry.reviews) && entry.reviews.length === 3,'Three reviews required');
  const roles = new Set<string>(), reviewers = new Set<string>();
  for (const r of entry.reviews) {
    need(rec(r) && member(r.role,['expert','pedagogy','rights']) && token(r.reviewerId) && str(r.evidence) && r.revision === scenario.revision && r.sha256 === sha256,'Invalid review evidence');
    exactKeys(r,['role','reviewerId','evidence','revision','sha256'],'Review fields');
    roles.add(r.role as string); reviewers.add(r.reviewerId.toLowerCase());
  }
  need(roles.size === 3 && reviewers.size === 3,'Independent role reviews required');
  return entry as ReleaseEntry;
}
