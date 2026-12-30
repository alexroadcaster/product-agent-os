# Neural Flow in Product-Agent OS. Preserving decisions and testing their value

Source status: repository_source / research synthesis / Proposed · 2026-12-30 Europe/Moscow · PAOS `e50ffccc7c6354ea8f99263049d112b709e36bb8`.

**Proposed decision.** Test two capabilities independently. One helps a person decide which problem is worth solving. The other resumes chosen work after a pause or change of requirements. Either can be accepted or rejected on its own. Keep the universal prompt off by default until it beats the same PAOS with the same data and no extra prompt.

[Plan and criteria](../planning/neural-flow-integration.en.md) · [Community observations](../insights/neural-flow.en.md) · [Product](../product/overview.en.md) · [Retrieval](rag/index.en.md)

## Who benefits

A product owner or lead engineer moves between framing a goal, implementation and acceptance. Today this requires reconciling the task, documents, decisions, session history, changed files and checks. A mistake can mean explaining the goal again, reviving a rejected solution, losing a colleague’s work or accepting stale tests. For a one-step edit, an interview, a second agent and a history recap may only add latency.

Example. An owner asks for faster project startup. Deferring the map, hiding it or caching results are possible. If the value is seeing affected dependencies before the first edit, hiding the map defeats the goal. One question about the user’s first action changes the choice. Keep the accepted constraint, source, rejected option and reconsideration trigger. On resume the agent checks map freshness and reports whether the criterion holds. A typo fix needs no such interview.

