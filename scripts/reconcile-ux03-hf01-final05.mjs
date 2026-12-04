import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const finalCi = {runId: 47240757931, url: 'https://github.com/tranngochien89/em-an-toan/actions/runs/47240757931', candidate: '344f81a827711626672b51c819fcf7a9208793ef', conclusion: 'success'};
const taskPath = path.join(root, 'docs/UX03/PM/TASK-REGISTRY.json');
const registry = JSON.parse(await fs.readFile(taskPath, 'utf8'));
const tasks = registry.tasks;

for (const id of ['EAT-UX03-HF01.04', 'EAT-UX03-HF01.06', 'EAT-UX03-HF01.07', 'EAT-UX03-HF01.08', 'EAT-UX03-HF01.09']) {
  const task = tasks.find((item) => item.id === id);
  if (!task) throw new Error(`Registry task missing: ${id}`);
  task.status = 'PROVISIONAL_PASS';
  task.provisionalAcceptance = {
    candidate: finalCi.candidate,
    ciRun: finalCi.runId,
    ciConclusion: finalCi.conclusion,
    evidencePath: 'docs/UX03/PM/evidence/EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json',
    scope: `${id} corrective deliverables verified locally and on the exact source candidate CI; owner/phase review and external rights, education, safeguarding, accessibility/device approvals remain separate.`,
    decision: 'technical-only',
    phaseReviewPending: true,
  };
  for (const entry of task.evidence ?? []) {
    if (entry.kind === 'fix01-fix04-local-correction-verification') {
      entry.localStatus = 'PASS';
      entry.exactCi = {runId: finalCi.runId, url: finalCi.url, candidate: finalCi.candidate, conclusion: finalCi.conclusion};
      entry.candidate = finalCi.candidate;
    }
  }
}

const freezeTask = tasks.find((item) => item.id === 'EAT-UX03-HF01.10');
if (!freezeTask || freezeTask.status !== 'EXTERNAL_GATE') throw new Error('HF01.10 must remain an external gate');
freezeTask.evidence ??= [];
freezeTask.evidence = freezeTask.evidence.filter((entry) => entry.kind !== 'HF01-FINAL05-review-packet-prepared');
freezeTask.evidence.push({
  kind: 'HF01-FINAL05-review-packet-prepared',
  candidate: finalCi.candidate,
  ciRun: finalCi.runId,
  ciConclusion: finalCi.conclusion,
  evidence: [
    'docs/UX03/design-review/HF01.10/HF01-CLOSE-ACCEPTANCE.md',
    'docs/UX03/design-review/HF01.10/FINAL-VISUAL-REVIEW.md',
    'docs/UX03/design-review/HF01.10/SCREENSHOT-INDEX.md',
    'docs/UX03/design-review/HF01.10/REVIEW-CHECKLIST.md',
    'docs/UX03/design-review/HF01.09/index.html',
    'docs/UX03/design-review/HF01.09/asset-inventory.json',
  ],
  componentCount: 44,
  runtimeIntegrated: 15,
  interactiveSpecimens: 22,
  semanticStaticSpecimens: 22,
  portraitScreens: 15,
  landscapeScreens: 15,
  trackedVisualAssets: 117,
  hf01VisualAssets: 48,
  licenseClearedCount: 0,
  ownerDecision: 'PENDING_OWNER_APPROVAL',
  releaseStatus: 'HOLD',
});

await fs.writeFile(taskPath, `${JSON.stringify(registry, null, 2)}\n`);

const freezePath = path.join(root, 'docs/UX03/design-review/HF01.10/freeze-candidate.json');
const freeze = JSON.parse(await fs.readFile(freezePath, 'utf8'));
freeze.candidateSha = finalCi.candidate;
freeze.ciRunId = finalCi.runId;
freeze.decision = 'PENDING_OWNER_APPROVAL';
freeze.approvedBy = null;
freeze.approvedAt = null;
freeze.approvalEvidence = null;
freeze.releaseStatus = 'HOLD';
freeze.approvedCatalogCount = 0;
await fs.writeFile(freezePath, `${JSON.stringify(freeze, null, 2)}\n`);

const reportPath = path.join(root, 'docs/UX03/PM/evidence/EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json');
const report = JSON.parse(await fs.readFile(reportPath, 'utf8'));
report.status = 'PASS_EXACT_CI';
report.candidateSha = finalCi.candidate;
report.exactCi = finalCi;
report.final05 = {
  status: 'LOCAL_PACKET_PASS',
  designSystemCandidate: 'docs/UX03/design-review/HF01.09/DESIGN-SYSTEM.md',
  componentCatalog: 'docs/UX03/design-review/HF01.09/COMPONENT-CATALOG.md',
  designTokens: 'docs/UX03/design-review/HF01.09/DESIGN-TOKENS.json',
  usageGuidelines: 'docs/UX03/design-review/HF01.09/USAGE-GUIDELINES.md',
  offlineShowcase: 'docs/UX03/design-review/HF01.09/index.html',
  offlineShowcaseVerification: 'docs/UX03/PM/evidence/EAT-UX03-HF01-FINAL05-TEST-REPORT.json',
  screenshotIndex: 'docs/UX03/design-review/HF01.10/SCREENSHOT-INDEX.md',
  assetInventory: 'docs/UX03/design-review/HF01.09/asset-inventory.json',
  reviewChecklist: 'docs/UX03/design-review/HF01.10/REVIEW-CHECKLIST.md',
  humanApproval: 'PENDING_OWNER_APPROVAL',
  releaseGate: 'HOLD',
};
await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);

console.log(JSON.stringify({status: 'PASS', provisionalTasks: ['EAT-UX03-HF01.04', 'EAT-UX03-HF01.06', 'EAT-UX03-HF01.07', 'EAT-UX03-HF01.08', 'EAT-UX03-HF01.09'], externalGate: 'EAT-UX03-HF01.10', exactCi: finalCi.runId, ownerApproval: freeze.decision, releaseGate: freeze.releaseStatus}));
