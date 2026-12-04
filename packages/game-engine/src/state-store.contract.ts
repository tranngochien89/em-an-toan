import {GameStateStore} from './state-store.ts';

type StoreState={readonly screen:string};
type StoreAction={readonly type:'RESET'}|{readonly type:'BACK'};

/** Included in package typecheck to ensure snapshots, actions and reset stay typed. */
export function assertStateStoreTypes(store:GameStateStore<StoreState,StoreAction>):void{
 const current:StoreState=store.getSnapshot();
 store.dispatch({type:'BACK'});
 store.reset({type:'RESET'});
 void current;
 // @ts-expect-error state actions are a closed union.
 store.dispatch({type:'PUBLISH'});
 // @ts-expect-error reset delegates a valid action to the same reducer.
 store.reset({type:'DELETE_REMOTE'});
}
