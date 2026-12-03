# R05 — Integrated product acceptance plan

Status: technical candidate tested; product / child release HOLD. No real child trial. Scope: desktop/mobile Chromium automation, 3 grade bands, 4 topics, 6 neutral mechanisms, local authoring, 60 draft records/art concepts, optional API/MariaDB, approved-only G01 offline reader. No approved lesson, no real-device/manual WCAG or final art/audio approval.

## Observed technical evidence
| Phase / SHA | CI run | Observed outcome |
|---|---|---|
| R03.03B–D f886f95 | [47006262152](https://github.com/tranngochien89/em-an-toan/actions/runs/47006262152) | 3/3 jobs PASS; unit/integration 21/21; dev E2E 14 pass + 2 skips; export 16/16 |
| R03.04 f149be4 | [47006939168](https://github.com/tranngochien89/em-an-toan/actions/runs/47006939168) | 3/3 jobs PASS |
| R03.05 fb55f6c | [47007146427](https://github.com/tranngochien89/em-an-toan/actions/runs/47007146427) | 3/3 jobs PASS; unit/integration 26/26; dev 14 pass + 4 export-only skips; export 18/18; gzip initial linked bytes 195230, offline shell 19454 bytes, empty pack 44 bytes |
| R04 art candidate 71ad77e | [47007413294](https://github.com/tranngochien89/em-an-toan/actions/runs/47007413294) | 3/3 jobs PASS; reproducible 60 concept SVGs |
| TypeORM 1.1.3 experiment | [PR #13](https://github.com/tranngochien89/em-an-toan/pull/13) | Candidate resolution and compatibility CI; do not assume patched until exact locked rerun |

## Manual matrix before release
| Area | Test | Acceptance |
|---|---|---|
| Content | [60-ID matrix](SCENARIO-ACCEPTANCE-MATRIX.csv); each source, option, feedback, age, condition, transfer, revision | Expert, pedagogy/safeguarding and rights reviewers independent of author; all applicable reviews documented |
| Visual | Portrait/landscape 360,390,768,1024,1440px; low-end Android, iOS Safari, desktop | No overflow/hidden controls; contrast and touch; age-appropriate art, no misleading risk depiction |
| Interaction | 6 reviewed lesson adapters; wrong/retry, stop, keyboard alternatives, drag/drop, reduced motion | No traps, timers or unsafe reward; all approved payloads supported |
| Accessibility | Keyboard, screen reader, focus, zoom 200%, non-color cues, audio transcript | Document manual and automated findings; target WCAG 2.2 AA, do not claim compliance until audit |
| Privacy | Browser network/storage, actual hosting logs, external links, CSP, permissions, reset | No child identifiers, analytics, chat, remote TTS or data transfer; hosting log policy reviewed |
| Offline | Approved nonempty G01 fixture/release pack, expiry, revoked/new manifest, reload, clock/quota failures, deletion | Fail closed; disclose offline revocation limits; expand other adapters before claiming all lessons offline |
| Database | Fresh isolated MariaDB schema, rollback/reapply, read-only runtime, backup/restore drill if production API enabled | No production operations by automated QA; review migration/version compatibility |
| Pilot | Adult review, consent and supervised child evaluation | No unapproved content, no real emergency simulation or personal disclosures |
| Release | Exact candidate CI, dependency triage, rights/licensing, P0/P1 zero open, rollback | Owner/maintainer approval; no auto merge/deploy |

Severity: P0 unsafe advice, exposed child data or bypass of release controls: stop/withdraw; P1 serious defects: block release; P2/P3 track. Record case ID, expected/observed, device and exact SHA, no child identifiers or sensitive content in public issues. Automated green CI does not establish education effectiveness, security certification or human approval.

Integration repair: run #47007853892 failed on newly added preflight test (await in a non-async test callback). Fixed in subsequent locked candidate; no previous failure concealed. TypeORM resolution experiment #47007604538 3/3 PASS, audit zero findings. Exact lock hash verified and included; final strict CI pending. Release preflight output is now captured in CI (HOLD remains expected, not a technical failure). See [dependency evidence](../R03/TYPEORM1-UPGRADE-CANDIDATE.md).

## Follow-up candidate
HF01 correction CI #47009690599 PASS. New rich runtime v2 enables G02–G06 validated data and online/offline text/card reader; 60 draft mappings and local review packets. All 60 have questions but no accepted content. Exact integrated CI required before claiming automated acceptance. Nonempty offline browser regression uses synthetic interception only, not actual approved lessons. Review source gaps and quality/rights/age of each mapping; manual audits and supervised pilot still blocked.