[Shadowing 11 developers](https://arxiv.org/html/2610.33588) found a mean 33.4% of observed time spent prompting or checking replies. In [20,574 sessions](https://arxiv.org/html/2605.29442), only 1,504 of 16,118 misalignment episodes had a visible resolution. Of these 1,504, 91.49% required developer pushback. Other outcomes were unknown. Measure human time and corrections. These studies do not establish demand or willingness to pay for PAOS.

## Local evidence as a baseline

PMETH-24, 20 Nov 2026. The corrected series followed a hint-delivery failure. 30 pairs, 60 sessions, two projects, `gpt-6.2-sol` / `medium`. Both arms received the same requirements, files and `pilot_check`. B also received the first PAOS suggestion. Frozen scoring accepted 28/30 vs 27/30. After the additional FE05 check both arms scored 27/30. No A failure became a B success. The earlier interrupted series is excluded. PMETH-25 remains on `hold`.

| Measure | A without hint | B with hint |
|---|---:|---:|
| Total seconds | 2,098.267 | 2,313.839 |
| Input tokens including cache | 9,082,794 | 9,491,793 |
| Output tokens | 54,729 | 58,440 |
| Tool calls / checks | 360 / 65 | 367 / 65 |

| Neural Flow design task | A, s | B, s | Time Δ |
|---|---:|---:|---:|
| AR02 · Memory schemas | 149.460 | 157.117 | +5.1% |
| AI03 · Verification stop | 71.001 | 84.313 | +18.7% |
| AR03 · Handoff | 83.684 | 68.034 | −18.7% |
| AI04 · Routing | 57.406 | 57.054 | −0.6% |
| AR04 · Memory lifecycle | 81.762 | 132.312 | +61.8% |
| AI05 · Grounding | 89.377 | 84.092 | −5.9% |
| AR05 · RAG, MCP, handoff | 77.545 | 124.457 | +60.5% |
| **7/7 in both arms** | **610.235** | **707.379** | **+15.9%** |

Recomputed from `artifacts/research/pmeth24-real-project-pilot-corrected-results.jsonl`, `trial` events grouped by `id` and `arm`, sum of `elapsedSeconds`, Δ = B/A − 1. All 30 pairs took 10.3% longer. AR04 and AR05 added 97.462 s together, the other five saved 0.318 s. Cache changes preclude inferring cost from total input. One trial per condition. The same assistant reviewed arm-blinded designs. Temporary solution copies are no longer at the cited location. The register, JSON and log were checked without rescoring.

Related records under `artifacts/research/` with prefix `pmeth24-real-project-pilot-` are `execution.md`, `corrected-tasks.md` and `corrected-summary.json`. Keep the [smaller first-step study](../superpowers/specs/paos-pmeth-24-paired-evidence.md) separate. This tested advice on tasks about Neural Flow. Neural Flow itself, human learning and session resumption were outside the test.

## Reading the 2026 evidence

Targeted arXiv review including counterexamples. Selection considered mechanism fit, controls, named models, measurable cost and limitations. Where abstracts differed, the indicated full-text revision and tables take precedence. Resolution, test pass fraction and paired success are different measures. These are author results including preprints, through 29 Dec 2026 UTC. None tests the full Neural Flow system.

| Study | Findings and limits on transfer |
|---|---|
| [Thinking Before Thinking](https://arxiv.org/html/2609.38147) | On ProgramBench with a nominal 1,200-call allowance, compact state plus four-stage control versus direct control with the same workers changed mean test pass rates for GPT-5.5 from 63.7 to 71.5%, Opus 4.8 from 65.3 to 67.2%, Gemini 3.1 Pro from 46.9 to 48.7%. At 400 calls Opus fell from 62.7 to 56.6%. Separate state and control in PAOS. |
| [SWE-Interact](https://arxiv.org/html/2606.30573) | A complete brief versus gradual disclosure by a simulated user yielded 48.0 → 24.7% with GPT-5.5 and 50.7 → 26.7% with Opus 4.8. Difficulty differs. Test changing goals separately. |
| [When Context Changes](https://arxiv.org/html/2609.38866) | From 2,048-operation synthetic logs GPT-5.6 Sol recovered 9/40 states and Opus 4.8 recovered 18/40 with nine capped outputs. Both read 40/40 prepared snapshots. Test whether the app can construct the right snapshot. |
| [SWE-Shift](https://arxiv.org/html/2610.32196) | 120 scenarios and 17 systems. GPT-6 Astra scored 67.35% clean, 24.79% shifted and 20.34% paired. All systems scored zero paired credit on stale evidence. In five systems, notice, refresh and history reset together added 5.98–8.71 points. Designed scenarios do not estimate prevalence. |
| [SWE-ContextBench](https://arxiv.org/html/2602.08316) | On 99 related Lite tasks Sonnet 4.5 scored 26.26% unaided, 22.22% with self-selected summaries, 24.24% with Mem0, 29.20% with OpenViking, 30.30% with Supermemory and 34.34% with oracle summaries. The last condition knows the task relation. REM did not reproduce that gain in another harness. |
| [REM](https://arxiv.org/html/2610.27377) | Over three repeats of 99 tasks Sonnet 4.5 scored 24.9 → 27.6%, p = 0.22. Weighted tokens fell 17%, time 11.9 → 8.8 min. Single runs with full REM gave Opus 4.8 47.5 → 40.4% and Sonnet 5 52.5 → 47.5%. The 39.4% Opus result is document only. Replicate before relying on the direction. |
| [VibeMemBench](https://arxiv.org/html/2609.23570) | 111 targets selected for prior benefit on a reference model. Transferred verified experience raised four of five estimates by 1.1–4.5 points with intervals spanning zero. Eleven of twelve memory-system combinations failed to beat control. Separate availability, selection and use. |
| [Compact-Bench](https://arxiv.org/html/2610.31710) | Summarizers damaged 1–14 of 22 previously successful repairs under repeated continuations by Kimi-K3. Score continuation behavior, exceptions and unfinished actions. |
| [Evaluating AGENTS.md](https://arxiv.org/html/2602.11988) | No general significant improvement, mean cost rose by over 20%. Test redundant context while retaining mandatory rules. |
| [From Plan to Action](https://arxiv.org/html/2604.12147) | Across 16,991 trajectories, stage utility depended on model and order. A poor plan could do more harm than no plan. Separate short and complex work. |
| [SkillsBench v4](https://arxiv.org/html/2602.12670v4) | 87 tasks, eight domains, 18 configurations. Curated Skills averaged 33.9 → 50.5%. Codex with GPT-5.5 46.8 → 66.5%, Claude Code with Opus 4.7 43.0 → 61.2%, OpenHands with Opus 4.8 45.7 → 54.1%, Gemini CLI with 3.1 Pro 36.0 → 60.8%. Include a near miss where the skill is unnecessary. |
| [Self-Correction as Feedback Control](https://arxiv.org/html/2604.22273) | Four revisions on 500 GSM8K items changed GPT-5 from 96.2 to 94.4%, Opus 4.6 from 97.6 to 98.2%, GPT-4o-mini from 91.2 to 85.0%, GPT-4.1 from 94.6 to 94.4%. Math tasks. Count rescues and regressions separately. |
| [Rethinking Verification](https://arxiv.org/html/2610.34577) | On subsets with seven Qwen, GLM, DeepSeek, Kimi and MiniMax models, independent review added 5.9–9.5 points on Terminal-Bench at 1.13–1.25× cost and 3.9–6.6 on SWE at 1.00–1.04×. Transfer to GPT-6.2 is unknown. |
| [HarnessTax](https://arxiv.org/html/2612.05657) | GPT-5.6 Sol, Codex, Terminal-Bench 2.0, high. Delegation tripled cost and raised time from 4.4 to 5.4 min. 63.3 → 60.0% without detectable gain. Test a reviewer separately from unrestricted delegation. |
| [TwinRouterBench v6](https://arxiv.org/html/2605.18859v6) | On 100 tasks from two repositories Opus 4.6 solved 74 for $54.73, learned routing 75 for $25.66, rules 73 for $172.56 and SR-KNN 75 for $55.61. The 53.1% saving applies only to this learned policy and setting. |
| [Retrospective Adaptation](https://arxiv.org/html/2610.34938) | Opus 5.5. Across seven informative evaluations of adaptations, two eliminated the target action, one reduced it and four did not help. Some added unrelated work. Retest and revoke lessons. |
| [Bad Memory](https://arxiv.org/html/2607.14611) | Synthetic experiments show that contaminated records can influence later sessions. Treat text as untrusted data, separate authority and check scope. |
| [ParallelPilot](https://arxiv.org/html/2609.33113) | 16 participants in short blocks. Throughput rose 63%, 14 of 16 preferred the UI, perceived control did not significantly improve. Code review accuracy was not evaluated. Keep speed separate from quality. |

## Proposed integration boundary

1. The task already holds `productValue` and `technicalValue` in `packages/contracts/tasks/m1-task-profile.ts:25–26`. Ordinary `taskContext` objects in `apps/local-service/src/runtime/app-agent-gateway.mts:388` and `live-gateway.mts:123–125` expose a smaller subset. The step recipe has a broader snapshot (`app-agent-gateway.mts:538`). Compare routes separately and verify receipt. Supply product intent where it changes a decision.
2. Local Service builds a temporary view from the task, files, owner decisions, accepted constraints, current checks and open commitments. `sessions/service.mts:12` reports partial local coverage. Messages cannot establish complete host history. Carry source references, gaps and the next permitted action without raw transcripts.
3. `project-analysis/methodology-evidence.mts:55–85` distinguishes technical results, revision freshness, manual acceptance and release. In `tasks/user-commands.mts:112–127` one M2 manual acceptance can populate all criteria. Preserve provenance. This text cannot prove a test ran for each criterion.
4. SQLite FTS5 entity search, code analysis and Python Project Graph have distinct coverage. Begin with direct references and ordinary search. Test the graph on cross-component links. Consider vectors for reproducible misses, including build, refresh and deletion cost. External MCP remains optional transport. The [routing decision](../architecture/decisions/adr-app-agent-routing.en.md) rules out silent API switching.
5. In the existing task view show material changes, the open question and verifiable outcome, with details on demand. The [Self-Learning Loop](../product-agent-os/self-learning-loop.en.md) holds candidates for manual decisions. Never update privileges, system instructions or authoritative knowledge automatically.

## Options and decision

Keep PAOS unchanged as the zero-increment control. A compact snapshot can be built without extra model calls. Framing a goal takes attention and is useful when a choice matters. Control and independent review spend compute and can reverse correct answers. A separate SDK, cloud product or standing four-agent team duplicates components and adds failure paths. Revisit if cross-product demand and an advantage over local use are demonstrated.

Demand hypotheses differ. Solo developers may value resumption without rebriefing, teams continuity of decisions and preservation of edits, companies observable boundaries and spend. With consent, measure voluntary reuse and reasons to opt out on participants’ work. Surveys and isolated model results cannot predict revenue.

## Original concept and limits of usefulness

Rereading all 19 files surfaced an important distinction. The original aim was to help a person think clearly with AI across prose, code, data and systems. Independent transfer is our proposed operational test of that aim. Engineering work shifted the emphasis toward reproducible agent performance. If the agent improves but the person can no longer explain the choice as well, the original hypothesis remains open.

### From request to human decision

| Mechanism | Benefit | Harm | Check |
|---|---|---|---|
| Logic | Separate the outcome from the proposed means | Premature formalization excludes a real goal | Record the original framing and allow correction, 04 |
| Philosophy | Surface stakeholders, consequences and cost of inaction | A leading question reinforces a misconception or the model’s own values | Reverse the expressed preference with facts held fixed, test alternatives and free text, 05 |
| Strategy | Offer a reversible next step and stop conditions | Plan commitment locks in a stale choice | Change a dependency mid-run, 06 |
| Synthesis | Deliver a usable result with inspectable reasons | Fluency hides gaps and substitutes for comprehension | Inspect the source, then explain and apply unaided, 07–08 |
| Socratic dialogue | Return consequential choices to the person | Excess questions and agreement create friction | Measure avoided errors and unnecessary stops, 04–05 |
| Adaptation and memory | Retain language, intent and reasons for rejection | One preference becomes universal or a mistake persists | Change user, project and language, then revoke, 11–13 |

Inputs, choices, references, output and tests can be inspected. A rationale does not expose the model’s internal process. For a shared choice, show facts, assumptions, alternatives, material impact and a revisit trigger. Ask when the answer changes the choice. Avoid interrupting reversible work within scope. Permissions for sensitive actions remain separate.

**Non-code case.** An editor has a launch draft, a conversion table and a decision to exclude test accounts. The draft uses every account. Logic finds inconsistent denominators. Philosophy identifies who needs the number and why. Strategy compares recomputation with deferring the claim. Synthesis produces a verifiable sentence with a period and source. Change the exclusion in a new dataset. If the person repeats the old formula blindly, transfer is unsupported.

### Evidence on comprehension and agency

- [How AI Impacts Skill Formation](https://arxiv.org/html/2601.20245) reports weaker understanding, reading and debugging in a randomized experiment with an unfamiliar library. Within-group engagement patterns do not establish a causal benefit for any one prompt.
- In [The Comprehension Gap](https://arxiv.org/html/2611.24216), 35 participants programmed faster with assistance but found more mutations and completed the comprehension exercise on self-written code 20% faster on average. This compares authorship conditions, not Neural Flow.
- A [meta-analysis of 23 studies](https://arxiv.org/html/2605.04779) found no significant pooled learning effect (g = 0.14, 95% CI −0.18 to 0.47). Separate assistance during learning from assistance during assessment. [AI Sycophancy and Decisions](https://arxiv.org/html/2607.28133) found convergence of opposing views among 1,500 participants receiving AI advice. Stronger sycophancy weakened convergence. Agreement does not measure correctness. Vary initial beliefs and use independent criteria.

### How the proposal changed

- Early v1 lines 36 and 110 contemplate visible phases and spreading one length preference globally. Theory v2 lines 100–116 calls for inspecting and undoing lessons, recognizing initial routing, delay and unmeasured clarity. Core v2 lines 7–30 permit compressed answers and mixed domains. A mandatory four-part format is just one experimental condition.
- P1 separated the operating prompt and architecture. P2a qualified the Nemosine and CMRF analogy. Section 2.6 mixes tasks and metrics. Section 10.4 supports individual patterns. Neither establishes universal value for exactly four phases. The checked item in `issues.md:57` defers measuring clarity to P3. The early Cloudflare product and PAOS integration are distinct projects.
- P2a guidance line 29 generalizes [C185](https://arxiv.org/abs/2412.02674) and [C186](https://arxiv.org/abs/2507.00075) to a universal impossibility of self-correction. The studies concern conditions for improvement and training. Treat self-judgment as insufficient evidence. [PATS](https://arxiv.org/abs/2505.19250) studies math, [MIRIX](https://arxiv.org/abs/2507.07957) screenshots and conversations. A 95% confidence threshold, database, token cutoffs, six memory types and iteration cap all need calibration.

### Reassessment inventory

Two reads of the entire `Neural_Flow` tree returned the same 19 files and hashes. SHA-256 prefixes identify original bytes. The P2a register contains 276 IDs and 275 distinct URL strings. C231 explicitly repeats C027. Three direct arXiv links in that column have 26xx identifiers. This describes the register, not all 2026 research in the text. All 107 distinct explicit Cxxx identifiers in `architecture-v2.md` matched a row. This structural check did not reassess every scientific claim. Section 10 at the end of `p2a-findings.md` remains unfilled. Requirements and the 15 open entries in `issues.md` govern P2b.

| File in Neural_Flow | SHA-256 | Role in assessment |
|---|---|---|
| `architecture-v2.md` | `e77e4513bf26` | P2a architecture and limits of analogies |
| `architecture.md` | `134f1c8f6739` | Initial stages, questioning and lesson reversal |
| `EVALS.md` | `2d0947ad3817` | Evaluation gates and missing clarity measure |
| `issues.md` | `af9f005df43e` | Unresolved issues and deferred validation |
| `PLAN.md` | `82ca949dddf6` | Design order and stop before P3 |
| `README.md` | `94c92dd09a69` | Status and product options |
| `REQUIREMENTS.md` | `aa272b5d8896` | NF-P2B-001…006 and privacy constraints |
| `RUNLOG.md` | `5bfa6cb7f177` | Last local P2b handoff |
| `system-prompt.md` | `8a079763ce7d` | Role, language, branching and three tags |
| `TEST.md` | `74dd8d3a933b` | Static checks and execution gaps |
| `docs/superpowers/plans/2026-04-24-neural-flow-consolidation-implementation.md` | `e74f39d8dfc0` | Source preservation and P1 assembly plan |
| `docs/superpowers/plans/2026-04-26-neural-flow-p2a-research-implementation.md` | `876ce3190bf0` | P2a research and verification plan |
| `docs/superpowers/specs/2026-04-24-neural-flow-consolidation-design.md` | `7b45c8fbc339` | Prompt, architecture and future product separation |
| `docs/superpowers/specs/2026-04-26-neural-flow-p2a-research-design.md` | `7049808ef3b6` | Evidence, counterevidence and deferral policy |
| `legacy/neural-flow-v1-architecture.md` | `2666e3ffa787` | Early transparency and global memory |
| `legacy/neural-flow-v2-theory.md` | `578388bf06d3` | User control and limitations |
| `legacy/old_neural-flow-core-v2.txt` | `3733744b33e8` | Original AI–human role and four phases |
| `research/p2a-findings.md` | `05804c6fa322` | Register, counterevidence and gaps |
| `research/p2a-implications-for-p2b.md` | `99eecb39903b` | Proposed thresholds and P2b order |
