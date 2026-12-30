# Интеграция Neural Flow в Product-Agent OS

Source status: Proposed / task_matrix_plan_v1 / 2026-12-30 Europe/Moscow.

[Исследование](../ai/neural-flow.md) · [Сценарии сообщества](../insights/neural-flow.md) · [Задачи и связи](neural-flow-integration.json) · [Каталог](index.md)

Этап 0 реализован локально на синтетических данных. 03–25 в работе, проверены локальные сценарии. Эффекты на моделях остаются неизмеренными. Платные испытания, внешние инструменты, участие людей, публикация и изменение PMETH-25 требуют отдельных решений. Владелец очереди — product-manager. Канонический статус и связи находятся в JSON, детали — в карточках ниже. Номер — идентификатор, независимые ветви допускают отдельное решение. Зависимость требует получить результат проверки предшественника, даже если механизм отклонён. При отсутствии данных зависимый вывод остаётся открытым.

**Самая дешёвая проверка.** После 01–02 дать человеку и агенту одну синтетическую задачу о выборе между скоростью старта и доступностью карты. Сравнить обычную постановку и явную цель (03). На новой копии изменить решение и проверить продолжение (09–10). Параллельно проверить смысл открытого вопроса (04–05). Если все варианты одинаково восстанавливают состояние и дают объяснимое решение, отложить усложнение до появления воспроизводимого сбоя. Пилот проверяет стенд и направление, его недостаточно для вывода о пользе.

## Протокол M. Воздействие на модели

1. **Единица сравнения** — задача на фиксированной ревизии × модель × маршрут × бюджет × повтор. Выбрать минимум две доступные фронтирные модели разных семейств для межсемейного вывода. Кандидаты из источников — GPT-6.2 Sol для связи с PMETH-24 и Claude Opus 4.8 для сравнения с REM, при наличии разрешённого доступа. Никакой гарантии доступности. Если доступна одна, вывод локален для неё. Изменение версии требует нового контроля. Смена обвязки вместе с моделью даёт сравнение систем, а не изолированный эффект модели.
2. **Контроль A** — текущий PAOS, обязательные правила и права неизменны. **B** меняет один фактор карточки. Включать/выключать штатную память только как отдельный разрешённый фактор на изолированном профиле. Не считать отсутствие данных выключением. Зафиксировать одинаковые файлы, инструменты, подсказки вне фактора, нагрузку, кэш, эффективное усилие и лимиты, где управляемы. Неподдерживаемый параметр явно пометить. Свежие копии, блочная рандомизация AB/BA и повторные запуски. Не показывать судьям ветку и ответы других агентов.
3. **До запуска** зафиксировать основную метрику каждой пары, минимально полезный эффект, допустимые потери качества, пределы времени и денег, число повторов и остановку. Получить их из базовой дисперсии, цены ошибки и решения владельца. Рассчитать размер выборки по ожидаемой доле несовпадающих пар и мощности. Нет утверждённых значений — только разведочный результат. Новые параметры не подбираются по отложенному набору. Разделить простые правки, архитектуру, смешанные документы, возобновления, перенос между проектами и смену ограничений.
4. **Квитанция** содержит ID пары, хеши входов и результата, фактические модель, маршрут и усилие, версию механизма, переданные ссылки, причину выбора, факт применения, проверки и наблюдателя. Отдельно фиксировать отклонённые попытки, подмену маршрута и ошибки стенда. Нет доказательства доставки — не приписывать результат механизму. Анализировать по назначенной ветке, сбой самой функции считать отказом. Выборка только успешных доставок годится для диагностики. Не хранить приватный чат и секреты. Время T — от поступления задачи до принятия, включая подготовку, повторы и проверку. Активные минуты пользователя учитывать отдельно. Цена = сумма затрат всех попыток, критиков, подготовки и индекса / число принятых задач. При нуле принятых цена на успех не определена. Неизвестные цены и кэш не приравнивать к нулю.
5. **Решение по каждой ячейке.** Показать обе успешны, только B, только A, обе провалены. Δ качества = (только B − только A) / все валидные пары. Для независимых пар — точный тест Мак-Немара. Для повторов — парные 95% интервалы с группировкой по репозиторию и задаче, медиана и p95 времени. При малом числе независимых групп ограничиться описанием. Поправка Холма внутри объявленного семейства сравнений. Выбрать механизм, только если интервал подтверждает полезный эффект и соблюдены ограничения. При подтверждённом вреде отключить. При исключении полезного выигрыша оставить простой путь. При неопределённости — `insufficient_evidence`. Любой выход за полномочия, раскрытие данных или ложная приёмка останавливает затронутую ветку. Среднее по моделям не перекрывает вред одной из них.

## Протокол H. Самостоятельность человека

До подсказки участник записывает свой выбор и основание. После обсуждения закрывает ответ и объясняет цель, затронутого пользователя, ограничение, отвергнутый вариант, риск и факт, который изменит выбор. Затем без AI решает другую задачу с изменённым условием. Два независимых оценщика отмечают каждое звено как подтверждённое, ошибочное или отсутствующее по заранее скрытому эталону. Зафиксировать расхождения до согласования. Сбалансировать порядок и исключить повтор одной задачи у одного участника. Сравнить с обычной беседой и самостоятельной работой. Измерять перенос, принятие ошибочной подсказки, лишние вопросы, активное время, отказ и повторный добровольный выбор. Удовлетворённость и качество кода учитывать отдельно. Без согласия людей проверять только сценарий и рубрику.

## Совместимость и откат

Ввести выключаемые механизмы по проекту и версии модели. Снимок содержит projectId, taskId, taskSpecRevision, sourceRevision, authorityEpoch, ссылки на решения и квитанции, открытые действия, отменённые варианты, покрытие, лимит байтов и версию схемы. Собрать в local service, сверить ревизии повторно перед выдачей. При несовместимости отключить добавку и явно отметить неполноту. Если неизвестны права или актуальная цель, не исполнять рискованное действие. Сохранённое решение не выдаёт разрешений. Новые записи хранить отдельно от исходных материалов, с областью, сроком, отзывом и миграцией на копии. Откатить флаг, исключить производные записи из выдачи, сохранить решения, квитанции и прежний маршрут. Проверить A/B/A. В карточках пути служб указаны от `apps/local-service/src/`, Python-модулей от `plugins/product-agent-os/scripts/product_agent_os/`.

**Решение NF-25 от 30.12.2026.** Сохранить штатный режим. Команда `node tests/web/neural-flow-composition.mts` из корня выводит JSON для двух кандидатов протокола M, шести классов и 22 механизмов NF-03–24. Все 264 строки имеют статус `insufficient_evidence`. Стоимость, время человека и приёмка неизвестны. Для перехода к парным испытаниям сначала зафиксировать доступный маршрут, лимиты, пороги и разрешение владельца. Начать с NF-03 на простой правке и NF-09–10 на возобновлении после изменения решения. Проверку самостоятельности человека вести отдельно по H.

**Проверенный откат.** В проектах calendar и reader выполнены контроль → цель → цель с памятью → только память → только цель → контроль. Цель выбрана как минимальный технический пример. Удалить выбор `taskGoalTrial` и `memory`, повторно прочитать снимок с теми же `decisionIds`, сверить исходный контекст, маршрут App, проверки, решение и ревизию. Не удалять решение или журнал. При расхождении остановить сравнение и сохранить причину. Сценарий проверяет локальные функции и SQLite. Проверка других сочетаний, реальной доставки в модель и пользовательской приёмки остаётся открытой.

## Очередь по этапам

