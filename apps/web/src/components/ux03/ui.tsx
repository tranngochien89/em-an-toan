'use client';
import {useEffect,useId,useRef,useState,type ButtonHTMLAttributes,type HTMLAttributes,type ReactNode} from 'react';

export type SlotProps={children?:ReactNode;className?:string;label?:string};
export type Choice={id:string;label:string;description?:string};
export function ActionButton({children,label,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&SlotProps){return <button type="button" className={`ux03-action-button ${className}`} aria-label={label} {...props}>{children}</button>}
export function IconButton({children,label,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&SlotProps){return <button type="button" className={`ux03-icon-button ${className}`} aria-label={label} title={label} {...props}>{children}</button>}
export function BackControl({children='Quay lại',className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&SlotProps){return <button type="button" className={`ux03-back-control ${className}`} {...props}><span aria-hidden="true">← </span>{children}</button>}
export function TextLink({children,label,className='',...props}:React.AnchorHTMLAttributes<HTMLAnchorElement>&SlotProps){return <a className={`ux03-text-link ${className}`} aria-label={label} {...props}>{children}</a>}
export function ToggleControl({children,label,pressed=false,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{pressed:boolean}){return <button type="button" className={`ux03-toggle ${className}`} aria-pressed={pressed} aria-label={label} {...props}>{children}</button>}
export function ChoiceTile({children,label,selected=false,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{selected:boolean}){return <button type="button" className={`ux03-choice-tile ${selected?'is-selected':''} ${className}`} aria-pressed={selected} aria-label={label} {...props}>{children}</button>}

export function GameFrame({children,label='Khung trò chơi',className=''}:SlotProps){return <section className={`ux03-game-frame ${className}`} aria-label={label} data-ux03-component="GameFrame">{children}</section>}
export function GameHUD({children,label='Điều khiển hành trình',className=''}:SlotProps){return <header className={`ux03-game-hud ${className}`} aria-label={label} data-ux03-component="GameHUD">{children}</header>}
export function ContextTitle({children,label,className=''}:SlotProps){return <header className={`ux03-context-title ${className}`} aria-label={label} data-ux03-component="ContextTitle">{children}</header>}
export function CompanionBadge({children,name='Bạn đồng hành',className=''}:SlotProps&{name?:string}){return <span className={`ux03-companion-badge ${className}`} aria-label={name} data-ux03-component="CompanionBadge">{children}</span>}
export function GradeSelector({choices,selected,onSelect,label='Chọn nhóm lớp',className='',optionClassName='',renderChoice}:{choices:Choice[];selected:string;onSelect:(id:string)=>void;label?:string;className?:string;optionClassName?:string;renderChoice?:(choice:Choice,isSelected:boolean)=>ReactNode}){return <fieldset className={`ux03-grade-selector ${className}`}><legend>{label}</legend><div>{choices.map(c=><ChoiceTile key={c.id} className={optionClassName} label={c.label} selected={selected===c.id} onClick={()=>onSelect(c.id)}>{renderChoice?renderChoice(c,selected===c.id):<><strong>{c.label}</strong>{c.description&&<small>{c.description}</small>}</>}</ChoiceTile>)}</div></fieldset>}
export function CompactMenu({children,label='Menu',className=''}:SlotProps){return <details className={`ux03-compact-menu ${className}`}><summary>{label}</summary><nav aria-label={label}>{children}</nav></details>}
export function SceneNavigation({children,label='Điều hướng màn hình',className=''}:SlotProps){return <nav className={`ux03-scene-navigation ${className}`} aria-label={label}>{children}</nav>}

export function AspectFitScene({children,src,alt='Cảnh minh họa',className='',...props}:HTMLAttributes<HTMLElement>&SlotProps&{src?:string;alt?:string}){return <figure className={`ux03-aspect-fit-scene ${className}`} data-ux03-component="AspectFitScene" {...props}>{src&&<img src={src} alt={alt} style={{objectFit:'contain',maxWidth:'100%',height:'auto'}}/>}{children}</figure>}
export function LandmarkSign({children,label,onSelect,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&SlotProps&{label:string;onSelect?:()=>void}){return <button {...props} type="button" className={`ux03-landmark-sign ${className}`} aria-label={label} onClick={onSelect??props.onClick}>{children}</button>}
export function ObjectHotspot({children,label,selected=false,onSelect,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{label:string;selected?:boolean;onSelect?:()=>void}){return <button {...props} type="button" className={`ux03-object-hotspot ${className}`} aria-label={label} aria-pressed={selected} onClick={onSelect??props.onClick}>{children}</button>}
export function AccessibleObjectList({children,label='Đồ vật trong cảnh',className=''}:SlotProps){return <section className={`ux03-accessible-object-list ${className}`} aria-label={label} data-ux03-component="AccessibleObjectList"><h3>{label}</h3><ul>{children}</ul></section>}
export function SceneCaption({children,className=''}:SlotProps){return <figcaption className={`ux03-scene-caption ${className}`} data-ux03-component="SceneCaption">{children}</figcaption>}
export function ObservationMarker({children,count,label='Đã quan sát',className=''}:SlotProps&{count:number}){return <output className={`ux03-observation-marker ${className}`} aria-label={label} data-ux03-component="ObservationMarker">{count} {children}</output>}
export function SceneFallback({children, title='Cảnh chưa tải',className=''}:SlotProps&{title?:string}){return <aside className={`ux03-scene-fallback ${className}`} role="status" data-ux03-component="SceneFallback"><strong>{title}</strong><div>{children}</div></aside>}

export function DialoguePanel({children,label='Lời kể',className=''}:SlotProps){return <aside className={`ux03-dialogue-panel ${className}`} aria-label={label} role="region" data-ux03-component="DialoguePanel">{children}</aside>}
export function SpeakerPortrait({children,src,alt='Chân dung người kể',className=''}:SlotProps&{src?:string;alt?:string}){return <figure className={`ux03-speaker-portrait ${className}`} data-ux03-component="SpeakerPortrait">{src?<img src={src} alt={alt}/>:children}</figure>}
export function SpeakerName({children,className=''}:SlotProps){return <strong className={`ux03-speaker-name ${className}`} data-ux03-component="SpeakerName">{children}</strong>}
export function DialogueText({children,className=''}:SlotProps){return <p className={`ux03-dialogue-text ${className}`} data-ux03-component="DialogueText">{children}</p>}
export function PageIndicator({page,total,className=''}:{page:number;total:number;className?:string}){return <output className={`ux03-page-indicator ${className}`} aria-label={`Trang ${page} trên ${total}`} aria-live="polite">Trang {page}/{total}</output>}
export function VoiceControl({children,label='Đọc lời kể',pressed=false,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{pressed?:boolean}){return <button type="button" className={`ux03-voice-control ${className}`} aria-label={label} aria-pressed={pressed} {...props}>{children}</button>}

export function GameSelector({choices,selected,onSelect,label='Chọn trò chơi',className=''}:{choices:Choice[];selected:string;onSelect:(id:string)=>void;label?:string;className?:string}){return <nav className={`ux03-game-selector ${className}`} aria-label={label}>{choices.map(c=><ChoiceTile key={c.id} label={c.label} selected={selected===c.id} onClick={()=>onSelect(c.id)}>{c.label}</ChoiceTile>)}</nav>}
export function Playfield({children,label='Khu vực trò chơi',className=''}:SlotProps){return <section className={`ux03-playfield ${className}`} aria-label={label} data-ux03-component="Playfield">{children}</section>}
export function MatchTile({children,label,selected=false,onSelect,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{selected?:boolean;onSelect?:()=>void}){return <button {...props} type="button" className={`ux03-match-tile ${selected?'is-selected':''} ${className}`} aria-label={label} aria-pressed={selected} onClick={onSelect??props.onClick}>{children}</button>}
export function MatchConnector({from,to,className=''}:{from:string;to:string;className?:string}){return <svg className={`ux03-match-connector ${className}`} role="img" aria-label={`Kết nối ${from} với ${to}`} viewBox="0 0 120 32"><path d="M8 16H112" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><circle cx="8" cy="16" r="6"/><circle cx="112" cy="16" r="6"/></svg>}
export function SequenceCard({children,position,className=''}:SlotProps&{position:number}){return <li className={`ux03-sequence-card ${className}`} value={position} data-ux03-component="SequenceCard"><span aria-label={`Vị trí ${position}`}>{position}</span>{children}</li>}
export function RouteNode({children,label,selected=false,onSelect,className='',...props}:Omit<ButtonHTMLAttributes<HTMLButtonElement>,'aria-pressed'>&SlotProps&{selected?:boolean;onSelect?:()=>void}){return <button {...props} type="button" className={`ux03-route-node ${className}`} aria-label={label} aria-pressed={selected} onClick={onSelect??props.onClick}>{children}</button>}
export function RecallCard({children,prompt,className=''}:SlotProps&{prompt:string}){return <article className={`ux03-recall-card ${className}`}><p>{prompt}</p><div>{children}</div></article>}

export function RegionFilter({regions,selected,onSelect,label='Lọc theo địa điểm',className=''}:{regions:Choice[];selected:string;onSelect:(id:string)=>void;label?:string;className?:string}){return <fieldset className={`ux03-region-filter ${className}`}><legend>{label}</legend><div>{regions.map(r=><ChoiceTile key={r.id} selected={selected===r.id} onClick={()=>onSelect(r.id)}>{r.label}</ChoiceTile>)}</div></fieldset>}
export function CollectionTile({children,label,seen=false,className=''}:SlotProps&{seen?:boolean}){return <article className={`ux03-collection-tile ${className}`} aria-label={label} data-seen={seen}>{children}<small>{seen?'Đã quan sát':'Chưa ghi vào sổ'}</small></article>}
export function AlbumEmptyState({children='Chưa có hình ảnh trong phiên này.',className=''}:SlotProps){return <section className={`ux03-album-empty-state ${className}`} role="status"><span aria-hidden="true">◇</span><p>{children}</p></section>}
export function JournalEntry({children,place,observedAt,className=''}:SlotProps&{place:string;observedAt?:string}){return <article className={`ux03-journal-entry ${className}`}><header><strong>{place}</strong>{observedAt&&<time>{observedAt}</time>}</header><div>{children}</div></article>}
export function JournalPage({children,page=1,className=''}:SlotProps&{page?:number}){return <article className={`ux03-journal-page ${className}`} aria-label={`Trang nhật ký ${page}`}><header><span aria-hidden="true">📖</span><span>Nhật ký phiên · {page}</span></header>{children}</article>}

export function InlineStatus({children,className=''}:SlotProps){return <output className={`ux03-inline-status ${className}`} aria-live="polite">{children}</output>}
export function ErrorNotice({children,title='Có thể thử lại',className=''}:SlotProps&{title?:string}){return <p className={`ux03-error-notice ${className}`} role="alert"><strong>{title}.</strong> {children}</p>}
export function LoadingNotice({children='Đang tải cảnh…',className=''}:SlotProps){return <p className={`ux03-loading-notice ${className}`} role="status" aria-live="polite"><span aria-hidden="true">◌ </span>{children}</p>}
export function SettingsRow({children,label,checked=false,onChange,className=''}:SlotProps&{checked:boolean;onChange:(checked:boolean)=>void}){const id=useId();return <div className={`ux03-settings-row ${className}`}><label htmlFor={id}>{label??children}</label><input id={id} type="checkbox" checked={checked} onChange={e=>onChange(e.currentTarget.checked)}/></div>}
export function ConfirmationDialog({open,title='Xác nhận thao tác',children,onConfirm,onCancel,className=''}:{open:boolean;title?:string;children:ReactNode;onConfirm:()=>void;onCancel:()=>void;className?:string}){const ref=useRef<HTMLDialogElement>(null),titleId=useId();useEffect(()=>{const dialog=ref.current;if(!dialog)return;if(open&&!dialog.open)dialog.showModal();else if(!open&&dialog.open)dialog.close()},[open]);return <dialog ref={ref} className={`ux03-confirmation-dialog ${className}`} aria-labelledby={titleId} onCancel={e=>{e.preventDefault();onCancel()}}><h2 id={titleId}>{title}</h2><p>{children}</p><div><ActionButton onClick={onCancel}>Hủy</ActionButton><ActionButton onClick={onConfirm}>Xác nhận</ActionButton></div></dialog>}
export function AdultPreviewNotice({children='Bản xem trước dành cho người lớn; chưa phải học liệu phát hành.',className=''}:SlotProps){return <aside className={`ux03-adult-preview-notice ${className}`} aria-label="Thông báo bản xem trước">{children}</aside>}

const choiceFixture:Choice[]=[{id:'early',label:'Lớp 1–2',description:'Quan sát bằng tranh'},{id:'late',label:'Lớp 3–5',description:'Kết nối điều đã thấy'},{id:'secondary',label:'Lớp 6–9',description:'Giải đố theo nhóm'}];
const regionFixture:Choice[]=[{id:'river',label:'Ven sông'},{id:'home',label:'Ở nhà'},{id:'garden',label:'Khu phố'},{id:'school',label:'Đến trường'}];
export function ComponentGallery(){
 const [grade,setGrade]=useState('late'),[game,setGame]=useState('G03'),[region,setRegion]=useState('river'),[voice,setVoice]=useState(false),[dialog,setDialog]=useState(false),[status,setStatus]=useState('Chưa chọn vật.'),[seen,setSeen]=useState(false),[enabled,setEnabled]=useState(true),[chosen,setChosen]=useState('leaf'),[seq,setSeq]=useState('a');
 const demos:Array<[string,ReactNode,string]>=[
 ['ActionButton',<ActionButton data-demo-action onClick={()=>setStatus('Đã bắt đầu lượt khám phá.')}>Bắt đầu khám phá</ActionButton>,'interactive'],
 ['IconButton',<IconButton label="Đánh dấu trang nhật ký" onClick={()=>setStatus('Đã đánh dấu trang nhật ký.')}>☆</IconButton>,'interactive'],
 ['BackControl',<BackControl onClick={()=>setStatus('Quay lại bản đồ thử.')}>Về bản đồ</BackControl>,'interactive'],
 ['TextLink',<TextLink href="#gallery-nav">Xem hợp đồng màn hình</TextLink>,'interactive'],
 ['ToggleControl',<ToggleControl pressed={enabled} onClick={()=>setEnabled(v=>!v)}>Âm thanh tùy chọn</ToggleControl>,'interactive'],
 ['ChoiceTile',<ChoiceTile selected={chosen==='leaf'} onClick={()=>setChosen(chosen==='leaf'?'star':'leaf')}>Bạn Lá · thích quan sát</ChoiceTile>,'interactive'],
 ['GameFrame',<GameFrame><p>Phiên thử khám phá khu vườn.</p></GameFrame>,'static'],
 ['GameHUD',<GameHUD><span>Em An Toàn</span><SceneNavigation><BackControl onClick={()=>setStatus('Trở về màn trước.')}>Trở lại</BackControl><ActionButton onClick={()=>setStatus('Đã mở nhật ký phiên.')}>Nhật ký</ActionButton></SceneNavigation></GameHUD>,'interactive'],
 ['ContextTitle',<ContextTitle><h2>Con đường đến trường</h2><p>Chọn điều em muốn quan sát.</p></ContextTitle>,'static'],
 ['CompanionBadge',<CompanionBadge name="Bạn Sao">✦ Bạn Sao · luôn đồng hành</CompanionBadge>,'static'],
 ['GradeSelector',<GradeSelector choices={choiceFixture} selected={grade} onSelect={setGrade}/>,'interactive'],
 ['CompactMenu',<CompactMenu label="Tùy chọn xem trước"><ActionButton onClick={()=>setStatus('Đã mở trợ giúp thử.')}>Trợ giúp</ActionButton></CompactMenu>,'interactive'],
 ['SceneNavigation',<SceneNavigation><BackControl onClick={()=>setStatus('Về bản đồ.')}>Bản đồ</BackControl><ActionButton onClick={()=>setStatus('Mở nhật ký.')}>Nhật ký</ActionButton></SceneNavigation>,'interactive'],
 ['AspectFitScene',<AspectFitScene><div className="ux03-scene-placeholder">Cảnh công viên · hình giữ đúng tỉ lệ</div></AspectFitScene>,'static'],
 ['LandmarkSign',<LandmarkSign label="Mở vườn ven sông" onClick={()=>setStatus('Đã mở Vườn ven sông.')}>Vườn ven sông</LandmarkSign>,'interactive'],
 ['ObjectHotspot',<ObjectHotspot label="Quan sát ghế đá" selected={seen} onClick={()=>{setSeen(v=>!v);setStatus('Đã cập nhật trạng thái quan sát.')}}>Ghế đá · {seen?'đã quan sát':'chạm để quan sát'}</ObjectHotspot>,'interactive'],
 ['AccessibleObjectList',<AccessibleObjectList><li><ActionButton onClick={()=>setStatus('Đã chọn cây phượng.')}>Cây phượng</ActionButton></li><li><ActionButton onClick={()=>setStatus('Đã chọn ghế đá.')}>Ghế đá</ActionButton></li></AccessibleObjectList>,'interactive'],
 ['SceneCaption',<figure><div className="ux03-scene-placeholder">Vườn cộng đồng</div><SceneCaption>Một góc vườn xanh trong khu phố.</SceneCaption></figure>,'static'],
 ['ObservationMarker',<ObservationMarker count={seen?1:0}>trong phiên</ObservationMarker>,'static'],
 ['SceneFallback',<SceneFallback title="Cảnh minh họa đang chờ">Tên địa điểm và danh sách vẫn dùng được.</SceneFallback>,'static'],
 ['DialoguePanel',<DialoguePanel><SpeakerName>Bạn Sao</SpeakerName><DialogueText>“Mình cùng quan sát những điều quanh sân trường nhé.”</DialogueText><PageIndicator page={1} total={2}/></DialoguePanel>,'static'],
 ['SpeakerPortrait',<SpeakerPortrait><span aria-label="Bạn Sao">✦</span></SpeakerPortrait>,'static'],
 ['SpeakerName',<SpeakerName>An</SpeakerName>,'static'],
 ['DialogueText',<DialogueText>“Em nhìn thấy gì ở khu vườn?”</DialogueText>,'static'],
 ['PageIndicator',<PageIndicator page={1} total={2}/>,'static'],
 ['VoiceControl',<VoiceControl pressed={voice} onClick={()=>setVoice(v=>!v)}>{voice?'Dừng giọng đọc':'Nghe lời kể'}</VoiceControl>,'interactive'],
 ['GameSelector',<GameSelector choices={[{id:'G01',label:'Tìm cặp'},{id:'G03',label:'Nối đồ vật'},{id:'G06',label:'Nhớ tranh'}]} selected={game} onSelect={setGame}/>,'interactive'],
 ['Playfield',<Playfield><MatchTile label="Chiếc lá" selected={seq==='leaf'} onClick={()=>setSeq('leaf')}>Chiếc lá</MatchTile><MatchConnector from="chiếc lá" to="cây xanh"/></Playfield>,'interactive'],
 ['MatchTile',<MatchTile label="Ghép hình chiếc lá" selected={seq==='leaf'} onClick={()=>setSeq('leaf')}>Chiếc lá</MatchTile>,'interactive'],
 ['MatchConnector',<MatchConnector from="chiếc lá" to="cây xanh"/>,'static'],
 ['SequenceCard',<ol><SequenceCard position={1}>Quan sát chiếc lá</SequenceCard><SequenceCard position={2}>Tìm cây cùng loại</SequenceCard></ol>,'static'],
 ['RouteNode',<RouteNode label="Vườn B" selected={seq==='garden'} onClick={()=>setSeq('garden')}>Vườn B</RouteNode>,'interactive'],
 ['RecallCard',<RecallCard prompt="Em đã quan sát vật nào?"><ChoiceTile selected={seq==='leaf'} onClick={()=>setSeq('leaf')}>Chiếc lá</ChoiceTile></RecallCard>,'interactive'],
 ['RegionFilter',<RegionFilter regions={regionFixture} selected={region} onSelect={setRegion}/>,'interactive'],
 ['CollectionTile',<CollectionTile label="Cây phượng" seen={seen}><strong>Cây phượng</strong><p>Khu vườn · mục ghi chép</p></CollectionTile>,'static'],
 ['AlbumEmptyState',<AlbumEmptyState>Chưa có vật nào được ghi lại trong phiên.</AlbumEmptyState>,'static'],
 ['JournalEntry',<JournalEntry place="Sân trường" observedAt="Hôm nay"><p>Đã quan sát bóng cây và ghế đá.</p></JournalEntry>,'static'],
 ['JournalPage',<JournalPage><h3>Điều em đã thấy</h3><p>Một phiên quan sát thử, không phải chứng nhận.</p></JournalPage>,'static'],
 ['InlineStatus',<InlineStatus>{status}</InlineStatus>,'static'],
 ['ErrorNotice',<ErrorNotice>Danh sách vẫn dùng được khi ảnh chưa tải.</ErrorNotice>,'static'],
 ['LoadingNotice',<LoadingNotice>Đang chuẩn bị cảnh minh họa.</LoadingNotice>,'static'],
 ['SettingsRow',<SettingsRow label="Âm thanh tùy chọn" checked={enabled} onChange={setEnabled}/>,'interactive'],
 ['ConfirmationDialog',<><ActionButton onClick={()=>setDialog(true)}>Xóa ghi chép thử</ActionButton><ConfirmationDialog open={dialog} title="Xóa ghi chép trong phiên?" onCancel={()=>setDialog(false)} onConfirm={()=>{setDialog(false);setStatus('Đã xóa ghi chép thử.')}}>Thao tác này chỉ thay đổi ví dụ trên màn hình.</ConfirmationDialog></>,'interactive'],
 ['AdultPreviewNotice',<AdultPreviewNotice>Chỉ dùng để xem giao diện; không phải học liệu đã duyệt.</AdultPreviewNotice>,'static']
 ];
 return <section className="ux03-component-gallery" aria-label="Thư viện component UX03"><h2>Thư viện thành phần giao diện</h2><p>Ví dụ tiếng Việt trung tính. Điều khiển tương tác chỉ cập nhật trạng thái xem trước tại chỗ.</p><div className="ux03-gallery-status" role="status" aria-live="polite">{status}</div><div className="ux03-component-grid">{demos.map(([name,demo,kind])=><article key={name} data-component={name} data-interactive={kind==='interactive'}><h3>{name}</h3><div>{demo}</div></article>)}</div><div id="gallery-nav" className="ux03-gallery-end">Kết thúc thư viện component</div></section>
}
