import {createElement,useState,type ButtonHTMLAttributes,type HTMLAttributes,type ReactNode} from 'react';
export type UX03ComponentProps = { children?: ReactNode; label?: string; className?: string; };
const semanticTags:Record<string,string>={GameHUD:'header',ContextTitle:'h2',CompanionBadge:'span',GradeSelector:'fieldset',CompactMenu:'nav',SceneNavigation:'nav',AspectFitScene:'figure',LandmarkSign:'button',ObjectHotspot:'button',AccessibleObjectList:'ul',SceneCaption:'figcaption',ObservationMarker:'output',SceneFallback:'aside',DialoguePanel:'aside',SpeakerPortrait:'figure',SpeakerName:'span',DialogueText:'p',PageIndicator:'nav',VoiceControl:'button',GameSelector:'nav',Playfield:'section',MatchTile:'button',MatchConnector:'div',SequenceCard:'article',RouteNode:'button',RecallCard:'article',RegionFilter:'nav',CollectionTile:'article',AlbumEmptyState:'section',JournalEntry:'article',JournalPage:'article',InlineStatus:'p',ErrorNotice:'p',LoadingNotice:'p',SettingsRow:'section',ConfirmationDialog:'section',AdultPreviewNotice:'aside'};
const box=(name:string,children:ReactNode,className='')=>{const tag=semanticTags[name]||'div';return createElement(tag,{className:`ux03-${name.toLowerCase()} ${className}`.trim(),'data-ux03-component':name,...(['LandmarkSign','ObjectHotspot','VoiceControl','MatchTile','RouteNode'].includes(name)?{type:'button'}:{}),...(name==='ErrorNotice'?{role:'alert'}:{}),...(['InlineStatus','LoadingNotice','ObservationMarker'].includes(name)?{role:'status'}:{})},children)};
export function ActionButton({children,label,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&UX03ComponentProps){return <button className={`ux03-action-button ${className||''}`} aria-label={label} {...props}>{children}</button>}
export function IconButton({children,label,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&UX03ComponentProps){return <button className={`ux03-icon-button ${className||''}`} aria-label={label} {...props}>{children}</button>}
export function BackControl({children='‹ Quay lại',...props}:ButtonHTMLAttributes<HTMLButtonElement>&UX03ComponentProps){return <button className="ux03-back-control" {...props}>{children}</button>}
export function TextLink({children,label,className,...props}:HTMLAttributes<HTMLAnchorElement>&UX03ComponentProps){return <a className={`ux03-text-link ${className||''}`} aria-label={label} href="#demo" {...props}>{children}</a>}
export function ToggleControl({children,label,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&UX03ComponentProps){return <button className={`ux03-toggle ${className||''}`} aria-pressed="false" aria-label={label} {...props}>{children}</button>}
export function ChoiceTile({children,label,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&UX03ComponentProps){return <button className={`ux03-choice-tile ${className||''}`} aria-label={label} {...props}>{children}</button>}
export function GameFrame({children,label,className}:UX03ComponentProps){return box('GameFrame',children??label??'GameFrame',className)}

export function GameHUD({children,label,className}:UX03ComponentProps){return box('GameHUD',children??label??'GameHUD',className)}

export function ContextTitle({children,label,className}:UX03ComponentProps){return box('ContextTitle',children??label??'ContextTitle',className)}

export function CompanionBadge({children,label,className}:UX03ComponentProps){return box('CompanionBadge',children??label??'CompanionBadge',className)}

export function GradeSelector({children,label,className}:UX03ComponentProps){return box('GradeSelector',children??label??'GradeSelector',className)}

export function CompactMenu({children,label,className}:UX03ComponentProps){return box('CompactMenu',children??label??'CompactMenu',className)}

export function SceneNavigation({children,label,className}:UX03ComponentProps){return box('SceneNavigation',children??label??'SceneNavigation',className)}

export function AspectFitScene({children,label,className}:UX03ComponentProps){return box('AspectFitScene',children??label??'AspectFitScene',className)}

export function LandmarkSign({children,label,className}:UX03ComponentProps){return box('LandmarkSign',children??label??'LandmarkSign',className)}

export function ObjectHotspot({children,label,className}:UX03ComponentProps){return box('ObjectHotspot',children??label??'ObjectHotspot',className)}

export function AccessibleObjectList({children,label,className}:UX03ComponentProps){return box('AccessibleObjectList',children??label??'AccessibleObjectList',className)}

export function SceneCaption({children,label,className}:UX03ComponentProps){return box('SceneCaption',children??label??'SceneCaption',className)}

export function ObservationMarker({children,label,className}:UX03ComponentProps){return box('ObservationMarker',children??label??'ObservationMarker',className)}

export function SceneFallback({children,label,className}:UX03ComponentProps){return box('SceneFallback',children??label??'SceneFallback',className)}

export function DialoguePanel({children,label,className}:UX03ComponentProps){return box('DialoguePanel',children??label??'DialoguePanel',className)}

export function SpeakerPortrait({children,label,className}:UX03ComponentProps){return box('SpeakerPortrait',children??label??'SpeakerPortrait',className)}

export function SpeakerName({children,label,className}:UX03ComponentProps){return box('SpeakerName',children??label??'SpeakerName',className)}

export function DialogueText({children,label,className}:UX03ComponentProps){return box('DialogueText',children??label??'DialogueText',className)}

export function PageIndicator({children,label,className}:UX03ComponentProps){return box('PageIndicator',children??label??'PageIndicator',className)}

export function VoiceControl({children,label,className}:UX03ComponentProps){return box('VoiceControl',children??label??'VoiceControl',className)}

export function GameSelector({children,label,className}:UX03ComponentProps){return box('GameSelector',children??label??'GameSelector',className)}

export function Playfield({children,label,className}:UX03ComponentProps){return box('Playfield',children??label??'Playfield',className)}

export function MatchTile({children,label,className}:UX03ComponentProps){return box('MatchTile',children??label??'MatchTile',className)}

export function MatchConnector({children,label,className}:UX03ComponentProps){return box('MatchConnector',children??label??'MatchConnector',className)}

export function SequenceCard({children,label,className}:UX03ComponentProps){return box('SequenceCard',children??label??'SequenceCard',className)}

export function RouteNode({children,label,className}:UX03ComponentProps){return box('RouteNode',children??label??'RouteNode',className)}

export function RecallCard({children,label,className}:UX03ComponentProps){return box('RecallCard',children??label??'RecallCard',className)}

export function RegionFilter({children,label,className}:UX03ComponentProps){return box('RegionFilter',children??label??'RegionFilter',className)}

export function CollectionTile({children,label,className}:UX03ComponentProps){return box('CollectionTile',children??label??'CollectionTile',className)}

export function AlbumEmptyState({children,label,className}:UX03ComponentProps){return box('AlbumEmptyState',children??label??'AlbumEmptyState',className)}

export function JournalEntry({children,label,className}:UX03ComponentProps){return box('JournalEntry',children??label??'JournalEntry',className)}

export function JournalPage({children,label,className}:UX03ComponentProps){return box('JournalPage',children??label??'JournalPage',className)}

export function InlineStatus({children,label,className}:UX03ComponentProps){return box('InlineStatus',children??label??'InlineStatus',className)}

export function ErrorNotice({children,label,className}:UX03ComponentProps){return box('ErrorNotice',children??label??'ErrorNotice',className)}

export function LoadingNotice({children,label,className}:UX03ComponentProps){return box('LoadingNotice',children??label??'LoadingNotice',className)}

export function SettingsRow({children,label,className}:UX03ComponentProps){return box('SettingsRow',children??label??'SettingsRow',className)}

export function ConfirmationDialog({children,label,className}:UX03ComponentProps){return box('ConfirmationDialog',children??label??'ConfirmationDialog',className)}

export function AdultPreviewNotice({children,label,className}:UX03ComponentProps){return box('AdultPreviewNotice',children??label??'AdultPreviewNotice',className)}

export function ComponentGallery(){
 const [selected,setSelected]=useState('ChoiceTile');
 const items:Array<[string,ReactNode]>=[['ActionButton', <ActionButton key="ActionButton">ActionButton demo</ActionButton>],
['IconButton', <IconButton key="IconButton">IconButton demo</IconButton>],
['BackControl', <BackControl key="BackControl">BackControl demo</BackControl>],
['TextLink', <TextLink key="TextLink">TextLink demo</TextLink>],
['ToggleControl', <ToggleControl key="ToggleControl" aria-pressed={selected==='ToggleControl'} onClick={()=>setSelected(selected==='ToggleControl'?'':'ToggleControl')}>ToggleControl demo</ToggleControl>],
['ChoiceTile', <ChoiceTile key="ChoiceTile" aria-pressed={selected==='ChoiceTile'} onClick={()=>setSelected('ChoiceTile')}>ChoiceTile demo</ChoiceTile>],
['GameFrame', <GameFrame key="GameFrame">GameFrame demo</GameFrame>],
['GameHUD', <GameHUD key="GameHUD">GameHUD demo</GameHUD>],
['ContextTitle', <ContextTitle key="ContextTitle">ContextTitle demo</ContextTitle>],
['CompanionBadge', <CompanionBadge key="CompanionBadge">CompanionBadge demo</CompanionBadge>],
['GradeSelector', <GradeSelector key="GradeSelector">GradeSelector demo</GradeSelector>],
['CompactMenu', <CompactMenu key="CompactMenu">CompactMenu demo</CompactMenu>],
['SceneNavigation', <SceneNavigation key="SceneNavigation">SceneNavigation demo</SceneNavigation>],
['AspectFitScene', <AspectFitScene key="AspectFitScene">AspectFitScene demo</AspectFitScene>],
['LandmarkSign', <LandmarkSign key="LandmarkSign">LandmarkSign demo</LandmarkSign>],
['ObjectHotspot', <ObjectHotspot key="ObjectHotspot">ObjectHotspot demo</ObjectHotspot>],
['AccessibleObjectList', <AccessibleObjectList key="AccessibleObjectList">AccessibleObjectList demo</AccessibleObjectList>],
['SceneCaption', <SceneCaption key="SceneCaption">SceneCaption demo</SceneCaption>],
['ObservationMarker', <ObservationMarker key="ObservationMarker">ObservationMarker demo</ObservationMarker>],
['SceneFallback', <SceneFallback key="SceneFallback">SceneFallback demo</SceneFallback>],
['DialoguePanel', <DialoguePanel key="DialoguePanel">DialoguePanel demo</DialoguePanel>],
['SpeakerPortrait', <SpeakerPortrait key="SpeakerPortrait">SpeakerPortrait demo</SpeakerPortrait>],
['SpeakerName', <SpeakerName key="SpeakerName">SpeakerName demo</SpeakerName>],
['DialogueText', <DialogueText key="DialogueText">DialogueText demo</DialogueText>],
['PageIndicator', <PageIndicator key="PageIndicator">PageIndicator demo</PageIndicator>],
['VoiceControl', <VoiceControl key="VoiceControl">VoiceControl demo</VoiceControl>],
['GameSelector', <GameSelector key="GameSelector">GameSelector demo</GameSelector>],
['Playfield', <Playfield key="Playfield">Playfield demo</Playfield>],
['MatchTile', <MatchTile key="MatchTile">MatchTile demo</MatchTile>],
['MatchConnector', <MatchConnector key="MatchConnector">MatchConnector demo</MatchConnector>],
['SequenceCard', <SequenceCard key="SequenceCard">SequenceCard demo</SequenceCard>],
['RouteNode', <RouteNode key="RouteNode">RouteNode demo</RouteNode>],
['RecallCard', <RecallCard key="RecallCard">RecallCard demo</RecallCard>],
['RegionFilter', <RegionFilter key="RegionFilter">RegionFilter demo</RegionFilter>],
['CollectionTile', <CollectionTile key="CollectionTile">CollectionTile demo</CollectionTile>],
['AlbumEmptyState', <AlbumEmptyState key="AlbumEmptyState">AlbumEmptyState demo</AlbumEmptyState>],
['JournalEntry', <JournalEntry key="JournalEntry">JournalEntry demo</JournalEntry>],
['JournalPage', <JournalPage key="JournalPage">JournalPage demo</JournalPage>],
['InlineStatus', <InlineStatus key="InlineStatus">InlineStatus demo</InlineStatus>],
['ErrorNotice', <ErrorNotice key="ErrorNotice">ErrorNotice demo</ErrorNotice>],
['LoadingNotice', <LoadingNotice key="LoadingNotice">LoadingNotice demo</LoadingNotice>],
['SettingsRow', <SettingsRow key="SettingsRow">SettingsRow demo</SettingsRow>],
['ConfirmationDialog', <ConfirmationDialog key="ConfirmationDialog">ConfirmationDialog demo</ConfirmationDialog>],
['AdultPreviewNotice', <AdultPreviewNotice key="AdultPreviewNotice">AdultPreviewNotice demo</AdultPreviewNotice>] ];
 return <section className="ux03-component-gallery" aria-label="UX03 component gallery"><h2>Component library · local review</h2><p>44 real typed React exports. Demo controls only change local display state.</p><div className="ux03-component-grid">{items.map(([name,demo])=><article key={name} data-component={name}><strong>{name}</strong><div>{demo}</div></article>)}</div></section>
}


