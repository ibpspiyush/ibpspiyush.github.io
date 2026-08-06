/* Views, plan dashboard, test library, result and analytics screens */
const App = (() => {
    let test = null, lastResult = null;

    const $ = id => document.getElementById(id);

    const VIEWS = [
        'plan', 'library', 'home', 'exam', 'result',
        'review', 'analytics', 'notebook', 'history', 'retest'
    ];

    const esc = value => String(value == null ? '' : value)
        .replace(/[&<>"]/g, char =>
            ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));

    /* ---------- shell ---------- */
    function show(name) {
        VIEWS.forEach(view => {
            $('view-' + view).hidden = view !== name;
        });

        const inExam = name === 'exam';
        const postExam = !['plan', 'library', 'home', 'exam'].includes(name);

        $('top-nav').hidden = inExam;
        $('post-nav').hidden = !postExam;

        [...$('post-nav').children].forEach(button =>
            button.classList.toggle('on', button.dataset.go === name));

        [...$('top-nav').children].forEach(button =>
            button.classList.toggle('on', button.dataset.top === name));

        if (name === 'review' && lastResult) Review.render(lastResult);
        if (name === 'analytics' && lastResult) renderAnalytics(lastResult);
        if (name === 'notebook') Review.notebook();
        if (name === 'history') renderHistory();
        if (name === 'retest') renderRetest();

        window.scrollTo(0, 0);
    }

    let toastId = null;

    function toast(message, kind, duration) {
        const element = $('toast');
        element.textContent = message;
        element.className = 'toast ' + (kind || '');
        element.hidden = false;

        clearTimeout(toastId);
        toastId = setTimeout(() => { element.hidden = true; }, duration || 2200);
    }

    function modal({ title, body, actions }) {
        $('modal-title').textContent = title;
        $('modal-body').innerHTML = body;

        const box = $('modal-actions');
        box.innerHTML = '';

        (actions || [{ label: 'OK' }]).forEach(action => {
            const button = document.createElement('button');
            button.textContent = action.label;
            button.className = action.cls || '';

            button.onclick = () => {
                $('modal').hidden = true;
                if (action.fn) action.fn();
            };

            box.appendChild(button);
        });

        $('modal').hidden = false;

        if (box.lastChild) box.lastChild.focus();
    }

    /* ---------- prefs ---------- */
    function applyPrefs() {
        const prefs = Storage.getPrefs();
        document.documentElement.dataset.theme = prefs.theme || 'light';
        document.documentElement.dataset.fs = prefs.fs || 'md';
    }

    function toggleTheme() {
        const prefs = Storage.getPrefs();
        prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
        Storage.savePrefs(prefs);
        applyPrefs();
    }

    function cycleFont() {
        const order = ['sm', 'md', 'lg'];
        const prefs = Storage.getPrefs();
        prefs.fs = order[(order.indexOf(prefs.fs || 'md') + 1) % 3];
        Storage.savePrefs(prefs);
        applyPrefs();
    }

    const goFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
        } else {
            document.exitFullscreen().catch(() => { });
        }
    };

    /* ---------- plan dashboard ---------- */
    function testStats(testId) {
        const history = Storage.getHistoryFor(testId);

        if (!history.length) {
            return { attempts: 0, best: null, last: null };
        }

        return {
            attempts: history.length,
            best: Math.max(...history.map(entry => entry.accuracy)),
            last: history[history.length - 1]
        };
    }

    function renderPlan() {
        const container = $('plan-body');
        container.innerHTML = '';

        Catalog.planTests().forEach(({ plan, tests }) => {
            const header = document.createElement('div');
            header.className = 'card';
            header.innerHTML = `
                <h2>${esc(plan.plan_id)}</h2>
                <p class="muted">${esc(plan.goal || '')}</p>
                <div class="bank-meta">
                    <span class="badge soft">${esc(plan.stage)}</span>
                    <span class="badge soft">${esc(plan.start_date)} to
                        ${esc(plan.end_date)}</span>
                    <span class="badge soft">Exam ${esc(plan.exam_date)}</span>
                </div>`;
            container.appendChild(header);

            (plan.days || []).forEach(day => {
                const dayTests = tests.filter(
                    item => item.day_number === day.day_number
                );

                if (!dayTests.length) return;

                const section = document.createElement('section');
                section.className = 'card day-card';

                const attemptedCount = dayTests.filter(
                    item => testStats(item.test_id).attempts > 0
                ).length;

                section.innerHTML = `
                    <div class="day-head">
                        <h3>Day ${day.day_number} - ${esc(day.day_name)}
                            (${esc(day.date)})</h3>
                        <span class="badge ${attemptedCount === dayTests.length ? 'ok' : 'soft'
                    }">${attemptedCount}/${dayTests.length} tests attempted
                        </span>
                    </div>
                    <p class="muted">${esc(day.primary_focus || '')}</p>
                    <div class="bank-meta">
                        <span class="badge soft">${esc(day.mode)}</span>
                        ${(day.primary_topic_ids || []).map(id =>
                        `<span class="badge soft">${esc(
                            Catalog.topicName(id))}</span>`).join('')}
                    </div>`;

                const grid = document.createElement('div');
                grid.className = 'cards';

                dayTests.forEach(item => {
                    grid.appendChild(testCard(item));
                });

                section.appendChild(grid);
                container.appendChild(section);
            });
        });

        show('plan');
    }

    function testCard(definition) {
        const stats = testStats(definition.test_id);

        const card = document.createElement('article');
        card.className = 'stat bank-card';

        const status = stats.attempts === 0
            ? '<span class="badge neutral">Not attempted</span>'
            : stats.best >= 85
                ? `<span class="badge ok">Best ${stats.best}%</span>`
                : `<span class="badge bad">Best ${stats.best}%</span>`;

        card.innerHTML = `
            <h4>${esc(definition.title)}</h4>
            <div class="bank-meta">
                <span class="badge soft">${esc(definition.test_type)}</span>
                <span class="badge soft">${definition.requested_questions} questions</span>
                <span class="badge soft">${definition.time_limit_minutes} minutes</span>
                ${status}
            </div>
            ${definition.timing
                ? `<p class="muted">Timing: ${esc(definition.timing)}</p>`
                : ''}
            ${definition.available
                ? ''
                : `<p class="warn-note">Bank missing: ${esc(
                    definition.unavailable_banks.join(', '))}</p>`}`;

        const button = document.createElement('button');
        button.className = 'primary';
        button.textContent = 'Open';
        button.disabled = !definition.available;
        button.onclick = () => openTest(definition.test_id);

        card.appendChild(button);
        return card;
    }

    /* ---------- bank library ---------- */
    function renderLibrary() {
        const search = $('bank-search').value.trim().toLowerCase();
        const typeFilter = $('bank-type').value;

        const list = Catalog.allTests().filter(item => {
            const haystack = [
                item.title, item.description, item.test_id,
                ...(item.topic_ids || []).map(Catalog.topicName)
            ].join(' ').toLowerCase();

            return (!search || haystack.includes(search)) &&
                (typeFilter === 'all' || item.test_type === typeFilter);
        });

        const container = $('library-body');
        container.innerHTML = '';

        if (!list.length) {
            container.innerHTML = '<p class="muted">Koi matching test nahi mila.</p>';
            show('library');
            return;
        }

        const grid = document.createElement('div');
        grid.className = 'cards';
        list.forEach(item => grid.appendChild(testCard(item)));
        container.appendChild(grid);

        show('library');
    }

    /* ---------- test detail ---------- */
    async function openTest(testId) {
        try {
            $('boot').hidden = false;
            $('boot').textContent = 'Loading test...';

            test = await Catalog.buildRuntime(testId);
            Storage.useScope(test.test_id);
            Exam.setTest(test);

            $('boot').hidden = true;
            renderHome();
        } catch (error) {
            console.error(error);
            $('boot').hidden = true;
            toast(error.message, 'bad', 5000);
        }
    }

    function renderHome() {
        const settings = test.settings;

        $('home-title').textContent = test.title;
        $('home-desc').textContent = test.description;
        $('i-title').textContent = test.test_id;
        $('i-count').textContent = test.questions.length;
        $('i-time').textContent = settings.time_limit_minutes + ' minutes';

        $('i-max').textContent = test.questions.reduce(
            (sum, question) => sum + question.marks, 0
        );

        $('i-marks').textContent = '+' + settings.default_marks;

        $('i-neg').textContent = settings.negative_marking.enabled
            ? `-${settings.negative_marking.value} per wrong answer`
            : 'None';

        $('i-banks').textContent = test.source_bank_ids.join(', ');

        $('i-gate').innerHTML = test.completion_gate.length
            ? test.completion_gate.map(gate => `<li>${esc(gate)}</li>`).join('')
            : '<li>No completion gate defined.</li>';

        $('opt-shuffle').checked = settings.shuffle_questions;

        $('shortfall-note').hidden = !test.shortfall;

        if (test.shortfall) {
            $('shortfall-note').textContent =
                `Bank me ${test.shortfall} question kam hain, ` +
                `is liye test ${test.questions.length} questions ka hai.`;
        }

        const active = Storage.getActive();

        if (active && !active.submitted_at) {
            const remaining = Math.max(0, Math.round(
                (new Date(active.ends_at).getTime() - Date.now()) / 1000
            ));

            $('resume-banner').hidden = false;
            $('resume-info').textContent =
                `${active.mode_label} · started ` +
                `${new Date(active.started_at).toLocaleString()} · ` +
                `remaining ${ExamTimer.fmt(remaining)}`;
        } else {
            $('resume-banner').hidden = true;
        }

        show('home');
    }

    /* ---------- start and retest ---------- */
    function perQuestionSeconds() {
        return (test.settings.time_limit_minutes * 60) /
            test.settings.total_questions;
    }

    function startAttempt(ids, mode, label) {
        if (!ids.length) {
            toast('Is mode ke liye koi question nahi mila', 'bad');
            return;
        }

        const duration = Math.max(
            120, Math.round(perQuestionSeconds() * ids.length)
        );

        modal({
            title: 'Start ' + label + '?',
            body: `<p>${ids.length} questions ·
                ${Math.round(duration / 60)} minutes ·
                +${test.settings.default_marks} /
                -${test.settings.negative_marking.value}</p>
                <p class="muted">Timer refresh par bhi continue rahega.</p>`,
            actions: [
                { label: 'Cancel', cls: 'ghost' },
                {
                    label: 'Start', cls: 'primary', fn: () => {
                        if ($('opt-fullscreen').checked) goFullscreen();

                        Exam.start({
                            ids, mode, label,
                            durationSeconds: duration,
                            shuffle: $('opt-shuffle').checked
                        });
                    }
                }
            ]
        });
    }

    function shuffleCopy(items) {
        const copy = [...items];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    }

    function retestSets() {
        const all = test.questions.map(question => question.question_id);
        const history = Storage.getHistory();
        const last = history[history.length - 1] || null;
        const responses = last ? last.per_question : [];

        const pick = predicate =>
            responses.filter(predicate).map(entry => entry.question_id);

        const weak = last
            ? Analytics.bySubtopic(last)
                .filter(item => item.status === 'Weak' ||
                    item.status === 'Needs revision')
                .flatMap(item => item.ids)
            : [];

        const topicSets = [...new Set(
            test.questions.map(question => question.topic_id)
        )].map(topicId => ({
            mode: `topic_${topicId.toLowerCase()}`,
            label: `${Catalog.topicName(topicId)} only`,
            desc: `Sirf ${topicId} questions`,
            ids: test.questions
                .filter(question => question.topic_id === topicId)
                .map(question => question.question_id)
        }));

        return [
            {
                mode: 'full', label: 'Full retest',
                desc: 'Saare questions, full timer', ids: all
            },
            {
                mode: 'wrong_only', label: 'Wrong-only retest',
                desc: 'Pichhli attempt ke galat questions',
                ids: pick(entry => entry.status === 'wrong')
            },
            {
                mode: 'wrong_guessed', label: 'Wrong + guessed-correct',
                desc: 'Unstable knowledge zone',
                ids: pick(entry => entry.status === 'wrong' ||
                    (entry.flags && entry.flags.guessed_correct))
            },
            {
                mode: 'marked', label: 'Marked-for-review retest',
                desc: 'Jo questions flag kiye the',
                ids: pick(entry => entry.marked_for_review)
            },
            {
                mode: 'weak', label: 'Weak-subtopic retest',
                desc: 'Last attempt ke weak areas',
                ids: [...new Set(weak)]
            },
            {
                mode: 'unattempted', label: 'Unattempted-only retest',
                desc: 'Jo questions chhod diye the',
                ids: pick(entry => entry.status === 'unattempted')
            },
            {
                mode: 'random10', label: 'Random 10 revision',
                desc: 'Quick mixed drill',
                ids: shuffleCopy(all).slice(0, Math.min(10, all.length))
            },
            ...topicSets
        ];
    }

    function renderRetest() {
        const container = $('retest-body');
        container.innerHTML = '';

        retestSets().forEach(set => {
            const card = document.createElement('div');
            card.className = 'stat';

            card.innerHTML = `<div class="v">${set.ids.length}</div>
                <div class="l">${esc(set.label)}</div>
                <p class="muted" style="font-size:.85rem">${esc(set.desc)}</p>`;

            const button = document.createElement('button');
            button.textContent = 'Start';
            button.className = 'primary';
            button.disabled = !set.ids.length;
            button.onclick = () => startAttempt(set.ids, set.mode, set.label);

            card.appendChild(button);
            container.appendChild(card);
        });
    }

    /* ---------- result ---------- */
    function onSubmitted(result) {
        lastResult = result;
        renderResult(result);
        show('result');
    }

    function renderResult(result) {
        const history = Storage.getHistory();
        const ready = Analytics.readiness(result, history);

        $('result-head').innerHTML = `
            <h2>${esc(result.test_title)} - Attempt ${result.attempt_number || history.length}</h2>
            <p class="muted">${esc(result.mode_label)} · Submitted ${new Date(result.submitted_at).toLocaleString()} · Reason:
            <strong>${result.submission_reason === 'time_expired'
                ? 'Time expired (auto-submit)' : 'Manual'}</strong> ·
            Tab switches: ${result.tab_switches}</p>`;

        const cards = [
            ['Score', `${result.score} / ${result.max_score}`],
            ['Accuracy', result.accuracy + '%'],
            ['Attempt rate', result.attempt_rate + '%'],
            ['Correct', result.correct],
            ['Wrong', result.wrong],
            ['Unattempted', result.unattempted],
            ['Negative marks lost', '-' + result.negative_lost],
            ['Time used', ExamTimer.human(result.time_used_seconds)],
            ['Avg time / attempted', result.avg_time_per_attempt + 's'],
            ['Guessed correct', result.guessed_correct],
            ['Marked for review',
                `${result.marked_summary.total} ` +
                `(correct ${result.marked_summary.correct}, ` +
                `wrong ${result.marked_summary.wrong})`]
        ];

        $('result-cards').innerHTML = cards.map(([label, value]) =>
            `<div class="stat"><div class="v">${esc(value)}</div>
            <div class="l">${esc(label)}</div></div>`).join('');

        $('result-readiness').innerHTML = `<h3>Readiness</h3>
            <p><span class="badge">${esc(ready.verdict)}</span></p>
            ${ready.notes.length
                ? '<ul>' + ready.notes.map(note =>
                    `<li>${esc(note)}</li>`).join('') + '</ul>'
                : ''}`;
    }

    /* ---------- analytics ---------- */
    function tbl(head, rows) {
        return `<table><thead><tr>${head.map((cell, index) =>
            `<th${index ? ' class="num"' : ''}>${cell}</th>`).join('')}
            </tr></thead><tbody>${rows.map(row =>
                `<tr>${row.map((cell, index) =>
                    `<td${index ? ' class="num"' : ''}>${cell}</td>`).join('')}
            </tr>`).join('')}</tbody></table>`;
    }

    function renderAnalytics(result) {
        const topics = Analytics.byTopic(result);
        const subtopics = Analytics.bySubtopic(result);
        const difficulty = Analytics.byDifficulty(result);
        const time = Analytics.timeStats(result);
        const confidence = Analytics.confidenceMatrix(result);
        const history = Storage.getHistory();
        const trend = Analytics.trends(history);
        const repeated = Analytics.repeatedWrong(history);

        $('analytics-body').innerHTML = `
            <div class="card"><h3>Topic-wise performance</h3>
            ${tbl(['Topic', 'Q', 'Att', 'Correct', 'Wrong',
            'Accuracy', 'Avg time', 'Status'],
            topics.map(item => [esc(item.name), item.total, item.attempted,
            item.correct, item.wrong, item.accuracy + '%',
            item.avg_time + 's', item.status]))}</div>

            <div class="card"><h3>Subtopic-wise performance</h3>
            ${tbl(['Subtopic', 'Q', 'Att', 'Correct', 'Wrong', 'Accuracy',
                'Score', 'Avg time', 'Guessed', 'Status'],
                subtopics.map(item => [esc(item.name), item.total,
                item.attempted, item.correct, item.wrong, item.accuracy + '%',
                item.score, item.avg_time + 's', item.guessed_correct,
                item.status]))}</div>

            <div class="card"><h3>Difficulty-wise performance</h3>
            ${tbl(['Difficulty', 'Correct / Total', 'Accuracy', 'Avg time',
                    'Marks lost', 'Guessed'],
                    difficulty.map(item => [esc(item.name),
                    `${item.correct}/${item.total}`, item.accuracy + '%',
                    item.avg_time + 's', item.marks_lost.toFixed(2),
                    item.guessed_correct]))}</div>

            <div class="card"><h3>Time analytics</h3>
            ${tbl(['Metric', 'Value'], [
                        ['Total active question time',
                            ExamTimer.human(time.total_active)],
                        ['Average per attempted question',
                            time.avg_per_attempted + 's'],
                        ['Too fast (under 10s)', time.too_fast],
                        ['Slow (over estimated)', time.slow],
                        ['Very slow (over 1.5x estimated)', time.very_slow],
                        ['Revisited questions', time.revisited],
                        ['Answer changed', time.changed]])}
            <h3>Slowest questions</h3>
            ${tbl(['Q', 'Subtopic', 'Time', 'Estimated', 'Status'],
                            time.slowest.map(item => [`Q${item.index}`,
                            esc(item.subtopic_name), item.time_spent_seconds + 's',
                            item.estimated_time_seconds + 's', item.status]))}</div>

            <div class="card"><h3>Confidence matrix</h3>
            ${tbl(['Category', 'Interpretation', 'Count'],
                                confidence.map(item => [esc(item.label), esc(item.meaning),
                                item.count]))}
            <p class="muted">Wrong + Sure ko highest revision priority dein.</p>
            </div>

            ${trend.length > 1 ? `<div class="card"><h3>Attempt trend</h3>
            ${tbl(['#', 'Mode', 'Score', 'Accuracy', 'Time', 'Wrong', 'Guessed'],
                                    trend.map(item => [item.n, esc(item.mode),
                                    `${item.score}/${item.max}`, item.accuracy + '%',
                                    ExamTimer.human(item.time), item.wrong,
                                    item.guessed_correct]))}</div>` : ''}

            ${repeated.length ? `<div class="card">
            <h3>Repeatedly wrong questions</h3>
            ${tbl(['Question', 'Times wrong'], repeated.map(item =>
                                        [esc(String(item.text).slice(0, 90)) + '...', item.count]))}
            </div>` : ''}`;
    }

    /* ---------- history ---------- */
    function renderHistory() {
        const history = Storage.getHistory();
        const container = $('history-body');

        if (!history.length) {
            container.innerHTML =
                '<p class="muted">Is test ka koi attempt complete nahi hua.</p>';
            return;
        }

        container.innerHTML = `<div class="card">${tbl(
            ['#', 'Mode', 'Submitted on', 'Reason', 'Score', 'Accuracy',
                'Time used', 'Wrong', 'Guessed correct'],
            history.map((entry, index) => [
                entry.attempt_number || index + 1,
                esc(entry.mode_label),
                new Date(entry.submitted_at).toLocaleString(),
                entry.submission_reason === 'time_expired'
                    ? 'Time expired' : 'Manual',
                `${entry.score}/${entry.max_score}`,
                entry.accuracy + '%',
                ExamTimer.human(entry.time_used_seconds),
                entry.wrong, entry.guessed_correct
            ]))}</div>`;

        const row = document.createElement('div');
        row.className = 'row gap no-print';

        history.slice().reverse().forEach((entry, index) => {
            const button = document.createElement('button');
            button.textContent =
                `Open attempt ${entry.attempt_number || history.length - index}`;

            button.onclick = () => {
                lastResult = entry;
                renderResult(entry);
                show('result');
            };

            row.appendChild(button);
        });

        container.appendChild(row);
    }

    /* ---------- init ---------- */
    async function init() {
        applyPrefs();

        try {
            await Catalog.init();
        } catch (error) {
            $('boot').textContent = error.message +
                ' Local HTTP server se site kholein.';
            return;
        }

        $('boot').hidden = true;

        $('btn-start').onclick = () => startAttempt(
            test.questions.map(question => question.question_id),
            'full', 'Full test'
        );

        $('btn-goto-history').onclick = () => show('history');
        $('btn-goto-retest').onclick = () => show('retest');
        $('btn-back-plan').onclick = renderPlan;
        $('btn-theme').onclick = toggleTheme;
        $('btn-font').onclick = cycleFont;
        $('btn-fs').onclick = goFullscreen;
        $('btn-print').onclick = () => window.print();

        $('bank-search').addEventListener('input', renderLibrary);
        $('bank-type').addEventListener('change', renderLibrary);

        $('btn-export').onclick = () => {
            if (!lastResult) {
                toast('Pehle koi attempt submit karein', 'warn');
                return;
            }

            const doc = ResultExport.build(lastResult, test, {
                history: Storage.getHistory()
            });

            const issues = ResultExport.validate(doc);

            if (issues.length) {
                console.warn('Schema issues:', issues);
                toast(`${issues.length} schema issue - console dekhein`,
                    'warn', 4000);
            } else {
                toast('Schema-valid result export ho gaya');
            }

            ResultExport.download(doc);
        };

        $('btn-export-csv').onclick = () => {
            if (!lastResult) {
                toast('Pehle koi attempt submit karein', 'warn');
                return;
            }

            ResultExport.downloadCSV(lastResult);
        };

        $('btn-clear-history').onclick = () => modal({
            title: 'Clear this test data?',
            body: '<p>Sirf is test ki history aur active attempt delete honge.</p>',
            actions: [
                { label: 'Cancel', cls: 'ghost' },
                {
                    label: 'Delete', cls: 'danger', fn: () => {
                        Storage.wipeScope();
                        renderHistory();
                        toast('Test data cleared');
                    }
                }
            ]
        });

        [...$('post-nav').children].forEach(button => {
            button.onclick = () => {
                if (button.dataset.go === 'home') {
                    renderHome();
                } else {
                    show(button.dataset.go);
                }
            };
        });

        [...$('top-nav').children].forEach(button => {
            button.onclick = () => {
                if (button.dataset.top === 'plan') renderPlan();
                else if (button.dataset.top === 'library') renderLibrary();
                else show(button.dataset.top);
            };
        });

        $('btn-resume').onclick = () => {
            const active = Storage.getActive();

            if (active && !active.submitted_at) {
                Exam.resume(active);
            }
        };

        $('btn-discard').onclick = () => {
            Storage.clearActive();
            Storage.releaseLock();
            renderHome();
        };

        const live = Storage.findLiveAttempt();

        if (live) {
            try {
                test = await Catalog.buildRuntime(live.scope_id);
                Storage.useScope(live.scope_id);
                Exam.setTest(test);

                if (Date.now() >= new Date(live.attempt.ends_at).getTime()) {
                    Exam.resume(live.attempt);
                    return;
                }

                renderHome();
                return;
            } catch (error) {
                console.warn('Live attempt resume failed:', error);
                Storage.useScope(live.scope_id);
                Storage.clearActive();
                Storage.releaseLock();
            }
        }

        renderPlan();
    }

    document.addEventListener('DOMContentLoaded', init);

    return {
        show, toast, modal, onSubmitted,
        get test() { return test; }
    };
})();