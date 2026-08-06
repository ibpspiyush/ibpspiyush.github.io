/* Internal result  →  result_schema.json (draft 2020-12) conformant document */
const ResultExport = (() => {
    const SCHEMA_VERSION = '1.0.0';
    const RESULT_VERSION = '1.0.0';
    const APP_VERSION = 'mock-test-1.0.0';
    const TIMEZONE = 'Asia/Kolkata';

    const TOPIC_NAMES = { IT_01: 'Database Management Systems' };

    /* UI confidence  →  schema confidence */
    const CONF = { sure: 'high', unsure: 'medium', guess: 'low' };

    /* retest modes jo bank ke test_type se alag hain */
    const RETEST_MODES = new Set(['wrong_only', 'wrong_guessed', 'marked', 'normalization',
        'fd', 'weak', 'random10', 'unattempted']);

    const ERROR_CODES = new Set(['concept_gap', 'memory_gap', 'calculation_error', 'question_misread',
        'option_confusion', 'time_pressure', 'blind_guess', 'convention_ambiguity', 'outdated_fact']);

    const int = n => Math.max(0, Math.round(+n || 0));
    const num = n => +(+n || 0).toFixed(2);
    const pct = n => Math.min(100, Math.max(0, +(+n || 0).toFixed(2)));
    const topicOf = p => p.topic_id || String(p.subtopic_id || '').slice(0, 5);
    const errCode = v => {
        if (!v) return null;
        const s = String(v).toLowerCase().replace(/\s+/g, '_');
        return ERROR_CODES.has(s) ? s : null;
    };
    const localDate = d => {
        const p = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    };

    /* ---------- grouping ---------- */
    function bucket(list, keyFn) {
        const m = new Map();
        list.forEach(p => {
            const k = keyFn(p);
            if (!m.has(k)) m.set(k, {
                key: k, items: [], total: 0, attempted: 0, correct: 0,
                wrong: 0, unattempted: 0, time: 0
            });
            const b = m.get(k);
            b.items.push(p); b.total++; b.time += (p.time_spent_seconds || 0);
            if (p.status === 'correct') { b.correct++; b.attempted++; }
            else if (p.status === 'wrong') { b.wrong++; b.attempted++; }
            else b.unattempted++;
        });
        return [...m.values()].map(b => ({
            ...b,
            accuracy: b.attempted ? (b.correct / b.attempted * 100) : 0,
            avg_time: b.attempted ? (b.time / b.attempted) : 0
        }));
    }

    /* ---------- classification ---------- */
    const masteryOf = (acc, attempted, stageReady) => {
        if (attempted < 3) return 'not_enough_data';
        if (acc >= 85) return stageReady ? 'stage_ready' : 'strong';
        if (acc >= 60) return 'developing';
        return 'weak';
    };

    const priorityOf = (acc, attempted, unattempted) => {
        if (attempted === 0) return unattempted ? 'high' : 'none';
        if (acc < 50) return 'critical';
        if (acc < 70) return 'high';
        if (acc < 85) return 'medium';
        return attempted < 3 ? 'low' : 'none';   // chhota sample = low, warna clear
    };

    /* ---------- main builder ---------- */
    function build(result, bank, opts) {
        opts = opts || {};
        const history = opts.history || [];
        const pq = result.per_question || [];
        const nm = (bank && bank.settings && bank.settings.negative_marking) || {};

        /* stage readiness: do most recent full timed attempts me 85%+ */
        const fullRuns = history.filter(h => h.mode === 'full').slice(-2);
        const stageReady = fullRuns.length === 2 && fullRuns.every(h => h.accuracy >= 85)
            && result.accuracy >= 85;

        const rawMarks = pq.filter(p => p.status === 'correct').reduce((a, p) => a + p.marks, 0);
        const totalTime = pq.reduce((a, p) => a + (p.time_spent_seconds || 0), 0);
        const hcWrongIds = pq.filter(p => p.status === 'wrong' && p.confidence === 'sure').map(p => p.question_id);
        const guessedIds = pq.filter(p => p.status === 'correct' && p.confidence === 'guess').map(p => p.question_id);
        const slowIds = pq.filter(p => p.flags && (p.flags.slow || p.flags.very_slow)).map(p => p.question_id);

        const responses = pq.map(p => ({
            question_id: p.question_id,
            display_order: p.index,
            topic_id: topicOf(p),
            subtopic_id: p.subtopic_id,
            difficulty: p.difficulty,
            selected_option: p.selected_option || null,
            correct_option: p.correct_option,
            status: p.status,
            marked_for_review: !!p.marked_for_review,
            confidence: CONF[p.confidence] || 'not_recorded',
            guessed: p.confidence === 'guess',
            time_spent_seconds: int(p.time_spent_seconds),
            estimated_time_seconds: p.estimated_time_seconds ? int(p.estimated_time_seconds) : null,
            marks_awarded: num(p.awarded),
            error_type: errCode(p.error_type),
            review_required: p.status === 'wrong' || !!(p.flags && p.flags.guessed_correct) || !!p.marked_for_review,
            review_note: p.personal_note || ''
        }));

        const summary = {
            total_questions: int(result.total),
            attempted: int(result.attempted),
            correct: int(result.correct),
            wrong: int(result.wrong),
            unattempted: int(result.unattempted),
            marked_for_review: int(result.marked_summary ? result.marked_summary.total : 0),
            guessed_correct: guessedIds.length,
            high_confidence_wrong: hcWrongIds.length,
            raw_marks: num(rawMarks),
            negative_marks: num(result.negative_lost),
            final_score: num(result.score),
            maximum_marks: num(result.max_score),
            score_percent: pct(result.max_score ? result.score / result.max_score * 100 : 0),
            accuracy_percent: pct(result.attempted ? result.correct / result.attempted * 100 : 0),
            attempt_rate_percent: pct(result.attempt_rate),
            average_time_seconds: num(result.attempted ? totalTime / result.attempted : 0),
            stage_ready: stageReady
        };

        const topic_analysis = bucket(pq, topicOf).map(b => ({
            topic_id: b.key,
            topic_name: TOPIC_NAMES[b.key] || b.key,
            total: b.total, attempted: b.attempted, correct: b.correct,
            wrong: b.wrong, unattempted: b.unattempted,
            accuracy_percent: pct(b.accuracy),
            average_time_seconds: num(b.avg_time),
            mastery_status: masteryOf(b.accuracy, b.attempted, stageReady)
        }));

        const subtopic_analysis = bucket(pq, p => p.subtopic_id).map(b => ({
            topic_id: topicOf(b.items[0]),
            subtopic_id: b.key,
            subtopic_name: b.items[0].subtopic_name || b.key,
            total: b.total, attempted: b.attempted, correct: b.correct,
            wrong: b.wrong, unattempted: b.unattempted,
            accuracy_percent: pct(b.accuracy),
            average_time_seconds: num(b.avg_time),
            priority: priorityOf(b.accuracy, b.attempted, b.unattempted)
        }));

        const dOrder = { easy: 1, moderate: 2, hard: 3 };
        const difficulty_analysis = bucket(pq, p => p.difficulty)
            .sort((a, b) => (dOrder[a.key] || 9) - (dOrder[b.key] || 9))
            .map(b => ({
                difficulty: b.key, total: b.total, correct: b.correct,
                wrong: b.wrong, unattempted: b.unattempted, accuracy_percent: pct(b.accuracy)
            }));

        const tally = {};
        responses.forEach(r => { if (r.error_type) tally[r.error_type] = (tally[r.error_type] || 0) + 1; });

        const repeated = (typeof Analytics !== 'undefined' && typeof Analytics.repeatedWrong === 'function'
            ? Analytics.repeatedWrong(history) : [])
            .map(x => `${x.id}: ${x.count} attempts me galat — ${String(x.text || '').slice(0, 80)}`);

        const error_analysis = {
            total_errors: int(result.wrong),
            by_type: Object.entries(tally).map(([error_type, count]) => ({ error_type, count })),
            high_confidence_wrong_question_ids: hcWrongIds,
            guessed_correct_question_ids: guessedIds,
            slow_question_ids: slowIds,
            repeated_error_notes: repeated
        };

        /* ---------- revision plan ---------- */
        const RANK = ['critical', 'high', 'medium', 'low'];
        const priority_subtopics = subtopic_analysis
            .filter(s => s.priority !== 'none')
            .sort((a, b) => RANK.indexOf(a.priority) - RANK.indexOf(b.priority))
            .map(s => ({
                topic_id: s.topic_id,
                subtopic_id: s.subtopic_id,
                priority: s.priority,
                reason: s.attempted === 0
                    ? `Saare ${s.total} questions unattempted — coverage gap.`
                    : s.accuracy_percent >= 85
                        ? `Accuracy ${s.accuracy_percent}% lekin sirf ${s.attempted} question attempt hue — sample chhota, confirm karna baaki.`
                        : `Accuracy ${s.accuracy_percent}% (${s.correct}/${s.attempted}), ${s.wrong} wrong.`,
                recommended_question_count: Math.max(5, s.wrong * 3)
            }));

        const hasCritical = priority_subtopics.some(s => s.priority === 'critical');
        const isDiagnostic = (bank.test_type === 'diagnostic') && result.mode === 'full';
        const status = stageReady ? 'stage_ready'
            : isDiagnostic ? 'diagnosed'
                : hasCritical ? 'revision_due'
                    : 'practice_in_progress';

        const gapDays = hasCritical ? 2 : (summary.accuracy_percent >= 85 ? 7 : 4);
        const next = new Date(); next.setDate(next.getDate() + gapDays);

        const actions = [];
        if (priority_subtopics.length)
            actions.push('Weak-subtopic retest chalayein: ' + priority_subtopics.slice(0, 3).map(s => s.subtopic_id).join(', '));
        if (hcWrongIds.length)
            actions.push(`${hcWrongIds.length} "Wrong + Sure" questions — misconception hai, concept rule dobara padhein (highest priority).`);
        if (guessedIds.length)
            actions.push(`${guessedIds.length} guessed-correct — score stable nahi; wrong+guessed retest lein.`);
        if (summary.unattempted >= 3)
            actions.push(`${summary.unattempted} unattempted — per-question pacing target ${Math.round((result.time_limit_seconds || 1440) / summary.total_questions)}s rakhein.`);
        if (slowIds.length)
            actions.push(`${slowIds.length} questions estimated time se zyada le rahe hain — timed drill karein.`);
        if (!actions.length) actions.push('Performance stable hai — full timed retest se consistency confirm karein.');

        /* ---------- final document ---------- */
        return {
            result_id: String(result.attempt_id || '').toUpperCase().replace(/[^A-Z0-9_\-]/g, '_'),
            schema_version: SCHEMA_VERSION,
            result_version: RESULT_VERSION,
            bank_id: bank.bank_id,
            bank_version: bank.bank_version || null,
            test_id: bank.test_id || null,
            test_type: RETEST_MODES.has(result.mode) ? 'retest' : (bank.test_type || 'diagnostic'),
            stage: bank.stage || 'Prelims',
            candidate: { candidate_id: opts.candidate_id || null, name: opts.candidate_name || null },
            attempt: {
                attempt_number: int(result.attempt_number || history.length || 1),
                started_at: result.started_at,
                submitted_at: result.submitted_at,
                duration_seconds: int(result.time_used_seconds),
                time_limit_seconds: result.time_limit_seconds ? int(result.time_limit_seconds) : null,
                submission_type: result.submission_reason === 'time_expired' ? 'auto_time_expired' : 'manual',
                device: (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || null,
                timezone: TIMEZONE
            },
            scoring: {
                negative_marking_enabled: !!nm.enabled,
                negative_marking_mode: nm.enabled ? (nm.mode || 'fixed') : 'none',
                negative_marking_value: num(nm.value),
                verification_status: nm.verification_status || 'configurable_unverified'
            },
            responses,
            summary,
            topic_analysis,
            subtopic_analysis,
            difficulty_analysis,
            error_analysis,
            revision_plan: {
                status,
                priority_subtopics,
                next_revision_on: localDate(next),
                recommended_actions: actions
            },
            personal_notes: opts.personal_notes || '',
            exported_at: new Date().toISOString(),
            app_version: APP_VERSION
        };
    }

    /* ---------- lightweight self-check (AJV ke bina) ---------- */
    function validate(doc) {
        const bad = [];
        const need = (obj, keys, where) => keys.forEach(k => {
            if (obj[k] === undefined) bad.push(`${where}.${k} missing`);
        });
        need(doc, ['result_id', 'schema_version', 'bank_id', 'test_type', 'stage', 'attempt',
            'scoring', 'responses', 'summary', 'topic_analysis', 'subtopic_analysis',
            'error_analysis', 'revision_plan'], 'root');
        if (!/^[A-Z0-9_\-]{3,}$/.test(doc.result_id)) bad.push('result_id pattern fail');
        if (!/^[A-Z0-9_]+$/.test(doc.bank_id)) bad.push('bank_id pattern fail');
        if (doc.schema_version !== '1.0.0') bad.push('schema_version const fail');
        doc.responses.forEach((r, i) => {
            if (!/^IT_(0[1-9]|1[0-3])$/.test(r.topic_id)) bad.push(`responses[${i}].topic_id pattern fail`);
            if (!/^IT_(0[1-9]|1[0-3])_\d{2}$/.test(r.subtopic_id)) bad.push(`responses[${i}].subtopic_id pattern fail`);
            if (!['A', 'B', 'C', 'D'].includes(r.correct_option)) bad.push(`responses[${i}].correct_option invalid`);
            if (r.selected_option !== null && !['A', 'B', 'C', 'D'].includes(r.selected_option))
                bad.push(`responses[${i}].selected_option invalid`);
            if (!Number.isInteger(r.time_spent_seconds)) bad.push(`responses[${i}].time_spent_seconds not integer`);
        });
        const s = doc.summary;
        if (s.correct + s.wrong + s.unattempted !== s.total_questions) bad.push('summary counts mismatch');
        if (s.accuracy_percent > 100 || s.accuracy_percent < 0) bad.push('accuracy_percent range fail');
        return bad;
    }

    function download(doc) {
        const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = (doc.result_id || 'result') + '.json';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
    }

    return { build, validate, download };
})();