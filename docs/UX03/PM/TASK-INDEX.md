# UX03 task index

Master [#17](https://github.com/tranngochien89/em-an-toan/issues/17). All 76 unique open issues reconciled from GitHub; acyclic dependency graph verified. Actual independent agent sessions: 0; verified task completions: 0 (new backlog, not prior baseline metrics).

| Phase | Scope | Tasks | Issue range | READY |
|---|---|---:|---|---:|
| HF01 | Premium Art & Visual Design | 10 | #18–#27 | 0 |
| HF02 | Professional Game Asset Production | 12 | #28–#39 | 0 |
| HF03 | Phaser Game Engine | 14 | #40–#53 | 0 |
| HF04 | Redesign Gameplay | 12 | #54–#65 | 0 |
| HF05 | Adventure & Role-playing | 10 | #66–#75 | 0 |
| HF06 | Educational Content Integration | 8 | #76–#83 | 0 |
| HF07 | Quality Assurance & Release Preview | 10 | #84–#93 | 0 |

| Task | Issue | Role | Priority | State | Dependency issues | Human gate |
|---|---|---|---|---|---|---|
| EAT-UX03-HF01.01 — Visual Audit 15 màn hình hiện tại | [#18](https://github.com/tranngochien89/em-an-toan/issues/18) | QA | P0 | REVIEW | — | — |
| EAT-UX03-HF01.02 — Hoàn thiện 15 mockup High-Fidelity độc lập | [#19](https://github.com/tranngochien89/em-an-toan/issues/19) | ART | P0 | WAITING_DEPENDENCY | #18 | — |
| EAT-UX03-HF01.03 — Thiết kế landscape 16:9 | [#20](https://github.com/tranngochien89/em-an-toan/issues/20) | UX | P0 | WAITING_DEPENDENCY | #18 | — |
| EAT-UX03-HF01.04 — Thiết kế portrait dành riêng cho mobile | [#21](https://github.com/tranngochien89/em-an-toan/issues/21) | UX | P0 | WAITING_DEPENDENCY | #20 | — |
| EAT-UX03-HF01.05 — Chuẩn hóa logo và nhận diện game | [#22](https://github.com/tranngochien89/em-an-toan/issues/22) | ART | P0 | WAITING_DEPENDENCY | #18 | — |
| EAT-UX03-HF01.06 — Game HUD Design | [#23](https://github.com/tranngochien89/em-an-toan/issues/23) | UX | P0 | WAITING_DEPENDENCY | #20, #22 | — |
| EAT-UX03-HF01.07 — Dialogue & Storytelling UI | [#24](https://github.com/tranngochien89/em-an-toan/issues/24) | UX | P0 | WAITING_DEPENDENCY | #20, #22 | — |
| EAT-UX03-HF01.08 — Navigation & Transition Design | [#25](https://github.com/tranngochien89/em-an-toan/issues/25) | UX | P1 | WAITING_DEPENDENCY | #21, #23 | — |
| EAT-UX03-HF01.09 — Design System 40+ components | [#26](https://github.com/tranngochien89/em-an-toan/issues/26) | UX | P0 | WAITING_DEPENDENCY | #23, #24, #25 | — |
| EAT-UX03-HF01.10 — Visual Design Freeze | [#27](https://github.com/tranngochien89/em-an-toan/issues/27) | PM | P0 | WAITING_DEPENDENCY | #19, #21, #26 | Required |
| EAT-UX03-HF02.01 — Character Bible hoàn chỉnh | [#28](https://github.com/tranngochien89/em-an-toan/issues/28) | ART | P0 | WAITING_DEPENDENCY | #22 | — |
| EAT-UX03-HF02.02 — Bộ 8–12 nhân vật | [#29](https://github.com/tranngochien89/em-an-toan/issues/29) | ART | P0 | WAITING_DEPENDENCY | #28, #27 | — |
| EAT-UX03-HF02.03 — Biểu cảm và tư thế nhân vật | [#30](https://github.com/tranngochien89/em-an-toan/issues/30) | ART | P0 | WAITING_DEPENDENCY | #29 | — |
| EAT-UX03-HF02.04 — Character Sprite Sheets | [#31](https://github.com/tranngochien89/em-an-toan/issues/31) | ASSET | P0 | WAITING_DEPENDENCY | #30 | — |
| EAT-UX03-HF02.05 — 12–16 tranh môi trường | [#32](https://github.com/tranngochien89/em-an-toan/issues/32) | ART | P0 | WAITING_DEPENDENCY | #27 | — |
| EAT-UX03-HF02.06 — 60+ vật thể tương tác | [#33](https://github.com/tranngochien89/em-an-toan/issues/33) | ART | P0 | WAITING_DEPENDENCY | #27 | — |
| EAT-UX03-HF02.07 — 30+ sticker và vật phẩm lưu niệm | [#34](https://github.com/tranngochien89/em-an-toan/issues/34) | ART | P1 | WAITING_DEPENDENCY | #33 | — |
| EAT-UX03-HF02.08 — 40+ Game UI Assets | [#35](https://github.com/tranngochien89/em-an-toan/issues/35) | ASSET | P0 | WAITING_DEPENDENCY | #26, #27 | — |
| EAT-UX03-HF02.09 — 15+ Visual Effects | [#36](https://github.com/tranngochien89/em-an-toan/issues/36) | ART | P1 | WAITING_DEPENDENCY | #31 | — |
| EAT-UX03-HF02.10 — Texture Atlas & Sprite Packing | [#37](https://github.com/tranngochien89/em-an-toan/issues/37) | ASSET | P0 | WAITING_DEPENDENCY | #31, #32, #33, #34, #35, #36 | — |
| EAT-UX03-HF02.11 — Asset Registry V2 | [#38](https://github.com/tranngochien89/em-an-toan/issues/38) | ASSET | P0 | WAITING_DEPENDENCY | #37 | — |
| EAT-UX03-HF02.12 — Asset Showcase V2 | [#39](https://github.com/tranngochien89/em-an-toan/issues/39) | UX | P0 | WAITING_DEPENDENCY | #38 | — |
| EAT-UX03-HF03.01 — Game Scene Manager | [#40](https://github.com/tranngochien89/em-an-toan/issues/40) | ARCH | P0 | WAITING_DEPENDENCY | #27 | — |
| EAT-UX03-HF03.02 — Game EventBus | [#41](https://github.com/tranngochien89/em-an-toan/issues/41) | ARCH | P0 | WAITING_DEPENDENCY | #40 | — |
| EAT-UX03-HF03.03 — Game State Store | [#42](https://github.com/tranngochien89/em-an-toan/issues/42) | ARCH | P0 | WAITING_DEPENDENCY | #41 | — |
| EAT-UX03-HF03.04 — Asset Preloader | [#43](https://github.com/tranngochien89/em-an-toan/issues/43) | PHASER | P0 | WAITING_DEPENDENCY | #38, #40 | — |
| EAT-UX03-HF03.05 — World Map Engine | [#44](https://github.com/tranngochien89/em-an-toan/issues/44) | PHASER | P0 | WAITING_DEPENDENCY | #42, #43 | — |
| EAT-UX03-HF03.06 — Character Animation Controller | [#45](https://github.com/tranngochien89/em-an-toan/issues/45) | PHASER | P0 | WAITING_DEPENDENCY | #31, #43 | — |
| EAT-UX03-HF03.07 — Camera & Scene Transition | [#46](https://github.com/tranngochien89/em-an-toan/issues/46) | PHASER | P0 | WAITING_DEPENDENCY | #44 | — |
| EAT-UX03-HF03.08 — Interactive Object Manager | [#47](https://github.com/tranngochien89/em-an-toan/issues/47) | PHASER | P0 | WAITING_DEPENDENCY | #42, #43 | — |
| EAT-UX03-HF03.09 — Multi-layer Environment | [#48](https://github.com/tranngochien89/em-an-toan/issues/48) | PHASER | P0 | WAITING_DEPENDENCY | #32, #43 | — |
| EAT-UX03-HF03.10 — Parallax Background | [#49](https://github.com/tranngochien89/em-an-toan/issues/49) | PHASER | P1 | WAITING_DEPENDENCY | #48 | — |
| EAT-UX03-HF03.11 — Particle & VFX Engine | [#50](https://github.com/tranngochien89/em-an-toan/issues/50) | PHASER | P1 | WAITING_DEPENDENCY | #36, #48 | — |
| EAT-UX03-HF03.12 — Audio Manager | [#51](https://github.com/tranngochien89/em-an-toan/issues/51) | PHASER | P1 | WAITING_DEPENDENCY | #41 | — |
| EAT-UX03-HF03.13 — Responsive Game Viewport | [#52](https://github.com/tranngochien89/em-an-toan/issues/52) | UX | P0 | WAITING_DEPENDENCY | #44, #47, #48 | — |
| EAT-UX03-HF03.14 — Memory & Performance Optimization | [#53](https://github.com/tranngochien89/em-an-toan/issues/53) | QA | P0 | WAITING_DEPENDENCY | #45, #46, #49, #50, #51, #52 | — |
| EAT-UX03-HF04.01 — G01 — Interactive Story Adventure | [#54](https://github.com/tranngochien89/em-an-toan/issues/54) | GAME | P0 | WAITING_DEPENDENCY | #47, #48, #52 | — |
| EAT-UX03-HF04.02 — G02 — Hidden Object Discovery | [#55](https://github.com/tranngochien89/em-an-toan/issues/55) | GAME | P0 | WAITING_DEPENDENCY | #47, #48, #52 | — |
| EAT-UX03-HF04.03 — G03 — Matching Puzzle | [#56](https://github.com/tranngochien89/em-an-toan/issues/56) | GAME | P0 | WAITING_DEPENDENCY | #47, #52 | — |
| EAT-UX03-HF04.04 — G04 — Sequence Puzzle | [#57](https://github.com/tranngochien89/em-an-toan/issues/57) | GAME | P0 | WAITING_DEPENDENCY | #47, #52 | — |
| EAT-UX03-HF04.05 — G05 — Route Exploration | [#58](https://github.com/tranngochien89/em-an-toan/issues/58) | GAME | P0 | WAITING_DEPENDENCY | #44, #47, #52 | — |
| EAT-UX03-HF04.06 — G06 — Memory & Recall | [#59](https://github.com/tranngochien89/em-an-toan/issues/59) | GAME | P0 | WAITING_DEPENDENCY | #47, #52 | — |
| EAT-UX03-HF04.07 — Gameplay cho lớp 1–2 | [#60](https://github.com/tranngochien89/em-an-toan/issues/60) | UX | P0 | WAITING_DEPENDENCY | #54, #55, #56, #57, #58, #59 | — |
| EAT-UX03-HF04.08 — Gameplay cho lớp 3–5 | [#61](https://github.com/tranngochien89/em-an-toan/issues/61) | UX | P0 | WAITING_DEPENDENCY | #54, #55, #56, #57, #58, #59 | — |
| EAT-UX03-HF04.09 — Gameplay cho lớp 6–9 | [#62](https://github.com/tranngochien89/em-an-toan/issues/62) | UX | P0 | WAITING_DEPENDENCY | #54, #55, #56, #57, #58, #59 | — |
| EAT-UX03-HF04.10 — Feedback Animation | [#63](https://github.com/tranngochien89/em-an-toan/issues/63) | PHASER | P1 | WAITING_DEPENDENCY | #54, #55, #56, #57, #58, #59, #50 | — |
| EAT-UX03-HF04.11 — Tutorial Engine | [#64](https://github.com/tranngochien89/em-an-toan/issues/64) | GAME | P0 | WAITING_DEPENDENCY | #60, #61, #62 | — |
| EAT-UX03-HF04.12 — Gameplay Accessibility | [#65](https://github.com/tranngochien89/em-an-toan/issues/65) | QA | P0 | WAITING_DEPENDENCY | #60, #61, #62, #63, #64 | — |
| EAT-UX03-HF05.01 — Character Selection | [#66](https://github.com/tranngochien89/em-an-toan/issues/66) | UX | P0 | WAITING_DEPENDENCY | #29, #42 | — |
| EAT-UX03-HF05.02 — Character Customization | [#67](https://github.com/tranngochien89/em-an-toan/issues/67) | GAME | P1 | WAITING_DEPENDENCY | #66, #31 | — |
| EAT-UX03-HF05.03 — NPC Dialogue System | [#68](https://github.com/tranngochien89/em-an-toan/issues/68) | GAME | P0 | WAITING_DEPENDENCY | #41, #45, #24 | — |
| EAT-UX03-HF05.04 — Interactive Storytelling | [#69](https://github.com/tranngochien89/em-an-toan/issues/69) | GAME | P0 | WAITING_DEPENDENCY | #68, #54 | — |
| EAT-UX03-HF05.05 — Adventure Mission System | [#70](https://github.com/tranngochien89/em-an-toan/issues/70) | GAME | P0 | WAITING_DEPENDENCY | #69, #65 | — |
| EAT-UX03-HF05.06 — Exploration Collection | [#71](https://github.com/tranngochien89/em-an-toan/issues/71) | GAME | P0 | WAITING_DEPENDENCY | #70, #34 | — |
| EAT-UX03-HF05.07 — Sticker Album | [#72](https://github.com/tranngochien89/em-an-toan/issues/72) | UX | P1 | WAITING_DEPENDENCY | #71 | — |
| EAT-UX03-HF05.08 — Adventure Journal V2 | [#73](https://github.com/tranngochien89/em-an-toan/issues/73) | UX | P0 | WAITING_DEPENDENCY | #70, #71 | — |
| EAT-UX03-HF05.09 — Discovery Milestones | [#74](https://github.com/tranngochien89/em-an-toan/issues/74) | GAME | P1 | WAITING_DEPENDENCY | #71 | — |
| EAT-UX03-HF05.10 — Local Progress Management | [#75](https://github.com/tranngochien89/em-an-toan/issues/75) | PRIVACY | P0 | WAITING_DEPENDENCY | #72, #73, #74 | — |
| EAT-UX03-HF06.01 — Tích hợp bộ đọc 60 tình huống dự thảo trong môi trường duyệt riêng | [#76](https://github.com/tranngochien89/em-an-toan/issues/76) | CONTENT | P0 | REVIEW | — | — |
| EAT-UX03-HF06.02 — Interactive Scenario Builder | [#77](https://github.com/tranngochien89/em-an-toan/issues/77) | CONTENT | P0 | WAITING_DEPENDENCY | #76, #70 | — |
| EAT-UX03-HF06.03 — Quản lý hội thoại | [#78](https://github.com/tranngochien89/em-an-toan/issues/78) | CONTENT | P0 | WAITING_DEPENDENCY | #77, #68 | — |
| EAT-UX03-HF06.04 — Quản lý lời dẫn tiếng Việt | [#79](https://github.com/tranngochien89/em-an-toan/issues/79) | CONTENT | P0 | WAITING_DEPENDENCY | #77 | — |
| EAT-UX03-HF06.05 — Gắn asset với tình huống | [#80](https://github.com/tranngochien89/em-an-toan/issues/80) | CONTENT | P0 | WAITING_DEPENDENCY | #38, #77 | — |
| EAT-UX03-HF06.06 — Content Review Showcase | [#81](https://github.com/tranngochien89/em-an-toan/issues/81) | CONTENT | P0 | WAITING_DEPENDENCY | #78, #79, #80 | — |
| EAT-UX03-HF06.07 — Quy trình nghiệm thu chuyên môn | [#82](https://github.com/tranngochien89/em-an-toan/issues/82) | EDU | P0 | WAITING_DEPENDENCY | #81 | Required |
| EAT-UX03-HF06.08 — Kiểm tra độ phù hợp theo độ tuổi | [#83](https://github.com/tranngochien89/em-an-toan/issues/83) | EDU | P0 | WAITING_DEPENDENCY | #81 | Required |
| EAT-UX03-HF07.01 — Full Functional Regression | [#84](https://github.com/tranngochien89/em-an-toan/issues/84) | QA | P0 | WAITING_DEPENDENCY | #65, #75, #81 | — |
| EAT-UX03-HF07.02 — Full Visual Regression | [#85](https://github.com/tranngochien89/em-an-toan/issues/85) | QA | P0 | WAITING_DEPENDENCY | #27, #39, #84 | — |
| EAT-UX03-HF07.03 — Mobile / Tablet / Desktop QA | [#86](https://github.com/tranngochien89/em-an-toan/issues/86) | QA | P0 | WAITING_DEPENDENCY | #84 | — |
| EAT-UX03-HF07.04 — Android / iOS Device QA | [#87](https://github.com/tranngochien89/em-an-toan/issues/87) | QA | P0 | WAITING_DEPENDENCY | #86 | Required |
| EAT-UX03-HF07.05 — Accessibility Audit | [#88](https://github.com/tranngochien89/em-an-toan/issues/88) | QA | P0 | WAITING_DEPENDENCY | #65, #86 | Required |
| EAT-UX03-HF07.06 — Performance Benchmark | [#89](https://github.com/tranngochien89/em-an-toan/issues/89) | QA | P0 | WAITING_DEPENDENCY | #53, #84 | — |
| EAT-UX03-HF07.07 — Offline & PWA QA | [#90](https://github.com/tranngochien89/em-an-toan/issues/90) | QA | P0 | WAITING_DEPENDENCY | #75, #84 | — |
| EAT-UX03-HF07.08 — Asset Rights Audit | [#91](https://github.com/tranngochien89/em-an-toan/issues/91) | EDU | P0 | WAITING_DEPENDENCY | #39 | Required |
| EAT-UX03-HF07.09 — Game Showcase hoàn chỉnh | [#92](https://github.com/tranngochien89/em-an-toan/issues/92) | UX | P0 | WAITING_DEPENDENCY | #85, #86, #89, #90 | — |
| EAT-UX03-HF07.10 — Merge & Deployment Preview | [#93](https://github.com/tranngochien89/em-an-toan/issues/93) | RELEASE | P0 | WAITING_DEPENDENCY | #84, #85, #86, #87, #88, #89, #90, #91, #92 | Required |

See [agent handoff](AGENT-HANDOFF.md) for execution and evidence rules. Owner/independent reviewer decisions, actual device checks and rights/content approval must not be fabricated. No automatic deployment.
