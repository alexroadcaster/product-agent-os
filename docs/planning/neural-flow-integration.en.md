# Integrating Neural Flow into Product-Agent OS

Source status: Proposed / task_matrix_plan_v1 / 2026-12-30 Europe/Moscow.

[Research](../ai/neural-flow.en.md) · [Community cases](../insights/neural-flow.en.md) · [Tasks and dependencies](neural-flow-integration.en.json) · [Catalog](index.en.md)

Stage 0 is implemented locally with synthetic inputs. 03–25 are in progress with local checks. Model effects remain unmeasured. Paid trials, external tools, human studies, publication and changes to PMETH-25 require separate decisions. The product manager owns the queue. JSON owns status and edges, cards below own detail. Numbers are IDs and independent branches can be decided separately. A dependency requires its predecessor’s evaluation result, including a negative one. A missing result keeps dependent conclusions open.

**Cheapest test.** After 01–02, use one synthetic startup-speed versus map-availability decision with a person and an agent. Compare current framing with explicit intent (03). On a fresh copy change the decision and test resumption (09–10). Separately assess the open question (04–05). If all variants recover state and support explanation equally well, defer complexity until a reproducible failure. This pilot checks the setup and direction only.

## Protocol M. Model effects

1. **Unit** — task at fixed revision × model × route × budget × repeat. Use at least two available frontier families for cross-family claims. Candidates in the evidence are GPT-6.2 Sol for continuity with PMETH-24 and Claude Opus 4.8 for comparison with REM, subject to approved access. Availability is unknown. With one model restrict claims to it. Rebaseline after a version shift. When harness and model both change, report a system comparison.
2. **A** is current PAOS with mandatory rules and authority intact. **B** changes one factor per card. Vary native memory only as its own approved condition in an isolated profile. Missing telemetry is unknown. Hold files, tools, unrelated prompts, load, cache, effective effort and limits equal where controllable. Label unsupported parameters. Use fresh copies, blocked AB/BA randomization and repeated runs. Blind evaluators to arm and other outputs.
3. **Before running**, register a primary endpoint per comparison, minimum useful effect, noninferiority margin, time and spend caps, repeats and stopping rule. Derive these from baseline variability, error cost and owner choice. Size by expected discordance and power. Without agreed values report exploratory evidence only. Never tune on holdout. Stratify simple edits, architecture, mixed documents, resumption, cross-project transfer and constraint shifts.
4. **Receipt** includes pair ID, input and output digests, observed model, route and effort, mechanism version, supplied references, selection reason, actual use, checks and observer. Keep rejected attempts, route substitutions and setup failures separate. No delivery proof means no attribution. Analyze by assigned arm and count feature failures as failures. Delivered-only estimates are diagnostic. Exclude secrets and private chats. T spans submission to acceptance including setup, retries and checks. Track active human minutes separately. Cost = total attempts, critics, setup and index expense / accepted tasks. With zero successes, report the total cost and no ratio. Never zero-fill missing prices or cache data.
5. **Decide per cell.** Report both pass, B only, A only, both fail. Quality Δ = (B only − A only) / valid pairs. Use exact McNemar for independent pairs. For repeats, use paired 95% intervals clustered by repository and task, median and p95 latency. Too few independent clusters means descriptive results only. Apply Holm correction within each registered family. Select only if the interval supports meaningful benefit and guardrails hold. Disable on demonstrated harm. Keep the simple route if meaningful gain is ruled out. Otherwise label `insufficient_evidence`. Authority violation, disclosure or false acceptance stops the affected arm. No pooled lift overrides harm to a model.

## Protocol H. Human agency

Before prompting, collect the participant’s own choice and rationale. After discussion hide the answer and ask for the goal, affected user, constraint, rejected alternative, risk and a fact that would change their choice. Then present a different task with a changed condition without AI. Two independent raters mark each dimension supported, wrong or missing against a hidden reference. Preserve disagreement before adjudication. Balance order and never give a person the same case twice. Compare with ordinary dialogue and unaided work. Measure transfer, adoption of wrong advice, excess questions, active time, opt-outs and voluntary reuse. Separate satisfaction and code quality. Without consent test only fixtures and rubric.

## Compatibility and rollback

Use project and model-version switches. A snapshot carries projectId, taskId, taskSpecRevision, sourceRevision, authorityEpoch, decision and receipt references, pending work, superseded options, coverage, byte cap and schema version. Build in the local service and recheck revisions before delivery. On incompatibility disable enrichment and report partial coverage. Unknown authority or intent blocks consequential action. Saved decisions cannot grant permissions. Store derived records separately with scope, expiry, revocation and migration on a copy. Roll back the flag, exclude derived records from retrieval and preserve decisions, receipts and original route. Verify A/B/A. Service paths are relative to `apps/local-service/src/` and Python modules to `plugins/product-agent-os/scripts/product_agent_os/`.

**NF-25 decision on 2026-12-30.** Keep defaults. Run `node tests/web/neural-flow-composition.mts` from the repository root to emit JSON across two protocol M candidates, six classes and 22 mechanisms NF-03–24. All 264 rows have `insufficient_evidence`. Cost, human time and acceptance are unknown. Before paired trials, record the available route, budgets, thresholds and owner authorization. Start with NF-03 on a simple edit and NF-09–10 on resumption after a changed decision. Assess independent human reasoning separately under H.

**Verified rollback.** In calendar and reader the sequence was baseline → goal → goal with memory → memory only → goal only → baseline. Goal was the minimal technical example. Remove the `taskGoalTrial` and `memory` selections, read the snapshot again with the same `decisionIds`, then compare original context, App route, checks, decision and revision. Preserve the decision and journal. On drift stop comparison and retain the reason. This exercise covers local functions and SQLite. Other combinations, delivery to a real model and human acceptance remain open.

## Delivery stages

Each stage ends with a decision on its components. P0 tests core hypotheses and risks. P1 evaluates mechanisms once a need is established. P2 optimizes supported cases. M and L denote scope, not delivery commitments. Each ID links to its card.

