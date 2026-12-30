# PLAN.md

## Neural Flow — проект интеграции, 30.12.2026

[Матрица PAOS-NF-01–25](docs/planning/neural-flow-integration.md) · [JSON](docs/planning/neural-flow-integration.json) · [Исследование](docs/ai/neural-flow.md). 01–02 реализованы и проверены на синтетических примерах. 03–13 в работе. Проверены локальные сценарии, включая отзыв ссылок и разделение личных настроек. Далее — [14, сравнение способов поиска](docs/planning/neural-flow-integration.md#task-paos-nf-14). Оценка моделей и проверка с людьми остаются открытыми. Решение PMETH-25 сохраняется.

## FUNC-G07 — техническая часть завершена; F23 ожидает решения пользователя, 16.11.2026

F24/F19/F25 implemented; общий FUNC33implemented/1awaiting_user_decision. F23 — «Ожидание решения пользователя»: владелец самостоятельно проверяет результат и даёт обратную связь. Следующий шаг — его обратная связь и решение; автоматическое продолжение приёмки не запускается. Исходные AC и протокол сохранены, FUNC-G07 остаётся открыта. [Карточка и результаты](docs/planning/functional-remediation-2026-11-15.md#func-g07-results).

## FUNC-G06 — закрыта, 16.11.2026

FUNC-G06 завершена:30implemented/4planned. F21/F22 qualification иF17design→implementation→actualrelocatedA/B/A выполнены. Следующая отдельная группаFUNC-G07; она этим scope не запускается. Rollbackownsourcehunks только; installerrollback использует явно выбранныйсовместимыйsnapshot/новыйprofile, oldversions сохраняются. [Решения/evidence](docs/planning/functional-remediation-2026-11-15.md#func-g06-results).

## FUNC-G05 — закрыта, 16.11.2026

FUNC-G05 завершена:27 implemented/7 planned, M5 и другие29 карточек сохранены. Следующая отдельная группа — FUNC-G06 (recovery/distribution); её выполнение этим закрытием не начинается. Rollback только точечно по файлам текущего diff; unresolved document journal требует explicit reconcile, без replay. Root compactness — отдельный docs-maintainer follow-up с сохранением исторических evidence. [Решения и evidence](docs/planning/functional-remediation-2026-11-15.md#func-g05-results).

## FUNC-G04 — закрыта, 16.11.2026

Пять задач implemented / locally_verified_with_measured_limits; [итоговые решения и evidence](docs/planning/functional-remediation-2026-11-15.md#func-g04-results). Общий итог22 implemented /12 planned. F20 baseline → F09 measured fixes → F14; F33 source/adapter design → F34 compatible revisions выполнены. Review closed_allowed, Web658/658, browser18/18, native candidate/default и текущие133-input F20 measurements. Остальные29 records, группы/M5 и чужие planning hunks сохраняются. Следующая группа не запущена. Rollback только own hunks; после executable drift повторить native qualification.

## FUNC-G03 — закрыта, 15.11.2026

F28/F26/F27/F02/F29/F10/F18 implemented / locally_verified,7/7; [exit evidence](docs/planning/functional-remediation-2026-11-15.md#func-g03-results). Web594/594, browser19/19, TS/build, current native candidate/default и review cycle2 closed_allowed прошли. MD/JSON/docs/control-plane синхронизированы; общий итог17 implemented /17 planned, прочие27 records и M5 сохранены. Future consumers F14/F33/F34, packaging F17 и performance F09/F20 имеют собственные scope; другая группа не запущена. Rollback — только own hunks с повторной native qualification после executable drift; preserve user/foreign planning files.

Control-plane compactness follow-up: корневые REQUIREMENTS/PLAN/TEST/RUNLOG превышают advisory40 000 UTF-8 bytes. Overflow/refactor decision=deferred_hygiene; обязательные текущие факты сохранены, автоматического сокращения или переноса evidence нет. Отдельная preservation-safe hygiene работа не блокирует routine sync и не входит в FUNC-G03.

## FUNC-G02 — закрыта как исследование, 15.11.2026

F30/F31/F32 implemented / poc_research_locally_verified,3/3; [решения и evidence](docs/planning/functional-remediation-2026-11-15.md#func-g02-results). F30 bounded_adopt import-only; F31 reject текущего Windows profile после admission refusal; F32 reject authoritative metadata, explicit Node read-only alternative. V3 prototype/typecheck/build, browser22/22 и combined unit22/22 прошли. Два UI P2 финального review исправлены, root delta verified; rejected capabilities не считаются реализованными. Текущий общий итог10 implemented /24 planned; остальные31 task records и3 M5 references сохранены. Следующие возможные slices — F28/F20/G03 по собственным dependencies; production F14/F33/F34 остаётся planned. Rollback: только own PoC/docs hunks, сохранить чужие METH и закрытый G01; production tuple не менялся.

## Методологии — выбранный объём A4 выполнен, 18.11.2026

Выполнены все 17 исполняемых задач A в выбранном объёме. METH-15 закрыла четыре границы Sessions, Artifacts, Graph и App. Workflows, Skills, кандидат handoff и пять прежних исключений сохраняют отдельные решения `hold`. METH-16 ссылается на B. [Результаты A4](docs/planning/methodology-improvement-2026-11-15.md#a4-results) · [Решения A4](docs/architecture/decisions/adr-dashboard-task-boundary.md#a2-rollout) · [JSON A](docs/planning/methodology-improvement-2026-11-15.json)

В плане B выполнены 26 из 26 задач в локальном объёме. PMETH-23 закрыта после расширенной синтетической приёмки B3/B4 и повторов `create` и `modify`. PMETH-24 завершила измерение на четырёх синтетических парах, широкая польза остаётся `insufficient_evidence`. Следующее решение о поставке относится к PMETH-25. Действует утверждённый владельцем `hold`. [План B](docs/planning/user-project-methodologies-2026-11-15.md) · [Приёмка B3/B4](docs/superpowers/specs/paos-pmeth-23-expanded-evidence.md#create-recovery-closure) · [Оценка пользы](docs/superpowers/specs/paos-pmeth-24-paired-evidence.md) · [Решение о поставке](docs/superpowers/specs/paos-pmeth-b2-evidence.md#rollout-decision)

## FUNC-G01 — закрыта, 15.11.2026

[Семь задач и evidence](docs/planning/functional-remediation-2026-11-15.md#func-g01-results): F01/F03/F04/F05/F06/F07/F08 implemented / locally_verified; group closed выводится из member tasks и собственных AC. [JSON](docs/planning/functional-remediation-2026-11-15.json):7 implemented /27 planned; исходные priorities/estimates/dependencies/order/groups и3 M5 references сохранены. F08 выполнена после native F01 и architecture review; final tuple переквалифицирован. Другая группа не запущена. Rollback — только own source/docs hunks; после изменения pinned sources требуется новая native qualification. Git history не менялась; новый slice определяется отдельным запросом.

## Перенос планов и архитектура документации — 15.11.2026

Все самостоятельные планы/backlogs/task-state размещены в [docs/planning](docs/planning/index.md); [карта переноса](docs/planning/relocation-2026-11-15.json) сохраняет прежние пути. [Отдельные задачи PAOS-DOCS-01–16](docs/planning/documentation-architecture-2026-11-15.md) описывают product/architecture/backend/API/frontend/DB/AI/RAG/LLM, источники, зависимости и acceptance. В этапе DOCS статусы FUNC/Web не менялись. Очередь DG01–DG07: repair (16/A+13/A) → foundation (01–03) → независимые backend/API/DB (04/05/07) и frontend (06) → AI/graph (08–11), security/testing (12+13/B), operations/plugin/final integration (14/15+16/B). DG01 завершена: DOCS-13/A + DOCS-16/A docs_static_verified; links, 8 полных EN-переводов, strict/source/site/archive gates passed. DG02 завершена: DOCS-01–03 implemented / docs_static_verified; [продукт и карта разделов](docs/product/index.md), [архитектура](docs/architecture/index.md). DG03 завершена: DOCS-04/05/07 implemented / docs_static_verified; [backend](docs/backend/index.md), [API](docs/api/index.md), [DB](docs/db/index.md), [evidence](docs/planning/documentation-architecture-2026-11-15.md#dg03-results). DG04 завершена: DOCS-06 implemented / docs_static_verified; [frontend/UI/UX](docs/frontend/index.md), [результаты](docs/planning/documentation-architecture-2026-11-15.md#dg04-results). DG05 завершена: DOCS-08–11 implemented / docs_static_verified; [AI](docs/ai/index.md), [LLM](docs/ai/llm/index.md), [retrieval](docs/ai/rag/index.md), [графы](docs/code-intelligence/index.md), [evidence](docs/planning/documentation-architecture-2026-11-15.md#dg05-results). DG06 завершена: DOCS-12/13 implemented / docs_static_verified; [безопасность](docs/security/index.md), [проверяемость](docs/testing/index.md), [evidence](docs/planning/documentation-architecture-2026-11-15.md#dg06-results). DG07 завершена: DOCS-14/15/16 implemented / docs_static_verified; [эксплуатация](docs/operations/index.md), [Python plugin](docs/product-agent-os/index.md#dg07-plugin-owners), [FUNC documentation owners](docs/planning/documentation-architecture-2026-11-15.md#feature-doc-owners), [результаты](docs/planning/documentation-architecture-2026-11-15.md#dg07-results). Все DG01–DG07 и DOCS-01–16 завершены. Далее выбрать bounded FUNC slice по собственным dependencies; feature task-state и M5 не менялись. Откат — обратная карта и только текущие reference hunks, с проверкой последующих изменений.

## Функциональный backlog после V3 — 15.11.2026

[Матрица PAOS-FUNC-01–34](docs/planning/functional-remediation-2026-11-15.md):22 implemented /12 planned +3M5 references; [JSON](docs/planning/functional-remediation-2026-11-15.json) владеет статусами и семью delivery groups. G01/G03 закрыты локально; G02 закрыта как исследование; G04 реализована с измеренными ограничениями и собственным exit evidence. G05–G07 planned, автоматического старта нет. Dependencies отдельных задач, F20→F09, full G07 gates и отдельные M5 сохраняются. Shared API/storage/navigation edits последовательны; исходные cards/AC/estimates сохранены.

## MD-отчёты и чтение — 15.11.2026

`PAOS-REPORT-READ-FIX-2026-11-15`: implemented_current_host_verified. Report/read repair и Python-hook/document budget integration закрыты; full1453/skip1, fixtures91/91, transcripts26/26 и current-host positive/negative passed. Lightweight bounded repair без отдельной task matrix. [Evidence, ограничения и следующие рекомендации](research/product-agent-os-report-read-fix-2026-11-15.md). Rollback — только own hunks; чужие marker/UI/functional-plan изменения сохранить.

## Desktop UI/UX — внедрение 13.11.2026

[UI-01–UI-12 V3](docs/planning/2026-11-13-v3-ui-implementation-plan.md): локальный repair проверен; 85 экранов × 2 темы визуально сопоставлены. UI-01–UI-12 остаются in_progress до приёмки отмеченных отличий. [Evidence](design/2026-11-13-v3/implementation-evidence.md). UI-10: Sidebar и reduced motion проверены. API/backend не изменены. Rollback — own frontend hunks, без DB changes; M1–M5 не меняются.

## Startup UX — 13.11.2026

Локальное исправление: launcher → automatic guarded bootstrap → UI. Старый service завершать штатным Quit/restart; профиль сохраняется. Rollback только own hunks. [Проверки и handoff](research/product-agent-os-web-m1-execution-2026-11-11.md#запуск-без-ручного-сопряжения--2026-11-13). M5 queue/status без изменений.

Settings,13.11.2026: Settings UX slice реализован: native folder/scan и App draft handoff; проверки/границы — [owning report](research/product-agent-os-web-m1-execution-2026-11-11.md). M5 plan/cards без изменений; откат — только новые Settings hunks. Старый service завершить штатным Quit перед повторным запуском.

## GAP-06 acceptance и исправление проверок — 2026-11-10

GAP-06 принят владельцем; T34 и fresh-session activation отдельно открыты. Исправления locally verified: full 1450 tests (skip 1), fixtures 91/91, transcripts 26/26; актуальные проверки: [owning evidence](research/product-agent-os-audit-closeout-tooling-2026-11-10.md).

## PAOS-AUD-G9 — закрыта, owner accepted

G8 closed / owner accepted. G9 T01–T09 implemented_locally_verified; T10 owner accepted; T11–T16 implemented_locally_verified; T17 owner accepted; G9 closed. [Матрица G9](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md#paos-aud-g9) владеет статусами; [comparison/evidence](research/product-agent-os-g9-execution-report.md). Первоначальный пакет принят владельцем. Разрешённая последовательность T11–T17: T11 → T12 → T13/T14 → T15 → T16 → T17; реализация завершена; приёмка T17 и ограничения model behavior явно приняты владельцем. Fresh-session activation отдельно. M1 source authority/freeze сохраняется; полный M1 не prerequisite. Rollback текущего maintenance slice — только его hunks; target rollback по проверенному journal, без перезаписи последующих пользовательских правок.

## PAOS-AUD-G8 — verification / owner handoff, 2026-11-10

[Матрица T01–T14](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md) владеет статусами. [Отчёт реализации](research/product-agent-os-g8-execution-report.md) содержит проверки, ограничения и сравнение. G8 закрыта после проверок и явной приёмки; owner acceptance явно получена. Fresh-session activation отдельно. M1 может использовать согласованные document contracts; SQL projections и freeze cutover запрещают независимый file writer. Split текущей audit matrix отложен владельцем; её карточки не сокращены.

Уточнение владельца 10.11.2026: подробные матрицы в `docs/planning/` сохраняются целиком, default 40k size trigger исключён; оглавления/control-plane и explicit per-file limits сохраняют ограничения. Audit matrix в `research/` остаётся целой; split отложен, прежний preview не разрешён. G8-T14 и закрытие G8 явно приняты владельцем; fresh-session activation отдельно.

## Активная продуктовая очередь Web — 2026-11-10

Текущая группировка 13-11-2026: [M5 / план v0.9](docs/planning/product-agent-os-web-task-manager-plan-2026-11-09.md#paos-m5) — PAOS-0047/0052/0053, 60ч, все planned; 56tasks/12module groups/776ч сохранены. Порядок54–56 прежний; 0047 optional/admission-gated, независима от 0052→0053. Следующий team шаг — design gate0052, не запуск реализации. Прежние OPTIONAL/T1 и receipts ниже исторические; M4 не зависит от M5.

PAOS-0030: package179files/25.53MB, actual launcher/service88checks, native Cancel, two content revisions и rollback проверены. Следующая PAOS-0052 — PostgreSQL/pgvector team profile, отдельный T1 scope с согласованием размещения/embedding/privacy; local M4 от T1 не зависит. Другие55cards/estimates/order/groups сохраняются. [Evidence и release no-go](research/product-agent-os-web-m4-0030-execution-2026-11-12.md).

Исторический срез до PAOS-0030 (provenance сохранён): PAOS-0029 реализована и локально технически проверена: matrix1311/core136/states289 checks; keyboard task transition/workflow save, empty/loading/error/recovery и System/forced colors. Следующая PAOS-0030 «Упаковка и пилот»;0029/0046 implemented, пилот согласуется отдельно и AUTH-G1–G6 повторно проверяются. Остальные55cards/estimates/order/groups сохранены. [Evidence](research/product-agent-os-web-m4-0029-execution-2026-11-12.md).

Исторический срез до PAOS-0029 (provenance сохранён): PAOS-0028 реализована и технически проверена локально: integration112, workflow51, M4 synthetic/native51 и actual App46; native Start/Stop/ACK и data preservation. Следующая PAOS-0029 — доступность, языки и темы. Другие55cards/estimates/order/groups сохранены. [Evidence](research/product-agent-os-web-m3-0026-execution-2026-11-12.md). Human/release отдельно.

Исторический срез до PAOS-0028 (provenance сохранён): PAOS-0026 реализована и технически проверена локально: durable decisions, единый ответ S09/S22, expiry/CAS/identity fences. Следующая PAOS-0028 — интеграционная проверка пути; её dependencies сверены с матрицей. Другие55 cards, estimates/order/groups сохранены. [Evidence](research/product-agent-os-web-m3-0026-execution-2026-11-12.md). Human/commercial/release отдельно.

Исторический срез до PAOS-0026 (provenance сохранён): PAOS-0025 технически реализована: подтверждённый checkpoint продолжает ту же recipe после restart; исходный run не повторяется, cancel ждёт Stop ACK. [Evidence](research/product-agent-os-web-m3-0025-execution-2026-11-12.md). Следующая PAOS-0026 — решения и наблюдаемость автономности; зависимости0023/0025 выполнены. Другие55 задач, estimates/order/groups сохранены; human/commercial/release отдельно.

Исторический срез до PAOS-0025 (provenance сохранён): PAOS-0024 технически реализована: queue/assignments, immutable pins, dependency/WIP/ownership и до4 disjoint workspace writers. [Evidence](research/product-agent-os-web-m3-0024-execution-2026-11-12.md). Следующая PAOS-0025 — исполнение, восстановление и отмена отдельным scope; её зависимости0011/0024/0044 выполнены. Другие55 задач и оценки сохранены; human/commercial/release отдельно.

Исторический срез до PAOS-0024 (provenance сохранён): PAOS-0037 технически реализована: pinned recipes и bounded execution поверх PAOS-0023. [Контракт и evidence](research/product-agent-os-web-m3-0037-execution-2026-11-12.md). Следующая — PAOS-0024 (общая очередь), её реализация требует нового scope. PAOS-0025/0026/0028 остаются planned; M2 technical26/26 и прочие карточки сохраняют provenance.

Исторический срез до PAOS-0037 (provenance сохранён): Текущий M3 scope — PAOS-0023: policy preview/save, durable budgets/deadline и pause через existing App gateway. [Контракт, проверки и ограничения](research/product-agent-os-web-m3-0023-execution-2026-11-12.md). Следующая задача по утверждённой очереди — PAOS-0037; её реализация требует нового scope. PAOS-0024/0025/0026 остаются planned; M2 technical26/26 сохраняет исходный provenance.

Текущий PAOS-M2: PAOS-0019/0020/0021/0022/0027 technical implemented;26/26 вместе с [M2b](research/product-agent-os-web-m2b-execution-2026-11-12.md) (PAOS-0036/0009–0018) и [first10 M2](research/product-agent-os-web-m2-execution-2026-11-11.md). Все56 карточек/12групп/estimates сохранены. [M2c evidence](research/product-agent-os-web-m2c-execution-2026-11-12.md). Следующая стадия M3 отдельным scope; текущий запрос завершён. [PAOS-0046 review](research/product-agent-os-web-commercial-review-2026-11-11.md) сохраняет AUTH-G1–G6/C46-01–08/PAOS-0030, human/release. App consumer обязателен; installed npm Codex mismatch не repinned, exact cached native tuple отдельно.

Результат M1 до PAOS-0046: Актуализация 2026-11-11: PAOS-M1 — 18/18 technical implemented; PAOS-0042/0043/0044/0045 закрыты для App-active/PAOS-mediated commands после actual105/task39/data25/native/headless33/Web306 и separate-reused-context closed_allowed. WSA10050 missing endpoint локализован без системных изменений; существующий Desktop daemon не квалифицирован. App/consumer обязательны, API key/fallback нет. Следующая очередь — PAOS-0046 до M2; AUTH-G1–G6, human acceptance и release отдельно. Полные56 задач/12групп/estimates/другие52карточки сохранены. [Execution report](research/product-agent-os-web-m1-execution-2026-11-11.md).

Датированный baseline 10 ноября:

Source status: project-authored / order_approved; implementation_started, runtime qualification blocked.

Единственный владелец порядка и статусов — [Web-план v0.8](docs/planning/product-agent-os-web-task-manager-plan-2026-11-09.md) вместе с [JSON-матрицей](docs/planning/product-agent-os-web-task-manager-task-group-2026-11-09.json).

1. PAOS-0001 подтвердил persisted history и scoped project adapter. В PAOS-0004 проверена форма настроек, в PAOS-0040 — межпроцессное резервирование. PAOS-0054 проверил схему, маппинг событий и файловые возможности SQLite, остаётся `blocked` без native write/deny. Для зависимой runtime/storage интеграции нужен поддерживаемый Windows-контекст с рабочим MXC. [Наблюдения и следующие проверки](research/product-agent-os-web-m1-initial-qualification-2026-11-10.md).
2. Выполнить 18 задач M1 в утверждённом порядке с dependencies; PAOS-0045 — сквозная приёмка после data/recovery gates. PAOS-0002 ограничена M1 profile.
3. PAOS-0046 — первая задача после M1 и до M2; затем M2 (включая PAOS-0036), M3, M4. OPTIONAL и T1 — отдельные маршруты; повторный commercial review — PAOS-0030.

Уточнение исполнения 2026-11-11 по запросу владельца — продолжать локальную реализацию M1 до исполняемого пакета приёмки. Нативный MXC-прогон подтвердил запись внутри root и отказ снаружи. Отсутствующие поля полного manifest блокируют активацию зависимого runtime; локальные storage/UI/domain компоненты реализуются по согласованным интерфейсам и DAG. Неподдержанная capability сохраняет design issue и запрещает неявный fallback. Порядок исполнения не создаёт новых technical dependencies и не разрешает параллельную запись общих файлов.
Остальные Batch/Track очереди ниже сохранены как отдельные follow-ups. Они не запускаются автоматически и не добавляют gates в M1 без установленной зависимости. Предыдущие Web receipts: [аудит и архив control-plane](research/product-agent-os-control-plane-maintenance-2026-11-10.md).

Ранее квалифицированные компоненты PAOS-0039, PAOS-0041 сохраняют исходные receipts; их исторический scope не переопределён новым маршрутом.

Исторические scope anchors PAOS-0031 сохраняют свой provenance.

## PAOS-AUD-G7 — closed / owner accepted, 2026-11-10

G7 закрыта: T01–T08 implemented_locally_verified / owner_accepted. Keep tested local mechanisms; superiority insufficient_evidence. Fresh-session activation отдельная открытая задача, T34 no-go unchanged. [Evidence](research/product-agent-os-g7-execution-report-2026-11-09.md).

## PAOS-AUD-G6 — 2026-11-09

G6 partially_verified: GAP-06 implemented / owner accepted 10.11.2026; все три synthetic local pilots приняты владельцем. HOST-01 не является их зависимостью. T34 no-go и fresh-session activation HOST-01/HOST-02 остаются открытыми отдельно; manual_only сохраняется. [Результаты](docs/superpowers/specs/paos-aud-g6-pilot-results.json).

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

## PAOS-AUD-G5 — 2026-11-09

G5 F13/F14/F17 implemented_locally_verified. G6 частично выполнена; T34 и host gates остаются отдельными, пилоты приняты. Rollback только G5 hunks и локальная пересборка site. Current pointer закрепляет owning source revisions.

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

## PAOS-AUD-G4 — 2026-11-09

G4 F05/F09/F10/F15 implemented_locally_verified. G5 впоследствии выполнена. Legacy defaults сохранены; source baseline заморожен для будущего G6. Rollback только G4 hunks; current pointer закрепляет owning sources без вторых статусов.

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

<!-- product-agent-os:current-state:start -->
```json
{
  "schema_version": 1,
  "sources": [
    {
      "path": "docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md",
      "revision": "sha256:bb8d2bbdca5d882ccdb49281ef74271ec3c82ba1deb79ce0629123cf63677746",
      "task_prefixes": [
        "PAOS-AUD-"
      ]
    },
    {
      "path": "docs/superpowers/specs/batch42-instruction-tool-use-compliance-matrix.json",
      "revision": "sha256:b8321bf7eddce9cd697885ff01420e7d097d155bfa4a6ef890cabaa607717407"
    },
    {
      "path": "docs/planning/batch45-code-quality-runtime-recovery-task-group.json",
      "revision": "sha256:6452cb3bd6a1245fd050ae160e0994d6f33bf8c7787c4447982d1b67f7df840e"
    }
  ]
}
```
<!-- product-agent-os:current-state:end -->

## PAOS-AUD-G3 — 2026-11-09

PAOS-AUD-G3: F03/F08/F16 implemented_locally_verified. G4 впоследствии выполнена. Единственный current pointer выше хранит refs/revisions и ownership prefixes без вторых task statuses. Rollback: только G3 hunks поверх G1/G2; B42/B45 source JSON и параллельные Web файлы сохранить.

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

## PAOS-AUD-G2 — 2026-11-09

PAOS-AUD-G2: F01/F02/F04 implemented_locally_verified после локально завершённой G1; G3 впоследствии выполнена. Package остаётся в Codex compatibility format. Rollback: только G2 hunks, сохранить G1 и параллельные Web-документы. Host receipts — G6/AUD-HOST-01, distribution owner gate отдельно.

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

## PAOS-AUD-G1 — 2026-11-09

PAOS-AUD-G1: пять карточек F06/F12/F11/F07/F18 implemented_locally_verified. G2/F01 впоследствии закрыла MCP compatibility gap; текущие остатки — T34 и HOST-01/HOST-02. AUD-HOST-02 относится к G6. Rollback: только G1 hunks, сохранить чужие изменения.

[Owning plan и evidence](docs/planning/product-agent-os-audit-remediation-task-plan-2026-11-09.md).

## Session lifecycle isolation — 2026-11-09

`PAOS-SESSION-LIFECYCLE-2026-11-09`: bounded repair implemented and locally verified; M1 wireframes saved and statically checked. Full discovery: 1288 tests, one skip, exit 0; final affected suite: 236 passed. Current-host route observed; fresh-host multi-chat verification remains separate. [Owning scope, verification and rollback](research/product-agent-os-session-lifecycle-fix-2026-11-09.md). Existing package compatibility gap and parent GAP closure are unchanged. Next Web step: owner design review; no implementation queue approval.

## Completed ordinary route integration — 2026-11-05

`PAOS-ORD-01-06-2026-11-05`: implemented_locally_verified; final integrated verification passed. Scope is only PAOS-ORD-01 through PAOS-ORD-06 in [the owning plan](docs/planning/product-agent-os-ordinary-route-implementation-plan-2026-11-05.md). The opt-in task context connects existing T26/T27 selectors to the public contract CLI, scoped infrastructure proposals and compact authoring. T23-T29 are reused unchanged; GAP-01–GAP-05 now have a separate execution record above; T30-T34 remain unstarted. No publication, target apply, hook/cache activation or provider calls. Rollback only the ORD-owned changes against the recorded pre-slice baseline; preserve earlier docs/site work.

<!-- product-agent-os:start plan -->

## Purpose

`PLAN.md` is the compact sequencing and rollback layer for current Product-Agent OS work. It points to source-owned plans, backlogs, evidence packets and [current control-plane state](docs/product-agent-os/control-plane-current-state.md) for detailed history.

## Documentation refresh queue — 2026-11-03

`PAOS-DOCS-REFRESH-2026-11-03`: documentation_implemented_locally_verified (20/20). The [detailed RU/EN plan](docs/planning/2026-11-03-gpt6-documentation-refresh.md) owns all 20 task blocks; [task-group JSON](docs/planning/gpt6-documentation-refresh-task-group.json) owns machine status. Completed E0 baseline -> E1 controls/instructions -> E2 models -> E3 migration/evals -> E4 API/runtime/hooks -> E5 parity/navigation -> E6 checks and status. No model/runtime promotion. The subsequent authorized contract-alignment task owns PERM/MCP/MODEL/BASELINE repair; runtime activation and new API paths remain separate. Batch 45 T30 remains the next implementation dependency; this documentation queue does not execute T30-T34. Rollback only this documentation slice, preserving historical evidence and unrelated dirty changes.

## Current Planning Contract

- Work in focused slices with explicit scope, acceptance criteria, risks, rollback and verification gates.
- Use Product-Agent OS skills for requirements, implementation planning, test/eval design, docs maintenance, risk review and completion-skeptic loops when the task matches them.
- Keep historical batch matrices in source-owned files, not in this root plan.
- Use `overflow_refactor_required` when a root control-plane file is near budget: move cold detail to the owning docs/spec/backlog first, then update the compact root pointer.
- Do not create/switch branches, stage, commit, push, open PRs, mutate target workspaces, run browser automation, call providers/live APIs, publish, deploy or create automations without exact approval for that action.
- Preserve unrelated dirty work and record only the evidence needed for current handoff.

## Current State

Исторические записи и результаты ниже относятся к указанным срезам. Они не меняют очередь Web M1 и не являются проверками текущего запуска. При расхождении используются текущие owning artifacts; перенос истории не закрывает оставшиеся gates.


| Workstream | State | Planning impact |
| --- | --- | --- |
| Product identity and agent contract | Root `AGENTS.md` now defines this repository as the implementation, verification and evidence workspace for Product-Agent OS, separates the Russian knowledge base as a supporting surface, records the current local/manual claim ceiling, and distinguishes active `.codex/agents` roles from target-workspace agent templates. | Keep volatile route and batch evidence in the owning plans, packets and `RUNLOG.md`; do not turn product mission into a broad production-readiness claim. |
| Batch 35 / Batch 38 | `T10-LIVE-M41` is closed as `owner_closed_no_op_git_release_pr`; `B38-S2` cache refresh evidence is current and historical `blocked_pending_explicit_cache_mutation_approval` remains preserved in source history. | Future git writes need fresh preflight and exact approval; no remaining B38 cache refresh action is planned. |
| Batch 39 | Closed for manual owner-feedback testing only; release/distribution is `no_go`, owner feedback is `conditional_go`, runtime/browser pilot is `approval_required`. | Use `prod_test.md` and B39 S5 packets; do not claim release/runtime/browser readiness. |
| Batch 41 | First-run cockpit S9 modernization and Neural_Flow staged comparison are source-owned generated-artifact evidence. | Next decision is owner review or a separately approved browser/Cosmos.gl/WebGL/target-apply proof slice. |
| Batch 42 | Historical planning snapshot plus GAP-03 local execution evidence in the owning matrix. | Local source scope is authorized; metadata explicit-only correction is approved and locally verified; cache/global changes and fresh-host M06 remain separate gates. |
| Batch 44 | Self-Learning Loop S0-S7 are local/staged/manual evidence. | Continue with `B44-S8` closure/promotion decision only after owner review; no active automation or auto-apply. |
| Batch 45 | Professional Code Authoring remains advisory-only/no-go. T21 aborted on strict schema validation with `valid_pair_count=0`, `invalid_pair_count=8`, reviewer `0` and repo raw retention `0`; `B45-POSTQ4-T22-A02` remains no-go. A04 locally implements/focused-verifies T23/T24; `B45-CQRR-A05` locally implements/focused-verifies T25-T27: compact contract, project-native `present_unverified` stack/tool selector and risk-selected quality strategy; final T25-T27 combined route is 54 OK with independent local reviewer and completion-skeptic `GO_local_code_gate`. | A06 subsequently completed T28/T29 locally; current next dependency is T30. T30-T34 remain unstarted; T34 is exact-approval-only. The earlier A04/A05 evidence is historical. A04/A05 are no CLI/live/provider/external-reviewer/promotion proof and do not reverse T22 no-go. |
| Track 11 DOC-M25 | Root `site`, search and sitemap freshness are source-owned by the DOC-M25 packet. | Browser proof, broad scans, remediation, raw retention, publication, release/deploy and git actions remain separate. |
| GPT-5.6 system-file remediation | `GPT56-R1-R6-REMEDIATION-2026-08-05` is locally implemented and verified: active/generated config use one `workspace-write` permission model, generic defaults are Terra/medium, skill write authority and Docs MCP routing are explicit, semantic validation is active, and durable prompts are compact/phase-neutral. Plan: `docs/planning/2026-08-05-gpt56-r1-r6-remediation.md`; audit: `research/2026-07-23-codex-gpt-5p6-system-files-audit.md`. | Fresh-session MCP/`SessionStart` activation and same-effort/one-lower-effort behavioral comparison remain separate gates before any quality, cost, latency or promotion claim. |
| Lifecycle/control-plane sync | Current config-routed full 9-field Task Start Brief / 13-item Completion Ledger, concise ordinary route, advisory Stop. The older B45-S9-H01 correction-loop contract is superseded by lifecycle_parity.repair (2026-11-03). | Finish checks and control-plane sync before terminal reporting. The dated ACT-F1-F6 receipt covers the tested Desktop routes; new hook changes need their own exact-hash trust/fresh-host evidence. |

## Next Implementation Queue

Приоритетный маршрут — завершить оставшиеся gates PAOS-0045 в Web M1 v0.8; PAOS-0001/0054 native-offline qualification выполнена; PAOS-0041 local auth квалифицирован без provider inference. Таблица ниже сохраняет follow-ups других направлений.

| Slice | Next decision | Approval boundary | Source pointer |
| --- | --- | --- | --- |
| `B39-owner-feedback` | Run/review manual owner-feedback scenarios. | Runtime/browser pilot remains separate approval. | `prod_test.md`; `docs/superpowers/specs/batch39-s5-owner-feedback-test-plan.json`. |
| `B44-S8` | Review S7 manual pilot and decide promotion/no-go. | No scheduler, hooks, provider/model, target mutation, git/release/deploy/publish, external write or auto-apply. | `docs/superpowers/specs/batch44-self-learning-loop-approved-manual-pilot-summary.json`. |
| `B45-S8` | Promotion-grade eval task group is source-owned through strict-schema abort evidence: T18 eval design/strict schema, T19 cost/timeout/raw-temp-only retention, T20 A03 consumed cost-waived approval, T21 invalid-schema result and T22 A02 blocked/no-go decision. | No provider/model/reviewer call, runtime/browser, target, CI/blocker, git, release/deploy or automation unless strict output/schema handling is fixed or normalized and a new exact approval authorizes a rerun; T21 must produce a valid result before T22 reviewer gate can run. | `docs/planning/batch45-postq4-t16-t22-promotion-grade-eval-task-group.json`; `docs/superpowers/specs/batch45-postq4-t17-frozen-heldout-corpus.json`; `docs/superpowers/specs/batch45-postq4-t18-promotion-grade-eval-design.json`; `docs/superpowers/specs/batch45-postq4-t19-cost-timeout-retention-policy.json`; `docs/superpowers/specs/batch45-postq4-t20-promotion-grade-eval-approval-packet.json`; `docs/superpowers/specs/batch45-postq4-t20-promotion-grade-eval-approval-packet-1000s.json`; `docs/superpowers/specs/batch45-postq4-t20-promotion-grade-eval-approval-packet-cost-waived.json`; `docs/superpowers/specs/batch45-postq4-t21-promotion-grade-eval-run-preflight-blocked.json`; `docs/superpowers/specs/batch45-postq4-t21-promotion-grade-eval-run-preflight-timeout-mismatch.json`; `docs/superpowers/specs/batch45-postq4-t21-promotion-grade-eval-run-preflight-cost-unknown.json`; `docs/superpowers/specs/batch45-postq4-t21-promotion-grade-eval-results.json`; `docs/superpowers/specs/batch45-postq4-t22-promotion-grade-decision-packet.json`. |
| `B45-S9` | A04-A06 locally implement/focused-verify T23-T29. T28 repair replaced the unaccepted 196-record manifest/legacy T18-T22 block with semantic cases (families 34, exceptions 3, combined test LOC 5658); T29 adds deterministic promotion evidence with self-score diagnostic-only. Next dependency is T30. | Keep single-writer/two-repair budgets. T30-T33 remain local gates; T34 is exact-approval-required. No provider/model/reviewer, runtime/browser, target, Git, release/deploy or automation action is authorized. | `docs/planning/2026-08-17-product-agent-os-loop-remediation.md`; `docs/planning/2026-08-14-batch45-s9-c-test-metric-repair.md`; `docs/planning/batch45-code-quality-runtime-recovery-task-group.json`. |
| `Track11-after-DOC-M25` | Maintain source docs and generated-site boundary. | Browser proof, broad scans, dependency remediation, publication and release remain separate. | `docs/superpowers/specs/documentation-refresh-doc-m25-site-freshness-summary.json`. |
| `control-plane-overflow` | Keep `PLAN.md`, `RUNLOG.md`, `TEST.md`, `EVALS.md` under compact budgets after each task. | Size pressure is not permission to skip updates. | `docs/product-agent-os/control-plane-current-state.md`; `.codex/workflows/control-plane-sync.md`. |

## Batch 39 Ledger Rule

- `prod_test.md` is the required attempt/failure/fix/retest ledger for Batch 39.
- Real-project target evidence defaults to `read_only_target_discovery`; any target write, browser automation, provider/API, database, git, release, external write or target mutation action requires separate exact approval.
- Generated dashboards, reports and project graphs are orientation evidence unless backed by source artifacts, current command/runtime evidence or explicit accepted gaps.

## Source Planning Artifacts

| Artifact | Role |
| --- | --- |
| `REQUIREMENTS.md` | Current scope, acceptance and constraints. |
| `TEST.md` | Current verification commands and escalation rules. |
| `EVALS.md` | Current eval rubrics, thresholds and subjective gates. |
| `RUNLOG.md` | Current-cycle handoff and residual risks. |
| `AGENTS.md` | Durable operating rules and current operating status. |
| `docs/product-agent-os/control-plane-current-state.md` | Site-facing current state, source matrix and root-file compaction owner artifact. |
| `docs/planning/product-agent-os-track-8-detailed-backlog.md` | Track 8 detailed scenario/methodology history. |
| `docs/planning/product-agent-os-track-9-backlog.md` | Source-owned Track 9 methodology and verification history. |
| `docs/planning/product-agent-os-track-10-backlog.md` | Source-owned Track 10, Batch 35, Batch 38, Batch 39, Batch 40, Batch 41 and Batch 42 history. |
| `docs/planning/2026-06-20-track-11-documentation-architecture-refresh.md` | Active Track 11 docs architecture, Batch 44 and Batch 45 matrices. |
| `docs/sources/registry.md` and `docs/sources/registry.en.md` | Claim/source registry. |
| `docs/sources/product-agent-os-batch35-approval-packet-draft.md` | Batch 35 approval and execution packet. |
| `docs/superpowers/specs/*.json` | Source-owned evidence packets for current batch details. |
| `prod_test.md` | Batch 39 production test ledger. |
| `.codex/workflows/control-plane-sync.md` | Mandatory before-completion control-plane sync checklist. |

Evidence ownership stays source-routed; `git diff --check` remains part of docs/control-plane verification.

## Compatibility Anchors

These compact anchors support discovery and tests; they are not execution evidence by themselves:

- B37 task-matrix anchors: `B37-S1`, `B37-S2`, `B37-S3`, `B37-S4`, `B37-S5`, `T10-PLAN-M01..M03`, `T10-PLAN-M04..M05`, `T10-PLAN-M18`, `task-matrix contract`, `task-matrix-plan.md`.
- Batch 35/38 anchors: `T10-LIVE-M41`, `owner_closed_no_op_git_release_pr`, `B38-S1`, `B38-S2`, `B38-S3`, `B38-S4`, `B38-PILOT-NF01`, `blocked_pending_explicit_cache_mutation_approval`.
- Batch 39 anchors: `B39-S1`, `B39-S2`, `B39-S3`, `B39-S4`, `B39-S5`, `B39-TEST-M21-A01..A03`, `B39-TEST-M22-A01..A03`, `B39-TEST-M23..M33`, `B39-S4 hardening`.
- Batch 40/41/42 anchors: `B40-S5`, `manual_only`, `not_promoted`, `B41-S1..S9`, `B41-S5-M21..M23`, `B41-S6-M24..M30`, `B41-S7-M31..M40`, `B41-S8-M41..M47`, `B42-S1..S5`, `planned_task_matrix_added`.
- Track 11/B44/B45 anchors: `DOC-M25`, `B44-S0` through `B44-S8`, `B45-PCA-M24..M27`, `B45-PCA-M37-A01`, `B45-RETEST-Q0-Q2-A01`, `B45-RETEST-Q3-FIXTURE-STATIC-A01`, `B45-RETEST-Q4-PROJECT-SLICES-STATIC-A01`, `B45-POST-Q4-NEXT-TASKS-A01`, `B45-POSTQ4-T01-T04-A01`, `B45-POSTQ4-T05-A01`, `B45-POSTQ4-T05B-A01`, `B45-POSTQ4-T06-A01`, `B45-POSTQ4-T08-A01`, `B45-POSTQ4-T10-A01`, `B45-POSTQ4-T11-A01`, `B45-POSTQ4-T12-RUN-A01`, `B45-POSTQ4-T13-A01`, `B45-POSTQ4-T14-A01`, `B45-POSTQ4-T14-RUN-A01`, `B45-POSTQ4-T15-A01`, `B45-POSTQ4-T16-T22-A01`, `B45-POSTQ4-T17-A01`, `B45-POSTQ4-T18-A01`, `B45-POSTQ4-T19-A01`, `B45-POSTQ4-T20-A01`, `B45-POSTQ4-T20-A02`, `B45-POSTQ4-T20-A03`, `B45-POSTQ4-T21-PREFLIGHT-A01`, `B45-POSTQ4-T21-PREFLIGHT-A02`, `B45-POSTQ4-T21-PREFLIGHT-A03`, `B45-POSTQ4-T21-COST-WAIVED-RUN-A01`, `B45-POSTQ4-T22-A02`, `B45-CQRR-A01`, `B45-CQRR-A02`, `B45-CQRR-A03`, `B45-CQRR-T23..T34`.

## Rollback

- Revert only files touched by the current slice.
- Preserve unrelated dirty changes.
- Do not use destructive git operations without explicit approval.
- For target-workspace pilots, rollback must be defined before mutation and must name owner, files, commands and stop condition.

## Verification

For docs/control-plane changes, run:

```powershell
python -m unittest tests.product_agent_os.test_product_agent_os_docs -v
python -m unittest tests.product_agent_os.test_task_plan_lifecycle -v
python -m unittest tests.product_agent_os.test_lifecycle_hooks -v
python -m unittest tests.product_agent_os.test_infrastructure_templates -v
python tools\check_docs.py
git diff --check
```

Run strict MkDocs only when navigation, Mermaid diagrams, Markdown extensions, MkDocs config, localized nav, search/sitemap behavior or generated `site/` evidence changes.

<!-- product-agent-os:end plan -->
