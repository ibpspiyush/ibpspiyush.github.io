/* Catalog: manifest + plan + bindings -> runnable test definitions */
const Catalog = (() => {
    const DATA_BASE = 'data/';
    const MANIFEST_URL = DATA_BASE + 'manifest.json';

    let manifest = null;
    let topics = {};
    const bankIndex = new Map();     // bank_id -> manifest entry
    const bankCache = new Map();     // bank_id -> loaded bank JSON
    const testIndex = new Map();     // test_id -> test definition
    const runtimeCache = new Map();  // test_id -> built runtime
    let plans = [];

    /* ---------- deterministic RNG ---------- */
    function hashSeed(text) {
        let h = 2166136261;

        for (let i = 0; i < text.length; i++) {
            h ^= text.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }

        return h >>> 0;
    }

    function mulberry32(seed) {
        let a = seed;

        return function random() {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function shuffleWith(items, random) {
        const copy = [...items];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    }

    /* ---------- fetch ---------- */
    async function getJSON(url) {
        const response = await fetch(url, { cache: 'no-store' });

        if (!response.ok) {
            throw new Error(`${url} load nahi hua (HTTP ${response.status}).`);
        }

        return response.json();
    }

    /* ---------- bank loading and validation ---------- */
    function validateBank(bank, entry) {
        const errors = [];

        if (!bank || !Array.isArray(bank.questions) || !bank.questions.length) {
            return ['Bank me questions array missing ya empty hai.'];
        }

        if (bank.bank_id !== entry.bank_id) {
            errors.push(
                `bank_id mismatch: manifest "${entry.bank_id}", ` +
                `file "${bank.bank_id}".`
            );
        }

        const seenIds = new Set();

        bank.questions.forEach((question, index) => {
            const label = question.question_id || `questions[${index}]`;

            if (!question.question_id) {
                errors.push(`questions[${index}].question_id missing hai.`);
            } else if (seenIds.has(question.question_id)) {
                errors.push(`Duplicate question_id: ${question.question_id}`);
            } else {
                seenIds.add(question.question_id);
            }

            if (!Array.isArray(question.options) || question.options.length < 2) {
                errors.push(`${label}: options invalid hain.`);
                return;
            }

            const optionIds = new Set(question.options.map(o => o.id));

            if (!optionIds.has(question.correct_option)) {
                errors.push(`${label}: correct_option options me nahi hai.`);
            }

            if (!question.topic_id || !question.subtopic_id) {
                errors.push(`${label}: topic ya subtopic id missing hai.`);
            }
        });

        return errors;
    }

    async function loadBank(bankId) {
        if (bankCache.has(bankId)) {
            return bankCache.get(bankId);
        }

        const entry = bankIndex.get(bankId);

        if (!entry) {
            throw new Error(`Bank manifest me nahi mila: ${bankId}`);
        }

        const url = DATA_BASE + (manifest.bank_base_path || '') + entry.file;
        const bank = await getJSON(url);
        const errors = validateBank(bank, entry);

        if (errors.length) {
            console.error(`Bank validation failed (${bankId}):`, errors);
            throw new Error(`${bankId} invalid hai: ${errors[0]}`);
        }

        bankCache.set(bankId, bank);
        return bank;
    }

    async function probeBanks() {
        const checks = [...bankIndex.values()].map(async entry => {
            try {
                await loadBank(entry.bank_id);
                entry.available = true;
                entry.load_error = null;
            } catch (error) {
                entry.available = false;
                entry.load_error = error.message;
            }
        });

        await Promise.all(checks);
    }

    /* ---------- plan to test definitions ---------- */
    function scaleSources(sources, targetTotal) {
        const declared = sources.reduce(
            (sum, source) => sum + (source.question_count || 0), 0
        );

        if (!declared || !targetTotal) {
            return sources;
        }

        const scaled = sources.map(source => ({
            ...source,
            question_count: Math.max(
                1,
                Math.floor((source.question_count / declared) * targetTotal)
            )
        }));

        const diff = targetTotal - scaled.reduce(
            (sum, source) => sum + source.question_count, 0
        );

        if (diff !== 0 && scaled.length) {
            scaled[0].question_count = Math.max(
                1, scaled[0].question_count + diff
            );
        }

        return scaled;
    }

    function buildTestDefinition(plan, day, test, binding, variant) {
        const isLight = variant === 'light';

        const sources = isLight
            ? scaleSources(binding.sources, binding.light_question_count)
            : binding.sources;

        const requested = sources.reduce(
            (sum, source) => sum + (source.question_count || 0), 0
        );

        const perQuestionSeconds = test.questions
            ? (test.time_minutes * 60) / test.questions
            : 48;

        const timeLimitMinutes = isLight
            ? Math.max(2, Math.round(requested * perQuestionSeconds / 60))
            : test.time_minutes;

        const bankIds = [...new Set(sources.map(source => source.bank_id))];

        const availability = bankIds.map(id => bankIndex.get(id));
        const missing = bankIds.filter(id => !bankIndex.has(id));
        const unavailable = availability
            .filter(entry => entry && entry.available === false)
            .map(entry => entry.bank_id);

        return {
            test_id: isLight ? `${test.test_id}_LIGHT` : test.test_id,
            base_test_id: test.test_id,
            variant: isLight ? 'light' : 'standard',
            plan_id: plan.plan_id,
            day_number: day.day_number,
            date: day.date,
            day_name: day.day_name,
            day_mode: day.mode,
            title: isLight
                ? `${humanizeTestId(test.test_id)} (light)`
                : humanizeTestId(test.test_id),
            description: day.primary_focus || '',
            stage: plan.stage || 'Prelims',
            test_type: test.type || 'practice',
            timing: test.timing || null,
            mandatory: test.mandatory !== false,
            topic_ids: day.primary_topic_ids || [],
            subtopic_ids: day.subtopic_ids || [],
            completion_gate: day.completion_gate || [],
            notes_files: day.notes_files || (day.notes_file ? [day.notes_file] : []),
            answers_review_policy: test.answers_review_policy || null,
            selection: binding.selection || 'seeded',
            selection_seed: binding.selection_seed || 'v1',
            exclude_test_ids: binding.exclude_test_ids || [],
            sources,
            source_bank_ids: bankIds,
            requested_questions: requested,
            time_limit_minutes: timeLimitMinutes,
            available: !missing.length && !unavailable.length,
            unavailable_banks: [...missing, ...unavailable]
        };
    }

    function humanizeTestId(testId) {
        return String(testId)
            .replace(/^W(\d+)_D(\d+)_/, 'Week $1 Day $2 - ')
            .replace(/_/g, ' ')
            .toLowerCase()
            .replace(/\b\w/g, char => char.toUpperCase());
    }

    function buildStandaloneTest(entry) {
        return {
            test_id: `BANK_${entry.bank_id}`,
            base_test_id: `BANK_${entry.bank_id}`,
            variant: 'standard',
            plan_id: null,
            day_number: null,
            date: null,
            title: `${entry.title} (full bank)`,
            description: 'Complete bank practice outside the weekly plan.',
            stage: entry.stage || 'Prelims',
            test_type: 'bank_practice',
            mandatory: false,
            topic_ids: entry.topic_ids || [],
            subtopic_ids: [],
            completion_gate: [],
            notes_files: [],
            selection: 'sequential',
            selection_seed: 'bank',
            exclude_test_ids: [],
            sources: [{ bank_id: entry.bank_id, question_count: null }],
            source_bank_ids: [entry.bank_id],
            requested_questions: entry.question_count || 0,
            time_limit_minutes: Math.max(
                5, Math.round((entry.question_count || 30) * 0.8)
            ),
            available: entry.available !== false,
            unavailable_banks: entry.available === false ? [entry.bank_id] : []
        };
    }

    /* ---------- init ---------- */
    async function init() {
        manifest = await getJSON(MANIFEST_URL);
        topics = manifest.topics || {};

        (manifest.banks || [])
            .filter(entry => entry.status !== 'draft')
            .forEach(entry => bankIndex.set(entry.bank_id, { ...entry }));

        await probeBanks();

        plans = [];

        for (const planRef of manifest.plans || []) {
            const plan = await getJSON(DATA_BASE + planRef.file);

            const bindingDoc = planRef.bindings_file
                ? await getJSON(DATA_BASE + planRef.bindings_file)
                : { bindings: [] };

            const bindingMap = new Map(
                (bindingDoc.bindings || []).map(b => [b.test_id, b])
            );

            const planTests = [];

            (plan.days || []).forEach(day => {
                (day.tests || []).forEach(test => {
                    const binding = bindingMap.get(test.test_id);

                    if (!binding || !Array.isArray(binding.sources)) {
                        console.warn(
                            `Binding missing for ${test.test_id}; test skipped.`
                        );
                        return;
                    }

                    const definition = buildTestDefinition(
                        plan, day, test, binding, 'standard'
                    );

                    testIndex.set(definition.test_id, definition);
                    planTests.push(definition);

                    if (binding.light_question_count) {
                        const light = buildTestDefinition(
                            plan, day, test, binding, 'light'
                        );

                        testIndex.set(light.test_id, light);
                        planTests.push(light);
                    }
                });
            });

            plans.push({ plan, tests: planTests });
        }

        [...bankIndex.values()].forEach(entry => {
            const standalone = buildStandaloneTest(entry);
            testIndex.set(standalone.test_id, standalone);
        });

        return { plans, tests: [...testIndex.values()] };
    }

    /* ---------- runtime construction ---------- */
    async function collectExcluded(definition, guard) {
        const excluded = new Set();

        for (const otherId of definition.exclude_test_ids) {
            if (guard.has(otherId)) {
                continue;
            }

            guard.add(otherId);

            try {
                const other = await buildRuntime(otherId, guard);
                other.questions.forEach(q => excluded.add(q.question_id));
            } catch (error) {
                console.warn(
                    `Exclusion source ${otherId} resolve nahi hua:`, error
                );
            }
        }

        return excluded;
    }

    async function buildRuntime(testId, guard) {
        if (runtimeCache.has(testId)) {
            return runtimeCache.get(testId);
        }

        const definition = testIndex.get(testId);

        if (!definition) {
            throw new Error(`Test definition nahi mili: ${testId}`);
        }

        const excluded = await collectExcluded(
            definition, guard || new Set([testId])
        );

        const chosen = [];
        const used = new Set();
        let settingsTemplate = null;

        for (const source of definition.sources) {
            const bank = await loadBank(source.bank_id);

            if (!settingsTemplate) {
                settingsTemplate = bank.settings || {};
            }

            let pool = bank.questions.filter(question =>
                !used.has(question.question_id) &&
                !excluded.has(question.question_id)
            );

            if (source.topic_ids && source.topic_ids.length) {
                pool = pool.filter(q => source.topic_ids.includes(q.topic_id));
            }

            if (source.subtopic_ids && source.subtopic_ids.length) {
                pool = pool.filter(
                    q => source.subtopic_ids.includes(q.subtopic_id)
                );
            }

            if (source.difficulty && source.difficulty.length) {
                pool = pool.filter(
                    q => source.difficulty.includes(q.difficulty)
                );
            }

            const ordered = definition.selection === 'sequential'
                ? pool
                : shuffleWith(pool, mulberry32(hashSeed(
                    `${definition.test_id}|${source.bank_id}|` +
                    `${definition.selection_seed}`
                )));

            const take = source.question_count == null
                ? ordered.length
                : Math.min(source.question_count, ordered.length);

            ordered.slice(0, take).forEach(question => {
                used.add(question.question_id);

                chosen.push({
                    ...question,
                    bank_id: bank.bank_id,
                    marks: question.marks != null
                        ? question.marks
                        : (bank.settings?.default_marks ?? 2),
                    negative_marks: question.negative_marks != null
                        ? question.negative_marks
                        : (bank.settings?.negative_marking?.value ?? 0.5)
                });
            });
        }

        if (!chosen.length) {
            throw new Error(`${testId}: koi question select nahi hua.`);
        }

        const negative = settingsTemplate?.negative_marking || {
            enabled: true,
            mode: 'fixed',
            value: 0.5,
            verification_status: 'configurable_unverified'
        };

        const runtime = {
            ...definition,
            questions: chosen,
            shortfall: Math.max(
                0, (definition.requested_questions || 0) - chosen.length
            ),
            settings: {
                total_questions: chosen.length,
                time_limit_minutes: definition.time_limit_minutes,
                default_marks: settingsTemplate?.default_marks ?? 2,
                negative_marking: negative,
                shuffle_questions: settingsTemplate?.shuffle_questions !== false
            }
        };

        runtimeCache.set(testId, runtime);
        return runtime;
    }

    return {
        init,
        buildRuntime: id => buildRuntime(id, new Set([id])),
        getTest: id => testIndex.get(id) || null,
        allTests: () => [...testIndex.values()],
        planTests: () => plans,
        banks: () => [...bankIndex.values()],
        topicName: id => topics[id] || id,
        topicMap: () => ({ ...topics })
    };
})();