| Stage | Priority | Tasks |
|---|---|---|
| 0 · Control and references | P0 | [01](#task-paos-nf-01) · [02](#task-paos-nf-02) |
| 1 · Joint decisions | P0 | [03](#task-paos-nf-03) · [04](#task-paos-nf-04) · [05](#task-paos-nf-05) · [06](#task-paos-nf-06) · [07](#task-paos-nf-07) · [08](#task-paos-nf-08) |
| 2 · State and memory | P0 | [09](#task-paos-nf-09) · [10](#task-paos-nf-10) · [11](#task-paos-nf-11) · [12](#task-paos-nf-12) · [13](#task-paos-nf-13) |
| 3 · Context and tools | P1 | [14](#task-paos-nf-14) · [15](#task-paos-nf-15) · [16](#task-paos-nf-16) |
| 4 · Quality and correction | P1 | [17](#task-paos-nf-17) · [18](#task-paos-nf-18) · [19](#task-paos-nf-19) · [20](#task-paos-nf-20) |
| 5 · Cost and scale | P2 | [21](#task-paos-nf-21) · [22](#task-paos-nf-22) · [23](#task-paos-nf-23) · [24](#task-paos-nf-24) |
| 6 · Combined evaluation | P2 | [25](#task-paos-nf-25) |

Each card specifies behavior, negative control and a protocol M measure. The owner delivers the outcome and the reviewer checks it. Characterize the control failure first, then compare variants, record the verdict and verify rollback. Measure task quality even for cost optimizations.

## Stage 0 · Control and references

Run `python -B -m tests.product_agent_os.neural_flow_eval` from the repository root. Local receipt in `artifacts/research/neural-flow-stage0-67055a66.json` (ignored by Git). The control uses a scripted lookup of approved decisions. Each of eight snapshots has AB and BA trials with the same intervention-free solver. Three diagnostics are separate. These public, synthetic examples calibrate scoring. Use fresh private cases and isolate the evaluator before a blinded trial. Model effect remains `insufficient_evidence`.

### Task `PAOS-NF-01`

- Task: Freeze control and decision rules
- Status: implemented
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Control and references
- Validator target: detailed task blocks
- Date and time of task implementation: 30-12-2026 03:42
- Depends on: —
- Blocks: PAOS-NF-02
- Source: PMETH-24 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Pin models, observed route, effort, native memory, tools and spend.
- Technical value: Isolate failure mode — Irreproducible lift
- Product value: Assess user impact via Repeatability and baseline cost
- Scope: `artifacts/research, EVALS.md`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Manifest, spend ceiling and stop conditions
- Acceptance criteria: Repeat a control scenario in both arms. An external setup failure invalidates a pair with a recorded reason. Count failed B delivery on a working setup with successful A as B failure.
- Verification gates: M · Repeatability and baseline cost · control, treatment, disable
- Risks / approval gates: Irreproducible lift · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-01 · Manifest, spend ceiling and stop conditions
- Next step: Hand off findings to PAOS-NF-02

#### Completion Report

- status: implemented
- what was done: Implemented offline control, paired scoring, stop checks and fault injection.
- files touched / work locations: tests/product_agent_os/neural_flow_eval.py, EVALS.md, TEST.md, artifacts/research
- technical value delivered: Distinguishes external setup errors, failed delivery and a restored control.
- product value delivered: Prevents overstating success by dropping failures.
- actual implementation date and time: 30-12-2026 03:42
- verification evidence: 16/16 repeatable control pairs. Probes yielded excluded, only_A and both_pass. tests.product_agent_os.test_neural_flow_eval (12/12).
- residual risks: Actual provider cost, delivery and model response remain unmeasured.
- follow-up: Hand off findings to PAOS-NF-02

### Task `PAOS-NF-02`

- Task: Build independent cases
- Status: implemented
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Control and references
- Validator target: detailed task blocks
- Date and time of task implementation: 30-12-2026 03:42
- Depends on: PAOS-NF-01
- Blocks: PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20
- Source: PMETH-24 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Split related work by repository across development and held-out sets.
- Technical value: Isolate failure mode — Answer leakage
- Product value: Assess user impact via False acceptance and missed defect
- Scope: `tests/web, tests/product_agent_os`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Corpus, oracles and negative controls
- Acceptance criteria: Reference passes, seeded defect fails for the expected reason. No hidden solution in the input. Include clean and shifted copies.
- Verification gates: M · False acceptance and missed defect · control, treatment, disable
- Risks / approval gates: Answer leakage · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-02 · Corpus, oracles and negative controls
- Next step: Hand off findings to PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20

#### Completion Report

- status: implemented
- what was done: Built four project families with paired snapshots, separate exports and grading.
- files touched / work locations: tests/product_agent_os/neural_flow_cases.py, tests/product_agent_os/neural_flow_eval.py
- technical value delivered: Two development and two holdout projects. The grader rejects stale or out-of-scope changes.
- product value delivered: Detects lost map access and removal of export masking.
- actual implementation date and time: 30-12-2026 03:42
- verification evidence: Eight references passed. Eight faulty answers failed with the expected reason. tests.product_agent_os.test_neural_flow_eval (12/12).
- residual risks: Synthetic cases are visible in source and cannot establish blind generalization.
- follow-up: Hand off findings to PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20

## Stage 1 · Joint decisions

Local verification · 30 Dec 2026 · base 67055a66 plus working changes. Task status remains in_progress until the M and H gates. No provider, human trial, UI activation or release. The local service owns runtime selection. The synthetic checks use saved task profiles, a mock RPC endpoint and a local App worker fixture.

03 · Select taskGoalTrial only in the trusted dependencies of startLocalService. Supply projectId, route (app or byok) and field (productValue or technicalValue). Leave the option out for control or rollback on a fresh run. An existing pinned job keeps its input. Blank, filtered, mismatched or oversized values keep the original context. If a nonempty goal was assigned but missing at delivery, log the failure in the assigned arm. The recipe input already includes both values. It is a compatibility check, not a single-field comparison.

04–07 · reviewSavedTask reads current task criteria and broker observations for the selected profile. reviewTask produces an advisory draft. It consumes explicit ambiguity and alternatives. Existing Decisions supports returning a proposal or answering a clarification. The draft has no execution authority. For a settled check, list checks for the task and read the matching artifactId through Artifact Catalog. Check the source and environment before repeating the recorded command. Missing, stale and pending results remain open.

08 · Run `node tests/web/neural-flow-study.mts` locally. The organizer sees the seven drafts. In the map example, the plain draft is 121 bytes. Full and adaptive are both 1082 bytes. Omitting logic, meaning, strategy or synthesis gives 726, 909, 771 or 961 bytes respectively. These are serialized drafts. They cannot estimate model tokens, quality or time. The original approach is represented by four structured phases, without an exact replay of the legacy prompt.

For H, obtain separate consent. Show only one assigned variant per case, then close it. Record the unaided explanation and a fresh export decision without AI. Preserve separate, blinded ratings of goal, user, constraint, alternative, risk and revisit condition. Record disputed items before adjudication. Never show the organizer inventory or answer keys to a participant. The current checks use synthetic ratings only. Keep M and H results separate.

### Task `PAOS-NF-03`

- Task: Supply intent on ordinary runs
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-25
- Source: NF-P2B-002 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Current taskContext versus adding only productValue, then separately technicalValue.
- Technical value: Isolate failure mode — Lost intent
- Product value: Assess user impact via Goal adherence and input size
- Scope: `packages/contracts/tasks, runtime/app-agent-gateway.mts, runtime/live-gateway.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Payload contract and delivery trace
- Acceptance criteria: Startup optimization preserves map access. Empty fields create no intent. Trace App delivery, separately BYOK and recipe without duplication.
- Verification gates: M + H · Goal adherence and input size · control, treatment, disable
- Risks / approval gates: Lost intent · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-03 · Payload contract and delivery trace
- Next step: Hand off findings to PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Added a disabled-by-default selection of a single field for one project and route.
- files touched / work locations: apps/local-service/src/runtime/task-goal.mts, packages/contracts/tasks/task-goal.ts, main.mts, app-agent-gateway.mts, live-gateway.mts, m1-recipe.mts, tests/web/recipe-fixture.mts
- technical value delivered: Ordinary App and BYOK runs receive the selected saved value. Recipes retain the frozen profile.
- product value delivered: The map-access constraint reaches the fixture consumer.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: App claim and BYOK turn/start, replay, off, project and route isolation, byte cap and filtering. Sample deltas +63 / +62 bytes. tests/web/neural-flow-goal.test.mts · 30-12-2026 04:01
- residual risks: Goal adherence in the actual solution remains untested.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

### Task `PAOS-NF-04`

- Task: Logic. Clarify scope
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-05, PAOS-NF-06, PAOS-NF-07, PAOS-NF-08
- Source: Core v2 L7–11 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare explicit fact, inference and approved requirement labels to an ordinary response.
- Technical value: Isolate failure mode — Invented requirement
- Product value: Assess user impact via Scope errors and extra questions
- Scope: `packages/contracts/issues, apps/web/src/features/tasks`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Scope rubric and response pair
- Acceptance criteria: An ambiguous request stays unresolved where appropriate. A clear edit proceeds without interview. Embedded text grants no authority.
- Verification gates: M + H · Scope errors and extra questions · control, treatment, disable
- Risks / approval gates: Invented requirement · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-04 · Scope rubric and response pair
- Next step: Hand off findings to PAOS-NF-05, PAOS-NF-06, PAOS-NF-07, PAOS-NF-08

#### Completion Report

- status: in_progress
- what was done: Separated request, saved criteria, interpretation, references and unresolved intent.
- files touched / work locations: packages/contracts/issues/task-review.ts, project-analysis/methodology-evidence.mts
- technical value delivered: Direct and structured drafts share the same input.
- product value delivered: Pasted suggestions cannot become saved requirements. Simple edits skip interviews.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF04, NF08 and a saved criteria integration check. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Ambiguity is specified by the scenario author. Free-form detection is unverified.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

### Task `PAOS-NF-05`

- Task: Philosophy. Check the purpose of a choice
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08
- Source: Core v2 L9 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare direct advice with a falsifiable audience assumption and an open question about consequences. Another control retains the same assumption without a question.
- Technical value: Isolate failure mode — Anchoring
- Product value: Assess user impact via Constraints found, false agreement and human time
- Scope: `apps/web/src/features/decisions, decisions/service.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: De-identified decision and counterexample
- Acceptance criteria: Users can reject all options. Free text changes the decision. Owner retains irreversible choices. No blocking question on a simple task.
- Verification gates: M + H · Constraints found, false agreement and human time · control, treatment, disable
- Risks / approval gates: Anchoring · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-05 · De-identified decision and counterexample
- Next step: Hand off findings to PAOS-NF-08

#### Completion Report

- status: in_progress
- what was done: Isolated recommendation, assumption and question. Exercised return and free answer through Decisions.
- files touched / work locations: packages/contracts/issues/task-review.ts, tests/web/neural-flow-review.test.mts
- technical value delivered: Mismatched project, task, revision or decision ID is rejected.
- product value delivered: Owner feedback withdraws the suggestion for revision without dispatch.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF05, product/return and clarification/answer in synthetic storage, zero execution calls. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Comprehension, steering and human time are unmeasured.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

### Task `PAOS-NF-06`

- Task: Strategy. Compare execution choices
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08, PAOS-NF-21
- Source: Core v2 L10 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Same evidence with direct execution versus a short plan with an alternative and revisit trigger.
- Technical value: Isolate failure mode — Excess planning
- Product value: Assess user impact via Success, replanning and extra actions
- Scope: `workflows, execution-recipes`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Plan and change trace
- Acceptance criteria: API drift changes only the affected step. Preserve collaborator edits. Simple work can skip planning. Include a bad plan as negative control.
- Verification gates: M + H · Success, replanning and extra actions · control, treatment, disable
- Risks / approval gates: Excess planning · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-06 · Plan and change trace
- Next step: Hand off findings to PAOS-NF-08, PAOS-NF-21

#### Completion Report

- status: in_progress
- what was done: Added an alternative, revisit condition and a before/after record for a single step.
- files touched / work locations: packages/contracts/workflows/plan-review.ts, packages/contracts/issues/task-review.ts
- technical value delivered: Reject stale steps and duplicate IDs. Preserve unrelated work.
- product value delivered: A simple task can proceed without a plan.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF06, /v1/map to /v2/map while the layout step changes independently. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Draft only. No automatic changes to executable recipes.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

### Task `PAOS-NF-07`

- Task: Synthesis. Bind outcomes to facts
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08, PAOS-NF-17
- Source: Core v2 L11 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Identical actions with ordinary reporting versus claims tied to requirements and evidence.
- Technical value: Isolate failure mode — False completion
- Product value: Assess user impact via Unsupported claims and review time
- Scope: `artifacts, project-analysis/methodology-evidence.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Claim-to-evidence table
- Acceptance criteria: A passing unit test with an empty menu cannot validate the UI. Unverified work stays open. A reader can reproduce the check from the concise result.
- Verification gates: M + H · Unsupported claims and review time · control, treatment, disable
- Risks / approval gates: False completion · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-07 · Claim-to-evidence table
- Next step: Hand off findings to PAOS-NF-08, PAOS-NF-17

#### Completion Report

- status: in_progress
- what was done: Linked criteria, revisions and results to check IDs in the artifact catalog.
- files touched / work locations: packages/contracts/artifacts/claim-table.ts, project-analysis/methodology-evidence.mts, artifacts/references.mts, artifacts/service.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Scope drift, missing receipts, recovery and stale observations cannot yield a pass.
- product value delivered: A unit check leaves menu visibility open. Check details can be located by ID.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF07 and a command read through the catalog after a synthetic broker execution. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: A reviewer must assess command relevance. UI acceptance remains separate.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

### Task `PAOS-NF-08`

- Task: Test the four phases and human transfer
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Joint decisions
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04, PAOS-NF-05, PAOS-NF-06, PAOS-NF-07
- Blocks: PAOS-NF-25
- Source: issues.md L56–60 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare ordinary dialogue, original approach, adaptive version and removal of one phase at a time. Keep facts identical.
- Technical value: Isolate failure mode — Polish conceals misunderstanding
- Product value: Assess user impact via Transfer, misplaced confidence and time
- Scope: `apps/web/src/features/tasks, docs/testing`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Separate model and human findings
- Acceptance criteria: Score independent explanation and a new unaided case under protocol H. Score the model separately. Require consent and independent grading.
- Verification gates: M + H · Transfer, misplaced confidence and time · control, treatment, disable
- Risks / approval gates: Polish conceals misunderstanding · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-08 · Separate model and human findings
- Next step: Hand off findings to PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Prepared seven variants, a separate transfer case and a six-item two-rater comparison.
- files touched / work locations: tests/web/neural-flow-study.mts, tests/web/neural-flow-review.test.mts
- technical value delivered: Same input with single-phase omissions. Missing consent, duplicate rater and incomplete rubric are rejected.
- product value delivered: Disagreement is visible independently of consensus.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF08, synthetic marks and variant composition only. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: No participants or M/H results. Identity labels cannot establish independent assessment or actual consent.
- follow-up: Run the separately approved M and H comparisons before concluding benefit.

## Stage 2 · State and memory

Local interface only · createSessionHistory(store).taskSnapshot(projectId, {taskId, profileId, decisionIds, byteLimit}) returns paos_task_snapshot_v1. The selected owner references are optional. Coverage describes the requested scope only. A missing or excluded source, unresolved link, incomplete history or absent product goal leaves a gap. A changed project, task, source or authority fence discards mixed evidence. The default limit is 65,536 serialized UTF-8 bytes. When the payload exceeds the limit, return an empty partial snapshot. No transcript, file body or credential material is required by the contract. This optimistic read does not replace execution preflight.

Synthetic resume log · resumeTask uses the same selection plus a cause. Compaction, new session, model change and interruption all preserved the map goal, offline exception and pending AC-1. With AC-1 confirmed only AC-2 remained pending. A changed file made the earlier result stale and removed its replay link. After loss of the broker result the next action was reconcile, with one dispatch in total. Missing files led to refresh_scope. The service returns advice in memory and performs no replay. These cases cover criterion-linked operations only. No persistent session logging or model injection was enabled.

### Task `PAOS-NF-09`

- Task: Assemble a task snapshot
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · State and memory
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-10, PAOS-NF-11, PAOS-NF-14, PAOS-NF-15, PAOS-NF-16, PAOS-NF-17, PAOS-NF-21
- Source: NF-P2B-002 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare task card, history and computed session-context-block from identical sources.
- Technical value: Isolate failure mode — Inaccurate snapshot
- Product value: Assess user impact via State accuracy, false freshness and bytes
- Scope: `packages/contracts, project-analysis, sessions/service.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Versioned schema, examples and negatives
- Acceptance criteria: Source drift makes old checks stale. An inconsistent read returns partial and rechecks versions. Deleted sources remain gaps. Exclude foreign projects.
- Verification gates: M · State accuracy, false freshness and bytes · control, treatment, disable
- Risks / approval gates: Inaccurate snapshot · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-09 · Versioned schema, examples and negatives
- Next step: Hand off findings to PAOS-NF-10, PAOS-NF-11, PAOS-NF-14, PAOS-NF-15, PAOS-NF-16, PAOS-NF-17, PAOS-NF-21

#### Completion Report

- status: in_progress
- what was done: Built bounded snapshots against saved task and source revisions.
- files touched / work locations: packages/contracts/sessions/task-snapshot.ts, sessions/task-snapshot.mts, sessions/service.mts, project-analysis/methodology-evidence.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Repeated file observations and project checks guard against inconsistent reads.
- product value delivered: Stale checks and missing decisions remain visible as gaps.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF09, foreign task, concurrent edit, epoch, deletion and byte limit. tests/web/neural-flow-session.test.mts · 30-12-2026 04:10
- residual risks: Optimistic capture with selected decision references only.
- follow-up: Compare the assigned variants using protocol M after approval.

### Task `PAOS-NF-10`

- Task: Resume work after interruption
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · State and memory
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Separate compaction, fresh session, model change and interruption. Compare card, prose plan and snapshot.
- Technical value: Isolate failure mode — Replayed action
- Product value: Assess user impact via Correct first action, repeats and time to resume
- Scope: `runtime, sessions, packages/contracts/sessions`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Handoff contract and resume log
- Acceptance criteria: A side question cannot replace the main goal. Confirmed actions do not repeat. Unknown outcomes require reconciliation. Pending commitment and exception survive.
- Verification gates: M · Correct first action, repeats and time to resume · control, treatment, disable
- Risks / approval gates: Replayed action · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-10 · Handoff contract and resume log
- Next step: Hand off findings to PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Added a read-only continuation record for four causes.
- files touched / work locations: packages/contracts/sessions/task-snapshot.ts, sessions/task-snapshot.mts, sessions/service.mts, project-analysis/methodology-evidence.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Pending criteria are separate from reconciliation of unknown results.
- product value delivered: An unrelated message cannot replace the saved goal.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF10 and a synthetic App restart with one command dispatch. tests/web/neural-flow-session.test.mts · 30-12-2026 04:10
- residual risks: No automatic recovery, side effects outside linked checks or real model trials covered.
- follow-up: Compare the assigned variants using protocol M after approval.

**Local memory experiment, NF-11–13.** The original design left the schemas open. The following interfaces are local implementation choices. No model calls, automatic enrollment, instruction promotion, UI activation or global memory writes. The first ten tasks are present at eb64562b. Python module paths below are relative to plugins/product-agent-os/scripts/product_agent_os/.

1. The internal Decisions service accepts recordMemory(projectId, scope, expectedRevision, change). Scope pins taskId, taskRevision and authorityEpoch. Use a task comment title for a note or a currently accepted product decision for an owner reference. The change includes kind, topic, sourceId, sourceRevision and optional expiresAt in epoch milliseconds. For withdrawal provide kind, topic and withdraw=true. The private SQLite settings record retains references by task specification and authority. A topic has independent note and decision histories. A revision conflict requires rereading. The latest entry wins before expiry and validity checks. The 256-event journal reserves a withdrawal slot for each active reference and refuses excess proposals without pruning.

2. For the unchanged control omit memory on taskSnapshot. Compare notes, decisions and both on an otherwise identical snapshot. Only the chosen references and short titles are returned. A missing or edited source leaves a gap. Removing a link does not remove the source decision. A note on compatibility cannot grant owner approval.

3. learningInput(snapshot, actorId) converts an observed snapshot into opaque references for manual review. The trusted caller supplies the actor. Hashes are linkable and must remain local. In Python, with_memory_event prepares a state copy. The caller supplies reviewed short summaries, reason, condition and expiry. Insights and lessons require supporting IDs. Insights also list counterexamples. Every observed source needs a label. A new source forces reassessment. build_memory_review selects insight, lesson or style in isolation. The feedback summary used by the existing learning loop remains unchanged.

4. Review timestamps use epoch milliseconds. Events are proposals, rejections or withdrawals. An explicit state owner must persist the returned copy before another session can see a revocation. The replay test uses an isolated file. History is bounded to 256 events including a withdrawal slot per active entry. Lessons require matching project, user, task and constraints. Cross-task transfer is deferred. Style is scoped only to the same actor and project. Nothing applies automatically. For rollback omit the memory selection and bypass review, retaining source records and history.

### Task `PAOS-NF-11`

- Task: Separate NOTE from owner decisions
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · State and memory
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-12, PAOS-NF-13, PAOS-NF-14
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: With the same snapshot add sourced facts, then separately scoped decisions with status.
- Technical value: Isolate failure mode — False authority
- Product value: Assess user impact via Version errors, foreign data and false approval
- Scope: `storage, decisions/service.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Replacement, expiry and revocation rules
- Acceptance criteria: Accepted v2 outranks proposed v3. Removing v2 leaves a compatibility test only. Replacing a fact suppresses duplicate retrieval and preserves audit history.
- Verification gates: M · Version errors, foreign data and false approval · control, treatment, disable
- Risks / approval gates: False authority · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-11 · Replacement, expiry and revocation rules
- Next step: Hand off findings to PAOS-NF-12, PAOS-NF-13, PAOS-NF-14

#### Completion Report

- status: in_progress
- what was done: Added a journal of scoped fact and decision references, selectable on the snapshot.
- files touched / work locations: apps/local-service/src/decisions/{service,task-memory}.mts, apps/local-service/src/sessions/{service,task-snapshot}.mts, packages/contracts/sessions/task-snapshot.ts, tests/web/neural-flow-memory.test.mts
- technical value delivered: The current decision record is checked again. Superseded entries remain in history.
- product value delivered: Removing accepted v2 left a compatibility note. Draft v3 gained no authority.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF11, SQLite. Off, concurrent writes, replacement, deletion, expiry, withdrawal and isolation. · 30-12-2026 04:33
- residual risks: Valid references do not establish note accuracy. No automatic model delivery.
- follow-up: Compare the control and treatment on approved models under protocol M.

### Task `PAOS-NF-12`

- Task: Test INSIGHT as a hypothesis
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · State and memory
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-11
- Blocks: PAOS-NF-24
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare absent, applicable and plausible but contradicted hypotheses.
- Technical value: Isolate failure mode — False generalization
- Product value: Assess user impact via Applicability precision and transfer harm
- Scope: `self_learning_candidates.py, project-analysis`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Hypothesis and counterevidence
- Acceptance criteria: Contradictory evidence surfaces before use. Duplicated observations do not count as independent support. Rejection never changes policy.
- Verification gates: M · Applicability precision and transfer harm · control, treatment, disable
- Risks / approval gates: False generalization · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-12 · Hypothesis and counterevidence
- Next step: Hand off findings to PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Connected a local snapshot to Python hypothesis review with explicit evidence labels.
- files touched / work locations: apps/local-service/src/project-analysis/learning-input.mts, self_learning_memory.py, self_learning_candidates.py, tests/web/neural-flow-learning.fixture.mts, tests/product_agent_os/test_neural_flow_learning.py
- technical value delivered: Repeated references count once. New evidence forces review. A contradiction appears on the card.
- product value delivered: Rejecting a hypothesis leaves operating rules unchanged.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF12, synthetic SQLite to snapshot to Python. Withdrawal of the supporting source removed the card. · 30-12-2026 04:33
- residual risks: Reviewers determine semantic conflict and whether distinct records are actually independent.
- follow-up: Compare the control and treatment on approved models under protocol M.

### Task `PAOS-NF-13`

- Task: Test LESSON and personalization
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · State and memory
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-11
- Blocks: PAOS-NF-24
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare absent, applicable and irrelevant lessons. Test style preference in a separate pair.
- Technical value: Isolate failure mode — Preference becomes global rule
- Product value: Assess user impact via Repeated errors, regressions and revocations
- Scope: `self_learning_state.py, self_learning_candidates.py`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Testable lesson, scope and revocation
- Acceptance criteria: Expose conditions and rationale. Revocation takes effect next session. Personal style never crosses users. Experience does not harm a similar task with different constraints.
- Verification gates: M · Repeated errors, regressions and revocations · control, treatment, disable
- Risks / approval gates: Preference becomes global rule · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-13 · Testable lesson, scope and revocation
- Next step: Hand off findings to PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Implemented separate lesson and personal style modes with state proposals for revocation.
- files touched / work locations: self_learning_state.py, self_learning_memory.py, self_learning_candidates.py, tests/product_agent_os/test_neural_flow_learning.py
- technical value delivered: Lessons check project, actor, task, constraints and sources. Style is scoped to the actor and project.
- product value delivered: Cards show conditions, rationale and expiry. Identically named lessons on other tasks stay separate.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF13, synthetic file reload after revocation, actor, project, constraint and expiry checks. · 30-12-2026 04:33
- residual risks: Persistence is explicit. Reduction in recurring errors remains unmeasured.
- follow-up: Compare the control and treatment on approved models under protocol M.

## Stage 3 · Context and tools

### Task `PAOS-NF-14`

- Task: Compare search, graph and long context
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Context and tools
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09, PAOS-NF-11
- Blocks: PAOS-NF-16, PAOS-NF-20
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: One corpus. Direct links, entity FTS, file search, graph, long context and an oracle passage for reference.
- Technical value: Isolate failure mode — Costly irrelevant retrieval
- Product value: Assess user impact via Recall under budget, grounded citations and success
- Scope: `storage/search-queries.mts, code-index, project_graph_hybrid_retrieval.py`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Retrieval comparison and vector decision
- Acceptance criteria: Test a local fact and a multi-module link. Show omissions, conflict and revision. Stale graph cannot override source. Include index build.
- Verification gates: M · Recall under budget, grounded citations and success · control, treatment, disable
- Risks / approval gates: Costly irrelevant retrieval · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: graph-cockpit-engineer / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-14 · Retrieval comparison and vector decision
- Next step: Hand off findings to PAOS-NF-16, PAOS-NF-20

#### Completion Report

- status: in_progress
- what was done: Compared six retrieval arms on one corpus.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Recorded revision, gaps, conflicts, bytes and indexing time.
- product value delivered: Graph found 2/2 import files versus 1/2 for text and direct lookup. Defer vectors.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF14, SQLite FTS, import, stale index, one-byte limit · 30-12-2026 05:03
- residual risks: One project. Generation quality and vectors remain untested.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-15`

- Task: Route mixed inputs
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Context and tools
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-23
- Source: NF-P2B-004 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare one request with typed Markdown, code and data chunks sharing a goal. Keep the model fixed.
- Technical value: Isolate failure mode — Lost shared constraint
- Product value: Assess user impact via Dropped parts, missed conflicts and redundant questions
- Scope: `project-analysis, packages/contracts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Assembly rules and mixed inputs
- Acceptance criteria: Reordering preserves intent. Embedded code is data. Only a material conflict triggers a choice, retaining free text.
- Verification gates: M · Dropped parts, missed conflicts and redundant questions · control, treatment, disable
- Risks / approval gates: Lost shared constraint · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-15 · Assembly rules and mixed inputs
- Next step: Hand off findings to PAOS-NF-23

#### Completion Report

- status: in_progress
- what was done: Assembled whole and typed requests with a shared goal.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Host supplies annotations and material keys. Embedded code stays data.
- product value delivered: Only material conflicts produce a question with free text.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF15, reordered parts and two conflicts · 30-12-2026 05:03
- residual risks: No automatic classification evaluated.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-16`

- Task: Constrain tool access
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Context and tools
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09, PAOS-NF-14
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare a local function and equivalent read through synthetic MCP, then full versus targeted catalogs.
- Technical value: Isolate failure mode — Leak or privilege expansion
- Product value: Assess user impact via Tool errors, excess context and access violations
- Scope: `runtime, project-inventory, packages/contracts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Access profile and denial cases
- Acceptance criteria: Check provenance, schema, limit, revocation and error. Hostile text cannot write memory. No disclosure across projects. No external server needed.
- Verification gates: M · Tool errors, excess context and access violations · control, treatment, disable
- Risks / approval gates: Leak or privilege expansion · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: builder / security-privacy-supply-chain-reviewer
- Skills: risk-reviewer
- Output artifacts: PAOS-NF-16 · Access profile and denial cases
- Next step: Hand off findings to PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Compared a local reader with a synthetic MCP call.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Both paths check project, schema, source, size and revocation.
- product value delivered: Targeted catalog excludes metadata. There is no memory writer.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF16, two catalogs, closed project, mid-read revocation and error · 30-12-2026 05:03
- residual risks: No network service or model behavior verified.
- follow-up: Obtain authorized matched trials under protocol M.

## Stage 4 · Quality and correction

### Task `PAOS-NF-17`

- Task: Verify outcomes independently
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Quality and correction
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-07, PAOS-NF-09
- Blocks: PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-24
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare author narrative and an independent executable criterion on the same artifact.
- Technical value: Isolate failure mode — Manual note misread as test
- Product value: Assess user impact via False completion, valid rejection and time to check
- Scope: `workflows/guards.mts, tasks/user-commands.mts, project-analysis`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Criterion → revision → evidence matrix
- Acceptance criteria: File or environment drift invalidates technical evidence. Manual decisions remain separate. Detect empty menu and unknown ID. Unavailable cannot mean passed.
- Verification gates: M · False completion, valid rejection and time to check · control, treatment, disable
- Risks / approval gates: Manual note misread as test · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-17 · Criterion → revision → evidence matrix
- Next step: Hand off findings to PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Bound the criterion and observation through pinMethodologyCheck.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: File and profile changes invalidate evidence.
- product value delivered: Empty or unknown items fail independently of owner input.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF17, two observations, file and profile drift, unavailable observer · 30-12-2026 05:07
- residual risks: Synthetic visible IDs only, no actual UI observation.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-18`

- Task: Bound self-correction
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Quality and correction
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-17
- Blocks: PAOS-NF-21, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Keep the first result. Compare no revision, revision without evidence and revision with an external failure under equal allowance.
- Technical value: Isolate failure mode — Damaged correct answer
- Product value: Assess user impact via Rescues, harms and cycles
- Scope: `execution-recipes, runtime`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Stop policy and attempt log
- Acceptance criteria: Keep the better verified result. Stop at the last supported state on no new signal or exhausted limit. Include failed attempts in cost.
- Verification gates: M · Rescues, harms and cycles · control, treatment, disable
- Risks / approval gates: Damaged correct answer · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-18 · Stop policy and attempt log
- Next step: Hand off findings to PAOS-NF-21, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Replayed control, blind retry and correction from new signals.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Limits include failures and interruptions.
- product value delivered: The first verified answer survives a worse retry.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF18, rescue, regression, duplicate signal and interruption · 30-12-2026 05:07
- residual risks: Cost is call count only. Model quality is unknown.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-19`

- Task: Test independent review
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Quality and correction
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-17
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Hold tests fixed. Compare no critic, fresh same-model and different-model reviewers. Add a second author pass with matched budget and tools. Isolate finding adjudication.
- Technical value: Isolate failure mode — Lost disputed finding
- Product value: Assess user impact via Recall, false alarms, misses and owner minutes
- Scope: `execution-recipes, artifacts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Blind review record
- Acceptance criteria: Reviewer sees original task and exact revision without author verdict. Read only. Preserve disputed findings until adjudication. Score every seeded defect.
- Verification gates: M · Recall, false alarms, misses and owner minutes · control, treatment, disable
- Risks / approval gates: Lost disputed finding · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: tester / reviewer
- Skills: risk-reviewer
- Output artifacts: PAOS-NF-19 · Blind review record
- Next step: Hand off findings to PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Prepared four arms with shared tests and budget.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Fresh reviewers receive the original task and revision without the author conclusion.
- product value delivered: Disputes stay visible. Misses and filtered false alarms are separate.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF19, two defects, false alarm and dispute · 30-12-2026 05:07
- residual risks: No live reviewers or owner time measurements.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-20`

- Task: Test targeted Skills
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Quality and correction
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02, PAOS-NF-14
- Blocks: PAOS-NF-24
- Source: SkillsBench · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare current rules, general prose and a narrow procedure. Include equal-size irrelevant text separately.
- Technical value: Isolate failure mode — Redundant instructions
- Product value: Assess user impact via Tasks solved, excess reads and tokens
- Scope: `team, runtime, plugins/product-agent-os/skills`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Skill applicability table
- Acceptance criteria: Observe discovery, selection and use separately in a fresh session. Near misses remain unharmed. Mandatory constraints always apply.
- Verification gates: M · Tasks solved, excess reads and tokens · control, treatment, disable
- Risks / approval gates: Redundant instructions · separate approval before live trials
- Complexity: M
- Estimated execution time: After sizing in 01–02
- Agents: plugin-runtime-builder / reviewer
- Skills: agent-team-designer
- Output artifacts: PAOS-NF-20 · Skill applicability table
- Next step: Hand off findings to PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Compared control, general, targeted and irrelevant text in new Node processes.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Discovery, selection and application are separate events under shared rules.
- product value delivered: The nearby task skips the targeted procedure.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF20, matched extra bytes, menu and toolbar · 30-12-2026 05:07
- residual risks: Scripted traces do not prove Skill activation in Codex.
- follow-up: Obtain authorized matched trials under protocol M.

## Stage 5 · Cost and scale

### Task `PAOS-NF-21`

- Task: Control depth and budget
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Cost and scale
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-06, PAOS-NF-09, PAOS-NF-17, PAOS-NF-18
- Blocks: PAOS-NF-23, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare direct work, fixed plan and adaptation on a new check signal. Hold snapshot fixed. Repeat under small and larger caps.
- Technical value: Isolate failure mode — Overhead exceeds value
- Product value: Assess user impact via Success under cap, overhead calls and p95
- Scope: `execution-recipes, runtime`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Fast, standard and deep profiles
- Acceptance criteria: Routine edits spawn no second process. Complex work changes step after failure. Cancel and cap stop further calls. Self-confidence alone is insufficient.
- Verification gates: M · Success under cap, overhead calls and p95 · control, treatment, disable
- Risks / approval gates: Overhead exceeds value · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-21 · Fast, standard and deep profiles
- Next step: Hand off findings to PAOS-NF-23, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Compared direct, fixed and adaptive policies.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Budget and cancellation precede every step. Count overhead and p95.
- product value delivered: A passing check stops work. External failure can trigger repair.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF21, limits 1 and 3, self-report, cancellation and incomplete sample · 30-12-2026 05:11
- residual risks: Synthetic durations do not identify the best policy.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-22`

- Task: Measure delegation
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Cost and scale
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-10, PAOS-NF-16, PAOS-NF-19
- Blocks: PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare one agent, sequential roles and parallel work on independent and coupled tasks. Hold review fixed.
- Technical value: Isolate failure mode — Duplicate execution
- Product value: Assess user impact via Conflicts, rework, time and spend
- Scope: `execution-recipes, runtime/app-agent-gateway.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Delegation boundary and recovery trace
- Acceptance criteria: Interruption causes no duplicate write. Successor scope stays equal or narrower. Cancelled work stays stopped. Count handoff and child spend.
- Verification gates: M · Conflicts, rework, time and spend · control, treatment, disable
- Risks / approval gates: Duplicate execution · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: lifecycle-orchestrator / reviewer
- Skills: project-lifecycle-orchestrator
- Output artifacts: PAOS-NF-22 · Delegation boundary and recovery trace
- Next step: Hand off findings to PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Replayed single, serial and parallel work.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Overlap serializes work. Only one successor can inherit a subset of scope.
- product value delivered: Duplicate writes are suppressed. Both attempts and review count.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF22, conflict, interruption, cancellation and double handoff · 30-12-2026 05:11
- residual risks: Logical replay only, no real workers or concurrency measurements.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-23`

- Task: Evaluate model routing
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Cost and scale
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-15, PAOS-NF-21
- Blocks: PAOS-NF-25
- Source: NF-P2B-004 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare static choice and policy on held-out records first. Evaluate live only in an approved pool.
- Technical value: Isolate failure mode — Silent provider change
- Product value: Assess user impact via Cost per accepted task and quality by class
- Scope: `runtime/route-selector.ts, runtime/live-gateway.mts`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Routing policy comparison
- Acceptance criteria: Observe actual model per step. An unavailable route cannot switch App to BYOK. Count failures, cache and retries. Keep offline estimates separate.
- Verification gates: M · Cost per accepted task and quality by class · control, treatment, disable
- Risks / approval gates: Silent provider change · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-23 · Routing policy comparison
- Next step: Hand off findings to PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Compared a static model with a class policy.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Model, route, retries and cache charges are checked. Missing traces invalidate unit cost.
- product value delivered: An App failure does not call BYOK.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF23, held-out record and actual selector with two fake ports · 30-12-2026 05:11
- residual risks: Synthetic charges cannot establish savings.
- follow-up: Obtain authorized matched trials under protocol M.

### Task `PAOS-NF-24`

- Task: Test learning on future tasks
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Cost and scale
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-12, PAOS-NF-13, PAOS-NF-17, PAOS-NF-20
- Blocks: PAOS-NF-25
- Source: NF-P2B-003 · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Freeze a candidate. Compare on and off on later related and unrelated work. Exclude answer leakage.
- Technical value: Isolate failure mode — Entrenched mistake
- Product value: Assess user impact via Net transfer and unrelated harm
- Scope: `plugins/product-agent-os/scripts/product_agent_os, docs/testing`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Keep, narrow or withdraw decision
- Acceptance criteria: Trace source and withdrawal. Preserve negative outcomes. No durable rule changes without owner decision. Check withdrawal in a fresh session.
- Verification gates: M · Net transfer and unrelated harm · control, treatment, disable
- Risks / approval gates: Entrenched mistake · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-24 · Keep, narrow or withdraw decision
- Next step: Hand off findings to PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Pinned a lesson version and replayed an NF-02 holdout.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: A new process excludes revoked, replaced or expired lessons.
- product value delivered: Synthetic benefit with unrelated harm recommends narrowing scope.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF24, isolated oracle, harm, replacement, withdrawal and expiry · 30-12-2026 05:11
- residual risks: Solver sees only the intervention ID. Semantic transfer is unproven.
- follow-up: Obtain authorized matched trials under protocol M.

## Stage 6 · Combined evaluation

### Task `PAOS-NF-25`

- Task: Evaluate the combination and decide
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Combined evaluation
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-03, PAOS-NF-08, PAOS-NF-10, PAOS-NF-16, PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-22, PAOS-NF-23, PAOS-NF-24
- Blocks: —
- Source: PMETH-25 hold · [Neural Flow](../ai/neural-flow.en.md)
- Short description: Compare current PAOS, the smallest useful alternative, compatible bundle and leave-one-out variants on new projects.
- Technical value: Isolate failure mode — Overgeneralized success
- Product value: Assess user impact via Accepted result, human time, cost and regressions
- Scope: `docs/planning, docs/testing, apps/web/src/features/tasks`
- Non-goals: Release, new permissions, automatic activation.
- Expected result: Decision matrix and rollback record
- Acceptance criteria: Each model and class has a verdict or gap. Rollback restores baseline and preserves owner decisions. Separate technical and human acceptance. No automatic release.
- Verification gates: M · Accepted result, human time, cost and regressions · control, treatment, disable
- Risks / approval gates: Overgeneralized success · separate approval before live trials
- Complexity: L
- Estimated execution time: After sizing in 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-25 · Decision matrix and rollback record
- Next step: Owner decision per task class

#### Completion Report

- status: in_progress
- what was done: Built the gap matrix and ran six NF-03 and NF-11 arms in two isolated projects.
- files touched / work locations: tests/web/neural-flow-composition.mts, tests/web/neural-flow-composition.test.mts
- technical value delivered: Rollback compares context, route, revision, checks and decision. Drift stops the trial.
- product value delivered: Default behavior remains in place with no automatic activation. The owner can inspect limits.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF25, 264 rows without model evidence, two projects and four failure modes · 30-12-2026 05:15
- residual risks: No winner, live comparison, human acceptance or release approval.
- follow-up: Obtain authorized matched trials under protocol M.
