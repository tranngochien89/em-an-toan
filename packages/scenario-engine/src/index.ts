import { parseScenario, type Scenario, type ScenarioNode } from '../../content-sdk/src/index.ts';
export type Session = Readonly<{ scenarioId: string; revision: number; nodeId: string; complete: boolean; attempts: number }>;
export function start(raw: unknown): Session {
  const s = parseScenario(raw);
  return {scenarioId:s.id,revision:s.revision,nodeId:s.start,complete:false,attempts:0};
}
export function current(s: Scenario, session: Session): ScenarioNode {
  if (session.scenarioId !== s.id || session.revision !== s.revision) throw new Error('Session revision mismatch');
  const node = s.nodes.find(n=>n.id===session.nodeId);
  if (!node) throw new Error('Unknown node');
  return node;
}
export function answer(s: Scenario, session: Session, optionId: string) {
  if (session.complete) throw new Error('Session completed');
  if (!Number.isSafeInteger(session.attempts)||session.attempts<0||session.attempts===Number.MAX_SAFE_INTEGER) throw new Error('Invalid attempt count');
  const option = current(s,session).options.find(o=>o.id===optionId);
  if (!option) throw new Error('Unknown option');
  const next: Session = {...session,attempts:session.attempts+1,nodeId:option.correct && option.next!==null?option.next:session.nodeId,complete:option.correct && option.next===null};
  return {session:next,correct:option.correct,feedback:option.feedback};
}
