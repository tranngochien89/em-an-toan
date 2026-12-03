const fields=['ownerAuthorizationRef','licenseRef','expertReviewSummaryRef','pedagogyReviewSummaryRef','rightsReviewSummaryRef','adapterAcceptanceRef','manualAccessibilityRef','realDeviceQARef','privacyHostingReviewRef','securityAuditRef','pilotReportRef','pilotCorrectionsRef','rollbackPlanRef','maintainerReleaseApprovalRef'];
const nonempty=x=>typeof x==='string'&&x.trim().length>=8;
export function assessRelease({catalog,expectedIds,evidence,licenseFiles}){
 const checks=[];
 const check=(name,ok,detail)=>checks.push({name,status:ok?'STRUCTURE_OK':'HOLD',detail});
 const rows=Array.isArray(catalog?.scenarios)?catalog.scenarios:[];
 const ids=rows.map(s=>s?.id);
 check('Official catalog',catalog?.schemaVersion===1&&expectedIds.length===60&&new Set(expectedIds).size===60&&rows.length===60&&new Set(ids).size===60&&expectedIds.every(id=>ids.includes(id))&&rows.every(s=>s?.status==='published'),'60 unique original IDs; current count '+rows.length);
 check('Three-role evidence and human release gate',evidence?.version==='1.0.0'&&evidence?.status==='reviewed'&&/^[a-f0-9]{40}$/.test(evidence?.technicalCommit||'')&&fields.every(k=>nonempty(evidence[k])),'Evidence pointers must be real and verified by maintainer; this check cannot authenticate them.');
 check('License and attribution files',licenseFiles.every(f=>f.present),licenseFiles.filter(f=>!f.present).map(f=>f.path).join(', ')||'Files present, rights still require manual review');
 return {status:checks.every(c=>c.status==='STRUCTURE_OK')?'READY_FOR_MANUAL_REVIEW':'HOLD',checks,automaticDeployAllowed:false};
}