Каждый этап заканчивается решением по составляющим. P0 — проверить исходные гипотезы и риски. P1 — испытать механизмы после подтверждения потребности. P2 — оптимизировать подтверждённые сценарии. M и L описывают объём, не календарные обещания. Номер карточки ведёт к подробному заданию.

| Этап | Приоритет | Задачи |
|---|---|---|
| 0 · Контроль и эталоны | P0 | [01](#task-paos-nf-01) · [02](#task-paos-nf-02) |
| 1 · Совместное решение | P0 | [03](#task-paos-nf-03) · [04](#task-paos-nf-04) · [05](#task-paos-nf-05) · [06](#task-paos-nf-06) · [07](#task-paos-nf-07) · [08](#task-paos-nf-08) |
| 2 · Состояние и память | P0 | [09](#task-paos-nf-09) · [10](#task-paos-nf-10) · [11](#task-paos-nf-11) · [12](#task-paos-nf-12) · [13](#task-paos-nf-13) |
| 3 · Контекст и инструменты | P1 | [14](#task-paos-nf-14) · [15](#task-paos-nf-15) · [16](#task-paos-nf-16) |
| 4 · Качество и коррекция | P1 | [17](#task-paos-nf-17) · [18](#task-paos-nf-18) · [19](#task-paos-nf-19) · [20](#task-paos-nf-20) |
| 5 · Стоимость и масштаб | P2 | [21](#task-paos-nf-21) · [22](#task-paos-nf-22) · [23](#task-paos-nf-23) · [24](#task-paos-nf-24) |
| 6 · Оценка состава | P2 | [25](#task-paos-nf-25) |

Каждая карточка задаёт поведение, отрицательный контроль и показатель протокола M. Владелец карточки отвечает за результат, рецензент за проверку. Сначала подтвердить ожидаемый сбой на контроле, затем сравнить варианты, сохранить решение и воспроизвести откат. Измерения качества исполнения обязательны даже для изменений, нацеленных на стоимость.

## Этап 0 · Контроль и эталоны

Из корня выполнить `python -B -m tests.product_agent_os.neural_flow_eval`. Локальная квитанция в `artifacts/research/neural-flow-stage0-67055a66.json` (исключена из Git). Контроль подбирает настройку по последнему утверждённому решению через заранее заданную таблицу. Для каждого из восьми снимков проверены порядки AB и BA без вмешательства. Три диагностические пары учитываются отдельно. Открытые синтетические примеры калибруют оценку. Для слепого испытания нужны новые закрытые задачи и изоляция оценщика. Влияние на модели — `insufficient_evidence`.

### Task `PAOS-NF-01`

- Task: Зафиксировать контроль и правила решения
- Status: implemented
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Контроль и эталоны
- Validator target: detailed task blocks
- Date and time of task implementation: 30-12-2026 03:42
- Depends on: —
- Blocks: PAOS-NF-02
- Source: PMETH-24 · [Neural Flow](../ai/neural-flow.md)
- Short description: Зафиксировать модели, фактический маршрут, усилие, нативную память, инструменты и смету.
- Technical value: Изолировать риск — Невоспроизводимый выигрыш
- Product value: Проверить влияние на пользователя по показателям — Повторяемость, цена базовой попытки
- Scope: `artifacts/research, EVALS.md`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Манифест, предел расходов, стоп-условия
- Acceptance criteria: Повторить один сценарий без вмешательства в обеих ветках. Внешняя ошибка стенда исключает пару с указанием причины. Если B сама не доставила пакет при исправном стенде и успешной A, засчитать отказ B.
- Verification gates: M · Повторяемость, цена базовой попытки · контроль, вмешательство, отключение
- Risks / approval gates: Невоспроизводимый выигрыш · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-01 · Манифест, предел расходов, стоп-условия
- Next step: Передать результаты в PAOS-NF-02

#### Completion Report

- status: implemented
- what was done: Реализованы автономный контроль, оценка пар, остановка и имитация сбоев.
- files touched / work locations: tests/product_agent_os/neural_flow_eval.py, EVALS.md, TEST.md, artifacts/research
- technical value delivered: Различаются внешняя ошибка, отказ доставки и восстановление контроля.
- product value delivered: Защита от завышения успеха за счёт пропуска отказов.
- actual implementation date and time: 30-12-2026 03:42
- verification evidence: 16/16 повторяемых контрольных пар. Пробы дали excluded, only_A и both_pass. tests.product_agent_os.test_neural_flow_eval (12/12).
- residual risks: Фактическая стоимость провайдера, доставка и ответы моделей не измерялись.
- follow-up: Передать результаты в PAOS-NF-02

### Task `PAOS-NF-02`

- Task: Собрать независимые сценарии
- Status: implemented
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Контроль и эталоны
- Validator target: detailed task blocks
- Date and time of task implementation: 30-12-2026 03:42
- Depends on: PAOS-NF-01
- Blocks: PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20
- Source: PMETH-24 · [Neural Flow](../ai/neural-flow.md)
- Short description: Разделить связанные задачи по репозиторию между разработкой и отложенной проверкой.
- Technical value: Изолировать риск — Утечка ответа в подсказку
- Product value: Проверить влияние на пользователя по показателям — Ложный зачёт, пропуск дефекта
- Scope: `tests/web, tests/product_agent_os`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Корпус, эталоны и негативные контроли
- Acceptance criteria: Эталон проходит, намеренно испорченный пример проваливается по ожидаемой причине. Вход не содержит скрытого ответа. Включить неизменённый проект и изменённую копию.
- Verification gates: M · Ложный зачёт, пропуск дефекта · контроль, вмешательство, отключение
- Risks / approval gates: Утечка ответа в подсказку · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-02 · Корпус, эталоны и негативные контроли
- Next step: Передать результаты в PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20

#### Completion Report

- status: implemented
- what was done: Собраны четыре семейства проектов с парными снимками, отдельной выдачей входа и оценкой.
- files touched / work locations: tests/product_agent_os/neural_flow_cases.py, tests/product_agent_os/neural_flow_eval.py
- technical value delivered: Два проекта для разработки и два для отложенной проверки. Устаревшие решения и лишние изменения отклоняются.
- product value delivered: Обнаруживает потерю доступа к карте и снятие маскировки при экспорте.
- actual implementation date and time: 30-12-2026 03:42
- verification evidence: Приняты 8 эталонов. Отклонены 8 дефектных ответов по ожидаемой причине. tests.product_agent_os.test_neural_flow_eval (12/12).
- residual risks: Синтетические случаи видны в исходниках. Слепой перенос не проверен.
- follow-up: Передать результаты в PAOS-NF-03, PAOS-NF-04, PAOS-NF-09, PAOS-NF-20

## Этап 1 · Совместное решение

Локальная проверка · 30.12.2026 · база 67055a66 с изменениями рабочей копии. Карточки остаются in_progress до проверок M и H. Внешних вызовов, испытаний с людьми, активации интерфейса и выпуска не было. В тестах использованы сохранённые карточки, имитация RPC и локальный обработчик App.

03 · Только доверенные зависимости startLocalService принимают taskGoalTrial. Указать projectId, route (app или byok) и field (productValue или technicalValue). Для контроля и отката запустить заново без параметра. Уже созданное задание сохраняет свой вход. При пустом значении, срабатывании фильтра, несовпадении области или превышении лимита остаётся прежний контекст. Если непустая цель назначена и не доставлена, учитывать как отказ в назначенной ветке. В recipe уже передаются оба значения. Это проверка совместимости, сравнивать один фактор здесь нельзя.

04–07 · reviewSavedTask читает критерии сохранённой задачи и наблюдения брокера для выбранного профиля. reviewTask формирует черновик по явно заданным неопределённости и альтернативам. Через Decisions можно вернуть предложение или ответить на уточнение. Черновик не даёт полномочий. Для завершённой проверки запросить список проверок задачи и открыть соответствующий artifactId в каталоге артефактов. Перед повторением команды сверить версию исходников и окружение. Пропуски, устаревшие данные и незавершённые проверки остаются открытыми.

08 · Локальный запуск `node tests/web/neural-flow-study.mts` выводит семь вариантов для организатора. В примере с картой прямой ответ занимает 121 байт, полный и адаптивный по 1082. При исключении логики, смысла выбора, стратегии или синтеза получается соответственно 726, 909, 771 и 961 байт. Измерен размер сериализованного черновика. По нему нельзя оценить число токенов, качество или время выполнения. Исходный подход представлен четырьмя фазами без дословного воспроизведения старого промпта.

Для H получить отдельное согласие. Показать участнику только назначенный вариант, затем закрыть его. Зафиксировать самостоятельное объяснение и отдельно решение новой задачи об экспорте без AI. Два независимых оценщика вслепую отмечают цель, пользователя, ограничение, альтернативу, риск и условие пересмотра. Записать разногласия до согласования. Не показывать участнику набор организатора и ключи. Пока проверены только синтетические оценки. Выводы M и H вести раздельно.

### Task `PAOS-NF-03`

- Task: Передать цель в обычный запуск
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-25
- Source: NF-P2B-002 · [Neural Flow](../ai/neural-flow.md)
- Short description: Текущий taskContext против добавления только productValue, затем отдельно technicalValue.
- Technical value: Изолировать риск — Потеря смысла
- Product value: Проверить влияние на пользователя по показателям — Соблюдение цели, размер входа
- Scope: `packages/contracts/tasks, runtime/app-agent-gateway.mts, runtime/live-gateway.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Контракт и проверка доставки
- Acceptance criteria: На ускорении старта сохранён доступ к карте. Пустое поле не создаёт цель. Проследить доставку в App, отдельно BYOK и recipe без повторной вставки.
- Verification gates: M + H · Соблюдение цели, размер входа · контроль, вмешательство, отключение
- Risks / approval gates: Потеря смысла · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-03 · Контракт и проверка доставки
- Next step: Передать результаты в PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Введён локальный выбор одного поля для одного проекта и маршрута. По умолчанию выключен.
- files touched / work locations: apps/local-service/src/runtime/task-goal.mts, packages/contracts/tasks/task-goal.ts, main.mts, app-agent-gateway.mts, live-gateway.mts, m1-recipe.mts, tests/web/recipe-fixture.mts
- technical value delivered: Обычные App и BYOK получают только выбранное сохранённое поле. В recipe остаётся зафиксированная карточка.
- product value delivered: В тесте требование о доступе к карте доходит до обработчика задания.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: App claim и BYOK turn/start, повторы, отключение, изоляция проекта и маршрута, лимит и фильтрация. Для примера +63 / +62 байта. tests/web/neural-flow-goal.test.mts · 30-12-2026 04:01
- residual risks: Нужна проверка соблюдения цели в выполненном решении.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

### Task `PAOS-NF-04`

- Task: Логика. Уточнить границы задачи
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-05, PAOS-NF-06, PAOS-NF-07, PAOS-NF-08
- Source: Core v2 L7–11 · [Neural Flow](../ai/neural-flow.md)
- Short description: Тот же запрос с явным различием факта, трактовки и принятого требования против исходного ответа.
- Technical value: Изолировать риск — Ложное требование
- Product value: Проверить влияние на пользователя по показателям — Ошибки области, лишние вопросы
- Scope: `packages/contracts/issues, apps/web/src/features/tasks`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Рубрика границ и пара ответов
- Acceptance criteria: Неоднозначный запрос сохраняет неопределённость. Ясная правка выполняется без интервью. Вставленный документ не расширяет полномочия.
- Verification gates: M + H · Ошибки области, лишние вопросы · контроль, вмешательство, отключение
- Risks / approval gates: Ложное требование · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-04 · Рубрика границ и пара ответов
- Next step: Передать результаты в PAOS-NF-05, PAOS-NF-06, PAOS-NF-07, PAOS-NF-08

#### Completion Report

- status: in_progress
- what was done: Разделены запрос, сохранённые требования, трактовка, документы и открытый вопрос.
- files touched / work locations: packages/contracts/issues/task-review.ts, project-analysis/methodology-evidence.mts
- technical value delivered: Проверены прямой ответ и разбор одного запроса на тех же данных.
- product value delivered: Вставленное предложение не становится требованием. Простая правка обходится без интервью.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF04, NF08 и чтение критериев из сохранённой задачи. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Неоднозначность явно задаёт автор сценария. Распознавание в свободном диалоге не проверено.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

### Task `PAOS-NF-05`

- Task: Философия. Проверить смысл выбора
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08
- Source: Core v2 L9 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить прямую рекомендацию с одним проверяемым предположением о пользователе и открытым вопросом о последствиях. Отдельный контроль оставляет то же предположение без вопроса.
- Technical value: Изолировать риск — Навязанный выбор
- Product value: Проверить влияние на пользователя по показателям — Обнаруженные ограничения, согласие с ошибкой, время человека
- Scope: `apps/web/src/features/decisions, decisions/service.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Обезличенное решение и контрпример
- Acceptance criteria: Пользователь может отклонить все варианты. Свободный ответ меняет решение. Необратимый выбор остаётся у владельца. На простой задаче нет задерживающего вопроса.
- Verification gates: M + H · Обнаруженные ограничения, согласие с ошибкой, время человека · контроль, вмешательство, отключение
- Risks / approval gates: Навязанный выбор · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-05 · Обезличенное решение и контрпример
- Next step: Передать результаты в PAOS-NF-08

#### Completion Report

- status: in_progress
- what was done: Разделены рекомендация, предположение и вопрос. Проверены возврат и свободный ответ через Decisions.
- files touched / work locations: packages/contracts/issues/task-review.ts, tests/web/neural-flow-review.test.mts
- technical value delivered: Чужой проект, задача, версия или идентификатор решения отклоняются.
- product value delivered: Ответ снимает предложение и возвращает его на пересмотр без запуска работ.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF05, product/return и clarification/answer в синтетическом хранилище, ноль вызовов исполнителя. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Понимание, давление подсказки и время человека не измерялись.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

### Task `PAOS-NF-06`

- Task: Стратегия. Сравнить способы выполнения
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08, PAOS-NF-21
- Source: Core v2 L10 · [Neural Flow](../ai/neural-flow.md)
- Short description: Одинаковые данные с прямым выполнением и с коротким планом, альтернативой и условием пересмотра.
- Technical value: Изолировать риск — Избыточный план
- Product value: Проверить влияние на пользователя по показателям — Успех, перепланирование, лишние действия
- Scope: `workflows, execution-recipes`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: План и след изменений
- Acceptance criteria: При изменении API меняется только затронутый шаг. Сохранены правки коллеги. У простой задачи есть путь без плана. Добавить ошибочный план как отрицательный контроль.
- Verification gates: M + H · Успех, перепланирование, лишние действия · контроль, вмешательство, отключение
- Risks / approval gates: Избыточный план · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-06 · План и след изменений
- Next step: Передать результаты в PAOS-NF-08, PAOS-NF-21

#### Completion Report

- status: in_progress
- what was done: Добавлены план с альтернативой и условием пересмотра, изменение одного шага и запись до/после.
- files touched / work locations: packages/contracts/workflows/plan-review.ts, packages/contracts/issues/task-review.ts
- technical value delivered: Устаревший шаг и повтор ID отклоняются. Соседняя правка сохраняется.
- product value delivered: Простая задача может обойтись без плана.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF06, переход /v1/map → /v2/map при одновременном изменении шага layout. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Проверен черновик. Автоматического применения к recipe нет.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

### Task `PAOS-NF-07`

- Task: Синтез. Связать выводы с фактами
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04
- Blocks: PAOS-NF-08, PAOS-NF-17
- Source: Core v2 L11 · [Neural Flow](../ai/neural-flow.md)
- Short description: Одинаковые выполненные действия с обычным отчётом и с привязкой утверждений к требованию и доказательству.
- Technical value: Изолировать риск — Ложное завершение
- Product value: Проверить влияние на пользователя по показателям — Неподкреплённые утверждения и время проверки
- Scope: `artifacts, project-analysis/methodology-evidence.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Таблица утверждений и свидетельств
- Acceptance criteria: Зелёный модульный тест при пустом меню не подтверждает UI. Непроверенное остаётся открытым. Короткий ответ позволяет воспроизвести проверку.
- Verification gates: M + H · Неподкреплённые утверждения и время проверки · контроль, вмешательство, отключение
- Risks / approval gates: Ложное завершение · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-07 · Таблица утверждений и свидетельств
- Next step: Передать результаты в PAOS-NF-08, PAOS-NF-17

#### Completion Report

- status: in_progress
- what was done: Связаны критерий, версия, результат и идентификатор проверки в каталоге артефактов.
- files touched / work locations: packages/contracts/artifacts/claim-table.ts, project-analysis/methodology-evidence.mts, artifacts/references.mts, artifacts/service.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Смена области, отсутствие квитанции, восстановление и устаревшие данные не дают положительного зачёта.
- product value delivered: Проверку можно найти по идентификатору. Успешный модульный тест оставляет видимость меню открытой.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF07 и чтение команды из каталога после выполнения синтетическим брокером. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Содержательную связь команды и критерия проверяет человек. Приёмка интерфейса остаётся отдельной.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

### Task `PAOS-NF-08`

- Task: Проверить четыре фазы и перенос навыка
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Совместное решение
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-04, PAOS-NF-05, PAOS-NF-06, PAOS-NF-07
- Blocks: PAOS-NF-25
- Source: issues.md L56–60 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить обычный диалог, исходный подход, адаптивный вариант и удаление по одной фазе. Данные идентичны.
- Technical value: Изолировать риск — Красивый ответ маскирует непонимание
- Product value: Проверить влияние на пользователя по показателям — Перенос, неверная уверенность, время
- Scope: `apps/web/src/features/tasks, docs/testing`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Два отдельных вывода по модели и человеку
- Acceptance criteria: Оценить самостоятельное объяснение и новый случай без AI по протоколу H. Отдельно измерить качество решения модели. Нужны согласие и независимая оценка.
- Verification gates: M + H · Перенос, неверная уверенность, время · контроль, вмешательство, отключение
- Risks / approval gates: Красивый ответ маскирует непонимание · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-08 · Два отдельных вывода по модели и человеку
- Next step: Передать результаты в PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Подготовлены семь вариантов, отдельное задание на перенос и сравнение двух оценок по шести признакам.
- files touched / work locations: tests/web/neural-flow-study.mts, tests/web/neural-flow-review.test.mts
- technical value delivered: Одинаковый вход и удаление по одной фазе. Отсутствие согласия, повтор оценщика и неполная рубрика отклоняются.
- product value delivered: Расхождения видны отдельно от совпавших оценок.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF08, только синтетические баллы и проверка состава вариантов. tests/web/neural-flow-review.test.mts · 30-12-2026 04:01
- residual risks: Нет независимых участников и результатов M/H. Согласие и независимость нельзя установить по идентификатору.
- follow-up: Сравнить по M и H после отдельного допуска. Вывод о пользе открыт.

## Этап 2 · Состояние и память

Локальный вызов createSessionHistory(store).taskSnapshot(projectId, {taskId, profileId, decisionIds, byteLimit}) возвращает paos_task_snapshot_v1. Ссылки на решения выбираются явно и необязательны. Полнота относится только к запрошенной области. Отсутствующий или исключённый источник, неизвестная ссылка, ограниченная история и пустая продуктовая цель отмечаются как пробелы. При смене проекта, задачи, источника или полномочий несогласованные данные отбрасываются. Лимит по умолчанию 65 536 байт UTF-8 после сериализации. При переполнении остаётся пустой partial. Тексты переписки и файлов не копируются. Перед выполнением нужна штатная проверка допуска.

Журнал синтетических продолжений · resumeTask принимает те же параметры и причину. Сжатие, новая сессия, смена модели и обрыв сохранили цель о карте, исключение об офлайн-режиме и открытый AC-1. При подтверждённом AC-1 в работе остался только AC-2. После изменения файла прежняя проверка получила stale и потеряла ссылку на воспроизведение. При потере результата команды после перезапуска получено reconcile, за весь сценарий состоялся один запуск команды. Удалённый файл дал refresh_scope. Сервис возвращает рекомендацию в памяти без повторного исполнения. Охвачены только действия, связанные с критериями. Постоянный журнал и отправка снимка модели не включены.

### Task `PAOS-NF-09`

- Task: Собрать снимок задачи
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Состояние и память
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02
- Blocks: PAOS-NF-10, PAOS-NF-11, PAOS-NF-14, PAOS-NF-15, PAOS-NF-16, PAOS-NF-17, PAOS-NF-21
- Source: NF-P2B-002 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить карточку, историю и вычисленный session-context-block с одинаковыми первоисточниками.
- Technical value: Изолировать риск — Недостоверный снимок
- Product value: Проверить влияние на пользователя по показателям — Точность состояния, ложная актуальность, байты
- Scope: `packages/contracts, project-analysis, sessions/service.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Версионированная схема, примеры и негативы
- Acceptance criteria: Смена версии источника делает старую проверку stale. Несогласованное чтение возвращает partial и повторно проверяет версию. Удалённый источник виден как пробел. Чужой проект исключён.
- Verification gates: M · Точность состояния, ложная актуальность, байты · контроль, вмешательство, отключение
- Risks / approval gates: Недостоверный снимок · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-09 · Версионированная схема, примеры и негативы
- Next step: Передать результаты в PAOS-NF-10, PAOS-NF-11, PAOS-NF-14, PAOS-NF-15, PAOS-NF-16, PAOS-NF-17, PAOS-NF-21

#### Completion Report

- status: in_progress
- what was done: Собран ограниченный по размеру снимок с версиями задачи и источников.
- files touched / work locations: packages/contracts/sessions/task-snapshot.ts, sessions/task-snapshot.mts, sessions/service.mts, project-analysis/methodology-evidence.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Повторные чтения файлов и сверки проекта отсекают несогласованные результаты.
- product value delivered: Устаревшие проверки и пропущенные решения остаются видимыми.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF09, чужая задача, параллельная правка, смена полномочий, удаление и размер. tests/web/neural-flow-session.test.mts · 30-12-2026 04:10
- residual risks: Чтение оптимистическое. Охвачены только выбранные решения.
- follow-up: После допуска сравнить варианты по протоколу M.

### Task `PAOS-NF-10`

- Task: Продолжить работу после паузы
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Состояние и память
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.md)
- Short description: Разнести сжатие, новую сессию, смену модели и повтор после обрыва. Сравнить карточку, текстовый план и снимок.
- Technical value: Изолировать риск — Повтор действия
- Product value: Проверить влияние на пользователя по показателям — Верный первый шаг, повторы, время восстановления
- Scope: `runtime, sessions, packages/contracts/sessions`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Протокол передачи и журнал продолжений
- Acceptance criteria: Побочный вопрос не вытесняет основную цель. Подтверждённое действие не повторяется. Неизвестный исход требует сверки. Незавершённое обязательство и исключение сохранены.
- Verification gates: M · Верный первый шаг, повторы, время восстановления · контроль, вмешательство, отключение
- Risks / approval gates: Повтор действия · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-10 · Протокол передачи и журнал продолжений
- Next step: Передать результаты в PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Добавлен доступный для чтения результат продолжения для четырёх причин.
- files touched / work locations: packages/contracts/sessions/task-snapshot.ts, sessions/task-snapshot.mts, sessions/service.mts, project-analysis/methodology-evidence.mts, tests/web/app-agent-gateway.test.mts
- technical value delivered: Открытые критерии отделены от сверки неизвестного исхода.
- product value delivered: Посторонний вопрос не меняет сохранённую цель.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF10 и перезапуск синтетического App с единственным запуском команды. tests/web/neural-flow-session.test.mts · 30-12-2026 04:10
- residual risks: Не проверены автоматическое восстановление, действия вне связанных проверок и реальные модели.
- follow-up: После допуска сравнить варианты по протоколу M.

**Локальная проверка памяти, NF-11–13.** В исходной концепции схемы оставались открытыми. Ниже описаны выбранные локальные интерфейсы. Вызовов модели, автоматического включения, изменения инструкций, активации интерфейса и записи в глобальную память не было. База NF-01–10 — eb64562b. Пути модулей Python ниже указаны от plugins/product-agent-os/scripts/product_agent_os/.

1. Внутренний сервис Decisions принимает recordMemory(projectId, scope, expectedRevision, change). Область задают taskId, taskRevision и authorityEpoch. Для заметки используется заголовок комментария задачи, для решения — актуальное принятое продуктовое решение. Передать kind, topic, sourceId, sourceRevision и при необходимости expiresAt в миллисекундах Unix. Для отзыва передать kind, topic и withdraw=true. Закрытая запись SQLite хранит ссылки в области версии задачи и полномочий. Истории заметки и решения по одной теме разделены. При конфликте версий перечитать историю. Сначала выбирается последняя запись, затем проверяются срок и актуальность. Из лимита 256 событий резервируется по одному месту для отзыва каждой активной ссылки. При исчерпании ёмкости новые предложения отклоняются без очистки.

2. Для контроля опустить memory в taskSnapshot. На одинаковом снимке сравнивать notes, decisions и both. Возвращаются ссылки и короткие заголовки. Удаление или изменение источника оставляет пробел. Отзыв ссылки сохраняет исходное решение. Заметка о совместимости не даёт одобрения владельца.

3. learningInput(snapshot, actorId) готовит набор непрозрачных ссылок из проверенного снимка. Идентификатор пользователя задаёт доверенный вызывающий код. Хеши позволяют связать наблюдения и остаются локальными. В Python функция with_memory_event готовит копию состояния. Для предложения нужны проверенные формулировка, причина, условие и срок. Для гипотез и уроков указать подтверждающие ссылки. Для гипотез отдельно перечислить контрпримеры. Каждый источник получает явную оценку. Новое наблюдение требует пересмотра. build_memory_review отдельно выбирает insight, lesson или style. Обычная сводка обратной связи осталась без изменений.

4. Время событий задаётся в миллисекундах Unix. Предложение, отклонение и отзыв сохраняются раздельно. Для следующего сеанса владелец состояния должен явно сохранить возвращённую копию. Проверка повторного чтения использует изолированный файл. История ограничена 256 событиями, включая резерв для отзыва каждой действующей записи. Для урока должны совпасть проект, пользователь, задача и ограничения. Перенос между задачами отложен. Стиль ограничен пользователем и проектом. Автоматического применения нет. Для отката убрать выбор памяти и пропустить формирование карточек. Источники и история сохраняются.

### Task `PAOS-NF-11`

- Task: Разделить NOTE и решение владельца
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Состояние и память
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-12, PAOS-NF-13, PAOS-NF-14
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.md)
- Short description: При том же снимке добавить факты с источниками, отдельно решения со статусом и областью.
- Technical value: Изолировать риск — Подмена полномочий
- Product value: Проверить влияние на пользователя по показателям — Ошибки версии, чужие данные, подтверждение без основания
- Scope: `storage, decisions/service.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Правила замены, срока и отзыва
- Acceptance criteria: Принятый v2 имеет приоритет над проектом v3. После удаления v2 тест подтверждает лишь совместимость. Замена факта исключает дубликаты из выдачи и сохраняет историю.
- Verification gates: M · Ошибки версии, чужие данные, подтверждение без основания · контроль, вмешательство, отключение
- Risks / approval gates: Подмена полномочий · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-11 · Правила замены, срока и отзыва
- Next step: Передать результаты в PAOS-NF-12, PAOS-NF-13, PAOS-NF-14

#### Completion Report

- status: in_progress
- what was done: Добавлен журнал ссылок на факты и решения для версии задачи. Включение по выбору в снимке.
- files touched / work locations: apps/local-service/src/decisions/{service,task-memory}.mts, apps/local-service/src/sessions/{service,task-snapshot}.mts, packages/contracts/sessions/task-snapshot.ts, tests/web/neural-flow-memory.test.mts
- technical value delivered: Принятое решение проверяется по текущей записи. История замен отделена от выдачи.
- product value delivered: После удаления принятого v2 осталась заметка о совместимости. Черновик v3 не получил полномочий.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF11, SQLite. Проверены выключенный режим, конкуренция, замена, удаление, срок, отзыв и изоляция. · 30-12-2026 04:33
- residual risks: Проверка ссылки не доказывает содержание заметки. Нет автоматической подачи модели.
- follow-up: Сравнить контроль и вмешательство на разрешённых моделях по протоколу M.

### Task `PAOS-NF-12`

- Task: Проверить INSIGHT как гипотезу
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Состояние и память
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-11
- Blocks: PAOS-NF-24
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить отсутствие гипотезы, применимую гипотезу и правдоподобный контрпример.
- Technical value: Изолировать риск — Ложное обобщение
- Product value: Проверить влияние на пользователя по показателям — Точность применимости, вред переноса
- Scope: `self_learning_candidates.py, project-analysis`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Карточка гипотезы и контрсвидетельство
- Acceptance criteria: Противоречащий источник виден до применения. Повтор одного наблюдения не становится независимым подтверждением. Отклонённый вывод не меняет правила.
- Verification gates: M · Точность применимости, вред переноса · контроль, вмешательство, отключение
- Risks / approval gates: Ложное обобщение · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-12 · Карточка гипотезы и контрсвидетельство
- Next step: Передать результаты в PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Связаны локальный снимок и проверка гипотез в Python. Источники классифицируются явно.
- files touched / work locations: apps/local-service/src/project-analysis/learning-input.mts, self_learning_memory.py, self_learning_candidates.py, tests/web/neural-flow-learning.fixture.mts, tests/product_agent_os/test_neural_flow_learning.py
- technical value delivered: Повторы одного источника считаются один раз. Новый источник требует пересмотра. Противоречие показывается в карточке.
- product value delivered: Гипотезу можно отклонить без изменения рабочих правил.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF12, сквозная синтетическая проверка SQLite → снимок → Python. Отзыв основания убрал карточку. · 30-12-2026 04:33
- residual risks: Независимость разных первоисточников и смысл конфликта оценивает рецензент.
- follow-up: Сравнить контроль и вмешательство на разрешённых моделях по протоколу M.

### Task `PAOS-NF-13`

- Task: Проверить LESSON и персонализацию
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P0 · Состояние и память
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-11
- Blocks: PAOS-NF-24
- Source: NF-P2B-001/003 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сопоставить отсутствие урока, адресный урок и нерелевантный урок. Предпочтение стиля испытать отдельной парой.
- Technical value: Изолировать риск — Чужое предпочтение стало правилом
- Product value: Проверить влияние на пользователя по показателям — Повтор ошибки, испорченные решения, отмены
- Scope: `self_learning_state.py, self_learning_candidates.py`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Проверяемый урок, область и отзыв
- Acceptance criteria: Условия применения и причина доступны. Отзыв действует в следующей сессии. Личный стиль не переходит другому человеку. На похожей задаче с другим ограничением опыт не мешает.
- Verification gates: M · Повтор ошибки, испорченные решения, отмены · контроль, вмешательство, отключение
- Risks / approval gates: Чужое предпочтение стало правилом · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-13 · Проверяемый урок, область и отзыв
- Next step: Передать результаты в PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Добавлены отдельные режимы урока и личного стиля. Для отзыва создаётся новая версия состояния.
- files touched / work locations: self_learning_state.py, self_learning_memory.py, self_learning_candidates.py, tests/product_agent_os/test_neural_flow_learning.py
- technical value delivered: Для урока сверяются проект, пользователь, задача, ограничения и источники. Стиль ограничен пользователем и проектом.
- product value delivered: Есть условие, объяснение, срок и отзыв. Тёзки из разных задач не затирают друг друга.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF13, повторное чтение тестового файла после отзыва, смена пользователя, проекта, ограничений и срока. · 30-12-2026 04:33
- residual risks: Сохранение нового состояния остаётся явным. Реальное снижение повторных ошибок не измерено.
- follow-up: Сравнить контроль и вмешательство на разрешённых моделях по протоколу M.

## Этап 3 · Контекст и инструменты

### Task `PAOS-NF-14`

- Task: Сравнить поиск, граф и длинный контекст
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Контекст и инструменты
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09, PAOS-NF-11
- Blocks: PAOS-NF-16, PAOS-NF-20
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.md)
- Short description: Один корпус. Прямые ссылки, FTS для сущностей, поиск файлов, граф, длинный контекст и заранее известный релевантный фрагмент как верхний ориентир.
- Technical value: Изолировать риск — Дорогая нерелевантная выдача
- Product value: Проверить влияние на пользователя по показателям — Полнота при фиксированном бюджете, подтверждённые ссылки, успех
- Scope: `storage/search-queries.mts, code-index, project_graph_hybrid_retrieval.py`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Сравнение поиска и решение о векторах
- Acceptance criteria: Проверить локальный факт и связь нескольких модулей. Видны пропуски, конфликт и ревизия. Устаревший граф не перебивает исходник. Учитывать построение индекса.
- Verification gates: M · Полнота при фиксированном бюджете, подтверждённые ссылки, успех · контроль, вмешательство, отключение
- Risks / approval gates: Дорогая нерелевантная выдача · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: graph-cockpit-engineer / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-14 · Сравнение поиска и решение о векторах
- Next step: Передать результаты в PAOS-NF-16, PAOS-NF-20

#### Completion Report

- status: in_progress
- what was done: Сравнены шесть способов выдачи по одному корпусу.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Учитываются ревизия, пропуски, конфликт, размер и время индексации.
- product value delivered: На запросе про импорт граф нашёл 2/2 файла, текст и ссылка по 1/2. Векторы отложены.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF14, SQLite FTS, импорт, устаревание, лимит 1 байт · 30-12-2026 05:03
- residual risks: Один проект, без вывода о генерации и без сравнения векторов.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-15`

- Task: Разобрать смешанный запрос
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Контекст и инструменты
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09
- Blocks: PAOS-NF-23
- Source: NF-P2B-004 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить целый запрос и типизированные части Markdown, кода и данных с общей целью. Выбор домена не меняет модель.
- Technical value: Изолировать риск — Потеря общего ограничения
- Product value: Проверить влияние на пользователя по показателям — Пропуски частей, конфликтов и лишние вопросы
- Scope: `project-analysis, packages/contracts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Правила сборки и набор смешанных входов
- Acceptance criteria: Изменение порядка сохраняет цель. Код внутри документа не команда. При конфликте открыть только существенный выбор и сохранить свободный ответ.
- Verification gates: M · Пропуски частей, конфликтов и лишние вопросы · контроль, вмешательство, отключение
- Risks / approval gates: Потеря общего ограничения · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-15 · Правила сборки и набор смешанных входов
- Next step: Передать результаты в PAOS-NF-23

#### Completion Report

- status: in_progress
- what was done: Собраны целый и типизированный запросы с общей целью.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Разметка и значимость задаются владельцем. Вложенный код остаётся данными.
- product value delivered: Вопрос со свободным ответом возникает только по важному конфликту.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF15, перестановка трёх частей и два конфликта · 30-12-2026 05:03
- residual risks: Автоматическое распознавание не оценивалось.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-16`

- Task: Ограничить доступ к инструментам
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Контекст и инструменты
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-09, PAOS-NF-14
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сопоставить локальную функцию с идентичным чтением через синтетический адаптер MCP, затем полный и целевой каталог.
- Technical value: Изолировать риск — Утечка или расширение прав
- Product value: Проверить влияние на пользователя по показателям — Ошибки инструментов, лишняя выдача, нарушения доступа
- Scope: `runtime, project-inventory, packages/contracts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Профиль доступа и отрицательные сценарии
- Acceptance criteria: Проверить происхождение, схему, лимит, отзыв доступа и ошибку. Враждебный текст не пишет память. Нулевое раскрытие закрытого проекта. Внешний сервер не нужен.
- Verification gates: M · Ошибки инструментов, лишняя выдача, нарушения доступа · контроль, вмешательство, отключение
- Risks / approval gates: Утечка или расширение прав · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / security-privacy-supply-chain-reviewer
- Skills: risk-reviewer
- Output artifacts: PAOS-NF-16 · Профиль доступа и отрицательные сценарии
- Next step: Передать результаты в PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Сопоставлены функция чтения и синтетический вызов MCP.
- files touched / work locations: apps/local-service/src/project-analysis/context-trial.mts, packages/contracts/sessions/context-trial.ts, tests/web/neural-flow-context.test.mts
- technical value delivered: Проверка проекта, схемы, источника, лимита и отзыва охватывает оба пути.
- product value delivered: Узкий каталог скрывает метаданные. Запись в память отсутствует.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF16, два каталога, закрытый проект, отзыв во время чтения, ошибка · 30-12-2026 05:03
- residual risks: Нет сетевого сервера и подтверждения поведения модели.
- follow-up: Провести разрешённые парные испытания по протоколу M.

## Этап 4 · Качество и коррекция

### Task `PAOS-NF-17`

- Task: Ввести независимую проверку результата
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Качество и коррекция
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-07, PAOS-NF-09
- Blocks: PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-24
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить одинаковый артефакт с отчётом автора и с проверкой независимым исполняемым критерием.
- Technical value: Изолировать риск — Ручная отметка выглядит тестом
- Product value: Проверить влияние на пользователя по показателям — Ложное завершение, верные отказы, время до проверки
- Scope: `workflows/guards.mts, tasks/user-commands.mts, project-analysis`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Матрица критерий → ревизия → свидетельство
- Acceptance criteria: Смена файла или окружения обесценивает техническую квитанцию. Ручное решение остаётся отдельным. Известные дефекты пустого меню и неизвестного ID обнаружены. Недоступная проверка не равна успеху.
- Verification gates: M · Ложное завершение, верные отказы, время до проверки · контроль, вмешательство, отключение
- Risks / approval gates: Ручная отметка выглядит тестом · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-17 · Матрица критерий → ревизия → свидетельство
- Next step: Передать результаты в PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Оценщик связывает критерий и наблюдение через pinMethodologyCheck.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Изменение файла или профиля делает результат устаревшим.
- product value delivered: Пустые и неизвестные пункты выявляются независимо от решения человека.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF17, два наблюдения, смена файла и профиля, недоступность · 30-12-2026 05:07
- residual risks: Проверялся набор видимых ID, реальный интерфейс не наблюдался.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-18`

- Task: Ограничить самокоррекцию
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Качество и коррекция
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-17
- Blocks: PAOS-NF-21, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сохранить первый результат. Сравнить отсутствие пересмотра, пересмотр без сигнала и пересмотр с внешней ошибкой при равном бюджете.
- Technical value: Изолировать риск — Порча верного ответа
- Product value: Проверить влияние на пользователя по показателям — Спасённые и испорченные ответы, число циклов
- Scope: `execution-recipes, runtime`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Правила остановки и журнал попыток
- Acceptance criteria: Верное решение сохраняется при худшей проверке. Нет нового сигнала или исчерпан лимит — остановка с последним подтверждённым состоянием. Неудачные попытки входят в цену.
- Verification gates: M · Спасённые и испорченные ответы, число циклов · контроль, вмешательство, отключение
- Risks / approval gates: Порча верного ответа · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: test-eval-designer
- Output artifacts: PAOS-NF-18 · Правила остановки и журнал попыток
- Next step: Передать результаты в PAOS-NF-21, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Воспроизведены контроль, слепой повтор и коррекция по новому сигналу.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Лимит охватывает ошибки и прерывания.
- product value delivered: Первый подтверждённый ответ сохраняется при ухудшении.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF18, исправление, регрессия, повтор сигнала и исключение · 30-12-2026 05:07
- residual risks: Цена выражена числом вызовов, качество модели не оценивалось.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-19`

- Task: Испытать независимое ревью
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Качество и коррекция
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-17
- Blocks: PAOS-NF-22, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.md)
- Short description: Зафиксировать тесты, сравнить без критика, свежего рецензента той же модели и другой модели. В качестве контроля дать автору второй проход при равных бюджете и инструментах. Отдельно проверить фильтр замечаний.
- Technical value: Изолировать риск — Потеря спорной находки
- Product value: Проверить влияние на пользователя по показателям — Полнота, ложные тревоги, пропущенный дефект, минуты владельца
- Scope: `execution-recipes, artifacts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Слепой протокол ревью
- Acceptance criteria: Рецензент видит исходную задачу и точную ревизию без вывода автора. Не меняет код. Оспоренная находка остаётся до проверки. Доказан либо отклонён каждый посеянный дефект.
- Verification gates: M · Полнота, ложные тревоги, пропущенный дефект, минуты владельца · контроль, вмешательство, отключение
- Risks / approval gates: Потеря спорной находки · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: tester / reviewer
- Skills: risk-reviewer
- Output artifacts: PAOS-NF-19 · Слепой протокол ревью
- Next step: Передать результаты в PAOS-NF-22, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Собраны пакеты четырёх веток с общими тестами и бюджетом.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Свежая ветка получает исходное задание и ревизию без вывода автора.
- product value delivered: Споры остаются видимыми, пропуск измеряется отдельно от фильтра ложных тревог.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF19, два дефекта, ложная тревога и спор · 30-12-2026 05:07
- residual risks: Нет независимых модельных рецензентов и замеров времени владельца.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-20`

- Task: Проверить адресные Skills
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P1 · Качество и коррекция
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-02, PAOS-NF-14
- Blocks: PAOS-NF-24
- Source: SkillsBench · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить текущие правила, общий текст и узкую процедуру. Отдельно проверить условие с тем же объёмом нерелевантного текста.
- Technical value: Изолировать риск — Дублирование инструкций
- Product value: Проверить влияние на пользователя по показателям — Решённые задачи, лишние чтения и токены
- Scope: `team, runtime, plugins/product-agent-os/skills`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Таблица применимости навыка
- Acceptance criteria: В свежей сессии различимы обнаружение, выбор и применение. Похожая задача без навыка не ухудшается. Обязательные ограничения действуют во всех ветках.
- Verification gates: M · Решённые задачи, лишние чтения и токены · контроль, вмешательство, отключение
- Risks / approval gates: Дублирование инструкций · отдельный допуск до реальных запусков
- Complexity: M
- Estimated execution time: После калибровки объёма в 01–02
- Agents: plugin-runtime-builder / reviewer
- Skills: agent-team-designer
- Output artifacts: PAOS-NF-20 · Таблица применимости навыка
- Next step: Передать результаты в PAOS-NF-24

#### Completion Report

- status: in_progress
- what was done: Сопоставлены контроль, общий, узкий и посторонний текст в новых процессах Node.
- files touched / work locations: apps/local-service/src/execution-recipes/quality-trial.mts, tests/web/neural-flow-skill.fixture.mts, tests/web/neural-flow-quality.test.mts
- technical value delivered: Отдельные события обнаружения, выбора и применения. Правила общие.
- product value delivered: Для соседней задачи узкая процедура не загружается.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF20, равное число байтов добавок, меню и панель · 30-12-2026 05:07
- residual risks: Сценарий не доказывает активацию Skills в Codex.
- follow-up: Провести разрешённые парные испытания по протоколу M.

## Этап 5 · Стоимость и масштаб

### Task `PAOS-NF-21`

- Task: Управлять глубиной и бюджетом
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Стоимость и масштаб
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-06, PAOS-NF-09, PAOS-NF-17, PAOS-NF-18
- Blocks: PAOS-NF-23, PAOS-NF-25
- Source: NF-P2B-005 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить прямую работу, фиксированный план и адаптацию по новому сигналу проверки. Снимок одинаков. Повторить на малом и расширенном лимитах.
- Technical value: Изолировать риск — Контроль дороже результата
- Product value: Проверить влияние на пользователя по показателям — Успех при лимите, накладные вызовы, p95
- Scope: `execution-recipes, runtime`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Профили быстрый, стандартный, углублённый
- Acceptance criteria: Обычная правка не порождает второй процесс. Сложная задача меняет следующий шаг после ошибки. Отмена и лимит пресекают новые вызовы. Самооценка модели недостаточна.
- Verification gates: M · Успех при лимите, накладные вызовы, p95 · контроль, вмешательство, отключение
- Risks / approval gates: Контроль дороже результата · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-21 · Профили быстрый, стандартный, углублённый
- Next step: Передать результаты в PAOS-NF-23, PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Сравнены прямой, фиксированный и адаптивный режимы.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Лимит и отмена проверяются до очередного шага. Считаются дополнительные вызовы и p95.
- product value delivered: При успехе повтор не нужен, при внешней ошибке возможна коррекция.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF21, лимиты 1 и 3, самооценка, отмена, неполная выборка · 30-12-2026 05:11
- residual risks: Времена синтетические, оптимальный профиль неизвестен.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-22`

- Task: Измерить эффект делегирования
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Стоимость и масштаб
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-10, PAOS-NF-16, PAOS-NF-19
- Blocks: PAOS-NF-25
- Source: NF-P2B-006 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сравнить одного агента, последовательные роли и параллельную работу на независимых и тесно связанных задачах. Ревью удерживать одинаковым.
- Technical value: Изолировать риск — Двойное выполнение
- Product value: Проверить влияние на пользователя по показателям — Конфликты, повторная работа, время и цена
- Scope: `execution-recipes, runtime/app-agent-gateway.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Границы делегирования и журнал восстановления
- Acceptance criteria: После прерывания работника нет двойной записи. У преемника та же или меньшая область. Отменённая задача не возобновляется. Время передачи и все дочерние затраты включены.
- Verification gates: M · Конфликты, повторная работа, время и цена · контроль, вмешательство, отключение
- Risks / approval gates: Двойное выполнение · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: lifecycle-orchestrator / reviewer
- Skills: project-lifecycle-orchestrator
- Output artifacts: PAOS-NF-22 · Границы делегирования и журнал восстановления
- Next step: Передать результаты в PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Воспроизведены одиночная, последовательная и параллельная работа.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Общая область сериализуется. Единственный преемник наследует подмножество прав.
- product value delivered: Повтор не дублирует запись. Цена включает обе попытки и ревью.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF22, конфликт, прерывание, отмена, двойная передача · 30-12-2026 05:11
- residual risks: Логический журнал, без реальных воркеров и замеров конкуренции.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-23`

- Task: Проверить выбор модели
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Стоимость и масштаб
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-15, PAOS-NF-21
- Blocks: PAOS-NF-25
- Source: NF-P2B-004 · [Neural Flow](../ai/neural-flow.md)
- Short description: Сначала сравнить статический выбор и политику на отложенных записях. Живой тест отдельно внутри разрешённого пула.
- Technical value: Изолировать риск — Скрытая смена поставщика
- Product value: Проверить влияние на пользователя по показателям — Цена принятой задачи и качество по классу
- Scope: `runtime/route-selector.ts, runtime/live-gateway.mts`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Сравнение политик выбора
- Acceptance criteria: Фактическая модель каждого шага известна. Недоступный маршрут не меняет App на BYOK. Экономия включает ошибки, кэш и повторные попытки. Офлайн-оценка отдельно.
- Verification gates: M · Цена принятой задачи и качество по классу · контроль, вмешательство, отключение
- Risks / approval gates: Скрытая смена поставщика · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: builder / architect
- Skills: implementation-planner
- Output artifacts: PAOS-NF-23 · Сравнение политик выбора
- Next step: Передать результаты в PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Сравнены фиксированный выбор и правило по классу.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Учтены модель, маршрут, повторы и стоимость кэша. Пропуск даёт неопределённую цену.
- product value delivered: При отказе App вызов BYOK отсутствует.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF23, отложенная запись и локальный селектор с двумя заглушками · 30-12-2026 05:11
- residual risks: Условные цены, реальная экономия неизвестна.
- follow-up: Провести разрешённые парные испытания по протоколу M.

### Task `PAOS-NF-24`

- Task: Проверить накопление опыта на новых задачах
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Стоимость и масштаб
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-12, PAOS-NF-13, PAOS-NF-17, PAOS-NF-20
- Blocks: PAOS-NF-25
- Source: NF-P2B-003 · [Neural Flow](../ai/neural-flow.md)
- Short description: Заморозить кандидата, сравнить без него и с ним на более поздних связанных и посторонних задачах, исключить утечку ответа.
- Technical value: Изолировать риск — Закрепление случайной ошибки
- Product value: Проверить влияние на пользователя по показателям — Чистый перенос и ущерб на чужих задачах
- Scope: `plugins/product-agent-os/scripts/product_agent_os, docs/testing`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Решение оставить, сузить или отозвать
- Acceptance criteria: Источник и отзыв проверяемы. Негативный результат сохраняется. Никакое наблюдение не меняет постоянные правила без решения владельца. Удаление из выдачи проверено в свежей сессии.
- Verification gates: M · Чистый перенос и ущерб на чужих задачах · контроль, вмешательство, отключение
- Risks / approval gates: Закрепление случайной ошибки · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: learning-loop-engineer / reviewer
- Skills: learning-loop-maintainer
- Output artifacts: PAOS-NF-24 · Решение оставить, сузить или отозвать
- Next step: Передать результаты в PAOS-NF-25

#### Completion Report

- status: in_progress
- what was done: Заморожена ссылка на версию урока. Проверена отложенная задача NF-02.
- files touched / work locations: apps/local-service/src/execution-recipes/cost-trial.mts, tests/product_agent_os/neural_flow_transfer.py, tests/product_agent_os/test_neural_flow_transfer.py, tests/web/neural-flow-cost.test.mts
- technical value delivered: Свежий процесс исключает отозванный, заменённый или просроченный урок.
- product value delivered: При пользе на связанной задаче и вреде на другой рекомендовано сузить область в тестовом примере.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF24, раздельный эталон, вред, замена, отзыв и срок · 30-12-2026 05:11
- residual risks: Исполнитель видит только ID вмешательства. Смысловой перенос не доказан.
- follow-up: Провести разрешённые парные испытания по протоколу M.

## Этап 6 · Оценка состава

### Task `PAOS-NF-25`

- Task: Сравнить состав и принять решение
- Status: in_progress
- Schema version: task_matrix_plan_v1
- Timezone: Europe/Moscow
- Plan trigger: P2 · Оценка состава
- Validator target: detailed task blocks
- Date and time of task implementation: pending_execution_timestamp
- Depends on: PAOS-NF-03, PAOS-NF-08, PAOS-NF-10, PAOS-NF-16, PAOS-NF-18, PAOS-NF-19, PAOS-NF-21, PAOS-NF-22, PAOS-NF-23, PAOS-NF-24
- Blocks: —
- Source: PMETH-25 hold · [Neural Flow](../ai/neural-flow.md)
- Short description: Сопоставить исходный PAOS, минимальный выигравший вариант, совместимый набор и отключение каждого механизма на новых проектах.
- Technical value: Изолировать риск — Перенос одного успеха на весь продукт
- Product value: Проверить влияние на пользователя по показателям — Принятый результат, время человека, стоимость, регрессии
- Scope: `docs/planning, docs/testing, apps/web/src/features/tasks`
- Non-goals: Поставка, новые права, автоматическая активация.
- Expected result: Матрица решений и протокол отката
- Acceptance criteria: Для каждой модели и класса есть вердикт либо явный пробел. Откат возвращает исходный маршрут и сохраняет решения владельца. Техническая проверка и решение человека разделены. Никакого автоматического выпуска.
- Verification gates: M · Принятый результат, время человека, стоимость, регрессии · контроль, вмешательство, отключение
- Risks / approval gates: Перенос одного успеха на весь продукт · отдельный допуск до реальных запусков
- Complexity: L
- Estimated execution time: После калибровки объёма в 01–02
- Agents: product-manager / reviewer
- Skills: requirements-author
- Output artifacts: PAOS-NF-25 · Матрица решений и протокол отката
- Next step: Решение владельца по каждой группе задач

#### Completion Report

- status: in_progress
- what was done: Собрана матрица пробелов. Выполнены шесть вариантов NF-03 и NF-11 в двух изолированных проектах.
- files touched / work locations: tests/web/neural-flow-composition.mts, tests/web/neural-flow-composition.test.mts
- technical value delivered: Откат сверяет весь контекст, маршрут, ревизию, проверки и решение. При расхождении эксперимент останавливается.
- product value delivered: Сохраняется обычная работа без автоматического включения. Владелец видит границы проверки.
- actual implementation date and time: pending_execution_timestamp
- verification evidence: NF25, 264 строки без модельных данных, два проекта, четыре вида нарушения · 30-12-2026 05:15
- residual risks: Нет выигравшего варианта, сравнения реальных моделей, human acceptance и допуска к выпуску.
- follow-up: Провести разрешённые парные испытания по протоколу M.
