# HF02–HF08 implementation roadmap

This is sequencing guidance; task registry IDs, dependencies and gate statuses remain authoritative. Do not promote waiting tasks or begin production art/content before the applicable rights, education, safeguarding and owner gates.

## Recommended sequence

1. **HF02 — Educational Content System (priority):** begin with its eligible READY registry task after the owner accepts HF01 freeze. Define schema, authoring/validation workflow, versioning, locale/grade taxonomy, review states, provenance, and fail-closed publication. Keep draft records inaccessible from public routes and PWA. The current registry's first asset task is HF02.01 Character Bible; resolve phase/task order with the coordinator before assigning it because the requested content-system priority is a planning recommendation, not a registry mutation.
2. **HF02 — Mini Game Engine contracts (priority discovery/design):** establish game adapter/data contracts alongside content modeling, without starting dependent implementation prematurely. Keep canonical rules and curriculum mapping separately reviewed and testable. Actual engine construction belongs to HF03 and game implementations to HF04.
3. **HF02 assets:** HF02.01–.12 (Character Bible; 8–12 characters; expressions/poses; sprite sheets; 12–16 environments; 60+ objects; 30+ stickers; 40+ game UI assets; 15+ VFX; atlas packing; Asset Registry V2; Asset Showcase V2). Capture source, license, consent, derivative rights and approved use before import/publish.
4. **HF03 engine:** HF03.01–.14: scene manager, event bus, state store, preloader, map, animation, transitions, object manager, layered environment, parallax, VFX, audio, responsive viewport and performance. Validate keyboard/touch alternatives, reduced motion, local-only progress, reset and resource cleanup.
5. **HF04 games:** HF04.01–.06 G01–G06; then grade adaptations .07–.09, feedback .10, tutorial .11 and accessibility .12. Each game needs independent rules, content mapping and educational/safety review; never reward speed or unsafe reenactment.
6. **HF05 journey/storytelling:** character selection/customization, NPC dialogue, interactive storytelling, missions, exploration collection and sticker album (.01–.07). Story is content data subject to the same review/publish gate.
7. **HF06 learning content/review:** authoring and expert assessment, evidence, approvals and localization. Do not mark any lesson approved without named independent reviewer and recorded evidence.
8. **HF07–HF08:** follow actual registry tasks for quality assurance and controlled release. Run full-device, accessibility, privacy, security, content-rights and live-artifact checks against exact immutable source/artifact SHAs before any release decision.

## Governance checkpoints

- HF01 owner visual freeze and asset rights disposition before production asset approval.
- Educational specialist and safeguarding review before any learner-facing lesson or game content ships.
- Maintain the current 76 task IDs; coordinator reconciles roadmap recommendations with the registry DAG and owner priorities.
- No schedule, owner assignment, production release, or gate approval is inferred by this roadmap.
