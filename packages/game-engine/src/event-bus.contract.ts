import {TypedEventBus,type GameEngineEvents} from './event-bus.ts';

/** Included by package typecheck to keep payload keys and shapes compile-time checked. */
export function assertGameEventPayloadTypes(bus: TypedEventBus<GameEngineEvents>): void {
  bus.emit('scene:entered',{id:'S04'});
  bus.emit('scene:will-enter',{from:'S01',to:'S04'});
  bus.emit('asset:ready',{id:'scene-river'});
  // @ts-expect-error scene:entered requires an id string.
  bus.emit('scene:entered',{screen:'S04'});
  // @ts-expect-error event keys are limited to GameEngineEvents.
  bus.emit('learner:identified',{id:'child-name'});
}
