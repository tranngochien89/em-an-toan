import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=await fs.readFile(path.join(root,'apps/web/src/components/ux03/ui.tsx'),'utf8');
const names=[...source.matchAll(/export function (\w+)/g)].map(m=>m[1]).filter(n=>n!=='ComponentGallery');
const groups={Foundations:['ActionButton','IconButton','BackControl','TextLink','ToggleControl','ChoiceTile'],Shell:['GameFrame','GameHUD','ContextTitle','CompanionBadge','GradeSelector','CompactMenu','SceneNavigation'],Scene:['AspectFitScene','LandmarkSign','ObjectHotspot','AccessibleObjectList','SceneCaption','ObservationMarker','SceneFallback'],Dialogue:['DialoguePanel','SpeakerPortrait','SpeakerName','DialogueText','PageIndicator','VoiceControl'],Gameplay:['GameSelector','Playfield','MatchTile','MatchConnector','SequenceCard','RouteNode','RecallCard'],JournalCollection:['RegionFilter','CollectionTile','AlbumEmptyState','JournalEntry','JournalPage'],FeedbackSettings:['InlineStatus','ErrorNotice','LoadingNotice','SettingsRow','ConfirmationDialog','AdultPreviewNotice']};
const ordered=Object.values(groups).flat();
if(names.length!==44||new Set(names).size!==names.length||ordered.some(n=>!names.includes(n)))throw Error(`Expected 44 unique exports, found ${names.length}`);
const records=ordered.map(name=>({name,category:Object.keys(groups).find(k=>groups[k].includes(name)),implementation:`apps/web/src/components/ux03/ui.tsx#${name}`,purpose:`Reusable ${name} presentation primitive for the UX03 ${Object.keys(groups).find(k=>groups[k].includes(name)).toLowerCase()} interface.`,demo:{component:'ComponentGallery',fixture:`${name} demo`},runtime:name==='ActionButton'?'integrated':'review-reference',minTargetCssPx:['ActionButton','IconButton','BackControl','ToggleControl','ChoiceTile','LandmarkSign','ObjectHotspot','AccessibleObjectList','VoiceControl','GameSelector','MatchTile','RouteNode','RegionFilter','ConfirmationDialog'].includes(name)?44:null,states:['default','keyboard-focus','disabled or empty where applicable'],rightsStatus:'UI code; associated art/content rights gates remain separate'}));
const registry={schemaVersion:1,task:'EAT-UX03-HF01.09',componentCount:records.length,source:'apps/web/src/components/ux03/ui.tsx',gallery:'apps/web/src/components/ux03/gallery-switch.tsx (development only)',publicRouteAdded:false,components:records};
await fs.writeFile(path.join(root,'docs/UX03/design-review/HF01.09/component-registry.json'),JSON.stringify(registry,null,2)+'\n');

