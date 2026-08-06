/* Live exam controller: navigation, responses, palette, per-question time */
const Exam = (() => {
    let test = null, attempt = null, timer = null;
    let questionMap = new Map();
    let autosaveId = null, heartbeatId = null;
    let activeSince = null, bound = false, finishing = false;

    const $ = id => document.getElementById(id);

    const blank = () => ({
        selected_option: null, visited: false, marked_for_review: false,
        confidence: null, time_spent_seconds: 0, visit_count: 0,
        answer_change_count: 0, first_opened_at: null,
        error_type: null, personal_note: ''
    });

    function setTest(runtime) {
        test = runtime;
        questionMap = new Map(runtime.questions.map(q => [q.question_id, q]));
    }

    function makeAttemptId() {
        const stamp = new Date().toISOString().replace(/[-:.TZ]/g, '');

        const random = (crypto && crypto.randomUUID)
            ? crypto.randomUUID().slice(0, 8)
            : Math.random().toString(36).slice(2, 10);

        return `${test.test_id}_ATT_${stamp}_${random}`.toUpperCase();
    }

    const shuffleArray = items => {
        const copy = [...items];

        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }

        return copy;
    };

    function buildAttempt({ ids, mode, label, durationSeconds, shuffle }) {
        const list = shuffle ? shuffleArray(ids) : [...ids];
        const now = Date.now();
        const responses = {};

        list.forEach(id => { responses[id] = blank(); });

        return {
            attempt_id: makeAttemptId(),
            test_id: test.test_id,
            bank_ids: test.source_bank_ids,
            mode, mode_label: label,
            question_ids: list,
            started_at: new Date(now).toISOString(),
            ends_at: new Date(now + durationSeconds * 1000).toISOString(),
            duration_seconds: durationSeconds,
            submitted_at: null, submission_reason: null,
            current_index: 0, tab_switches: 0, responses
        };
    }

    /* ---------- lifecycle ---------- */
    function start(config) {
        if (Storage.lockHeld() && !confirm(
            'Doosre tab me ek attempt active lag raha hai. Phir bhi start karein?'
        )) {
            return;
        }

        attempt = buildAttempt(config);
        Storage.claimLock();
        Storage.saveActive(attempt);
        launch();
    }

    function resume(saved) {
        attempt = saved;

        attempt.question_ids = attempt.question_ids.filter(
            id => questionMap.has(id)
        );

        attempt.question_ids.forEach(id => {
            if (!attempt.responses[id]) {
                attempt.responses[id] = blank();
            }
        });

        if (!attempt.question_ids.length) {
            App.toast('Resume fail: questions bank se match nahi hue', 'bad');
            Storage.clearActive();
            Storage.releaseLock();
            attempt = null;
            return;
        }

        attempt.current_index = Math.min(
            attempt.current_index || 0, attempt.question_ids.length - 1
        );

        Storage.claimLock();
        launch();
    }

    function launch() {
        finishing = false;
        App.show('exam');
        $('e-title').textContent = test.title;
        bindOnce();
        buildPalette();
        goTo(attempt.current_index || 0, true);

        timer = new ExamTimer({
            endsAt: new Date(attempt.ends_at).getTime(),
            onTick: renderTimer,
            onWarning: seconds => App.toast(
                `${Math.round(seconds / 60)} minute remaining`, 'warn', 4000
            ),
            onExpire: () => finish('time_expired')
        });

        timer.start();

        activeSince = document.hidden ? null : Date.now();
        autosaveId = setInterval(() => { accrue(); persist(); }, 3000);
        heartbeatId = setInterval(() => Storage.beatLock(), 5000);
    }

    function renderTimer(remaining) {
        const element = $('e-timer');
        element.textContent = ExamTimer.fmt(remaining);
        element.classList.toggle('warn', remaining <= 300 && remaining > 60);
        element.classList.toggle('crit', remaining <= 60);
    }

    /* ---------- time accounting ---------- */
    function accrue() {
        if (activeSince && !document.hidden && attempt && !attempt.submitted_at) {
            const qid = currentId();

            if (qid) {
                attempt.responses[qid].time_spent_seconds +=
                    (Date.now() - activeSince) / 1000;
            }
        }

        activeSince = document.hidden ? null : Date.now();
    }

    const persist = () => {
        if (attempt && !attempt.submitted_at) {
            Storage.saveActive(attempt);
        }
    };

    /* ---------- state helpers ---------- */
    const currentId = () =>
        attempt ? attempt.question_ids[attempt.current_index] : null;

    const currentResponse = () => attempt.responses[currentId()];

    function statusOf(response) {
        if (!response.visited) return 'not_visited';

        if (response.marked_for_review) {
            return response.selected_option ? 'answered_marked' : 'marked';
        }

        return response.selected_option ? 'answered' : 'not_answered';
    }

    function counts() {
        const totals = {
            answered: 0, not_answered: 0, not_visited: 0,
            marked: 0, answered_marked: 0
        };

        attempt.question_ids.forEach(id => {
            totals[statusOf(attempt.responses[id])]++;
        });

        return totals;
    }

    /* ---------- rendering ---------- */
    function goTo(index, first) {
        if (!attempt || attempt.submitted_at) return;
        if (index < 0 || index >= attempt.question_ids.length) return;
        if (!first) accrue();

        attempt.current_index = index;

        const response = attempt.responses[currentId()];

        if (!response.visited) {
            response.visited = true;
            response.first_opened_at = new Date().toISOString();
        }

        response.visit_count = (response.visit_count || 0) + 1;
        activeSince = document.hidden ? null : Date.now();

        renderQuestion();
        persist();
    }

    function renderQuestion() {
        const question = questionMap.get(currentId());
        const response = currentResponse();
        const position = attempt.current_index + 1;
        const total = attempt.question_ids.length;

        $('e-counter').textContent = `Question ${position} of ${total}`;
        $('q-num').textContent = 'Q' + position;
        $('q-topic').textContent = question.subtopic_name || question.topic_id;
        $('q-diff').textContent = question.difficulty || '';
        $('q-marks').textContent =
            `+${question.marks} / -${question.negative_marks}`;
        $('q-text').textContent = question.question_text;

        const box = $('q-options');
        box.innerHTML = '';

        question.options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'opt';
            button.type = 'button';
            button.setAttribute('role', 'radio');
            button.setAttribute(
                'aria-checked',
                String(response.selected_option === option.id)
            );
            button.dataset.opt = option.id;
            button.innerHTML =
                `<span class="key">${option.id}</span><span class="txt"></span>`;
            button.querySelector('.txt').textContent = option.text;
            button.addEventListener('click', () => select(option.id));
            box.appendChild(button);
        });

        [...$('conf-btns').children].forEach(button =>
            button.classList.toggle(
                'on', response.confidence === button.dataset.conf
            )
        );

        $('btn-prev').disabled = attempt.current_index === 0;
        $('btn-save').textContent = position === total ? 'Save' : 'Save & Next';
        updatePalette();
    }

    function buildPalette() {
        const grid = $('pgrid');
        grid.innerHTML = '';

        attempt.question_ids.forEach((id, index) => {
            const button = document.createElement('button');
            button.className = 'pbtn';
            button.textContent = index + 1;
            button.setAttribute('aria-label', `Question ${index + 1}`);
            button.addEventListener('click', () => {
                goTo(index);
                closeDrawer();
            });
            grid.appendChild(button);
        });
    }

    function updatePalette() {
        const buttons = $('pgrid').children;

        attempt.question_ids.forEach((id, index) => {
            const status = statusOf(attempt.responses[id]);
            const button = buttons[index];

            button.className = 'pbtn st-' + status +
                (index === attempt.current_index ? ' current' : '');

            button.title = `Q${index + 1} - ${status.replace(/_/g, ' ')}`;
        });

        const totals = counts();

        $('counts').innerHTML = `
            <span>Answered</span><b>${totals.answered}</b>
            <span>Not answered</span><b>${totals.not_answered}</b>
            <span>Not visited</span><b>${totals.not_visited}</b>
            <span>Marked for review</span><b>${totals.marked}</b>
            <span>Answered &amp; marked</span><b>${totals.answered_marked}</b>`;

        $('e-attempted').textContent =
            `Attempted ${totals.answered + totals.answered_marked}` +
            `/${attempt.question_ids.length}`;
    }

    /* ---------- actions ---------- */
    function select(optionId) {
        const response = currentResponse();

        if (response.selected_option && response.selected_option !== optionId) {
            response.answer_change_count++;
        }

        response.selected_option = optionId;
        renderQuestion();
        persist();
    }

    function setConfidence(level) {
        const response = currentResponse();
        response.confidence = response.confidence === level ? null : level;
        renderQuestion();
        persist();
    }

    function clearResponse() {
        const response = currentResponse();

        if (!response.selected_option) {
            App.toast('Koi response select nahi hai');
            return;
        }

        response.selected_option = null;
        response.confidence = null;
        renderQuestion();
        persist();
        App.toast('Response cleared');
    }

    function saveNext() {
        const response = currentResponse();

        if (response.marked_for_review && response.selected_option) {
            response.marked_for_review = false;
        }

        next();
    }

    function markNext() {
        currentResponse().marked_for_review = true;
        next();
    }

    function next() {
        persist();

        if (attempt.current_index < attempt.question_ids.length - 1) {
            goTo(attempt.current_index + 1);
        } else {
            renderQuestion();
            App.toast('Last question - palette se navigate karein');
        }
    }

    const prev = () => goTo(attempt.current_index - 1);

    /* ---------- submit ---------- */
    function submitSummaryHTML() {
        const totals = counts();
        const total = attempt.question_ids.length;
        const pending =
            totals.not_answered + totals.not_visited + totals.marked;

        return `<table><tbody>
            <tr><td>Total questions</td><td class="num">${total}</td></tr>
            <tr><td>Answered</td><td class="num">${totals.answered + totals.answered_marked}</td></tr>
            <tr><td>Not answered</td><td class="num">${totals.not_answered + totals.marked}</td></tr>
            <tr><td>Not visited</td><td class="num">${totals.not_visited}</td></tr>
            <tr><td>Marked for review</td><td class="num">${totals.marked + totals.answered_marked}</td></tr>
            </tbody></table>
            ${pending ? `<p class="warn-note"><strong>${pending} question(s)
            unattempted hain.</strong> Submit ke baad answers lock ho jayenge.</p>`
                : ''}`;
    }

    function askSubmit() {
        accrue();

        App.modal({
            title: 'Submit Test?',
            body: submitSummaryHTML(),
            actions: [
                { label: 'Continue Test', cls: 'ghost' },
                { label: 'Submit Now', cls: 'danger', fn: () => finish('manual') }
            ]
        });
    }

    function finish(reason) {
        if (!attempt || attempt.submitted_at || finishing) return;

        finishing = true;
        accrue();

        if (timer) timer.stop();

        clearInterval(autosaveId);
        clearInterval(heartbeatId);

        attempt.question_ids.forEach(id => {
            attempt.responses[id].time_spent_seconds =
                Math.round(attempt.responses[id].time_spent_seconds);
        });

        attempt.submitted_at = new Date().toISOString();
        attempt.submission_reason = reason;

        const result = Scoring.evaluate(test, attempt);
        result.attempt_number = Storage.addHistory(result);

        Storage.updateHistory(result.attempt_id, entry => {
            entry.attempt_number = Storage.getHistory().length;
        });

        Storage.clearActive();
        Storage.releaseLock();

        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => { });
        }

        if (reason === 'time_expired') {
            App.toast('Time over - test auto-submitted', 'bad', 5000);
        }

        attempt = null;
        App.onSubmitted(result);
    }

    /* ---------- events ---------- */
    const closeDrawer = () => $('palette-panel').classList.remove('open');

    function bindOnce() {
        if (bound) return;
        bound = true;

        $('btn-save').onclick = saveNext;
        $('btn-mark').onclick = markNext;
        $('btn-clear').onclick = clearResponse;
        $('btn-prev').onclick = prev;
        $('btn-submit-test').onclick = askSubmit;
        $('btn-palette').onclick = () =>
            $('palette-panel').classList.toggle('open');

        [...$('conf-btns').children].forEach(button => {
            button.onclick = () => setConfidence(button.dataset.conf);
        });

        document.addEventListener('visibilitychange', () => {
            if (!attempt || attempt.submitted_at) return;

            if (document.hidden) {
                accrue();
                activeSince = null;
                attempt.tab_switches = (attempt.tab_switches || 0) + 1;
                persist();
            } else {
                activeSince = Date.now();
                App.toast(
                    `Tab switch recorded (${attempt.tab_switches})`, 'warn'
                );
            }
        });

        window.addEventListener('beforeunload', event => {
            if (attempt && !attempt.submitted_at) {
                accrue();
                persist();
                event.preventDefault();
                event.returnValue = '';
            }
        });

        document.addEventListener('fullscreenchange', () => {
            if (attempt && !attempt.submitted_at && !document.fullscreenElement) {
                App.toast('Fullscreen exit hua', 'warn');
            }
        });

        document.addEventListener('keydown', event => {
            if (!attempt || attempt.submitted_at) return;
            if ($('view-exam').hidden) return;

            const tag = (event.target.tagName || '').toLowerCase();

            if (['input', 'textarea', 'select'].includes(tag)) return;
            if (event.ctrlKey || event.metaKey || event.altKey) return;

            const key = event.key.toUpperCase();
            const question = questionMap.get(currentId());

            if (['1', '2', '3', '4'].includes(key)) {
                const option = question.options[Number(key) - 1];

                if (option) {
                    select(option.id);
                    event.preventDefault();
                }
            } else if (['A', 'B', 'C', 'D'].includes(key)) {
                if (question.options.some(option => option.id === key)) {
                    select(key);
                    event.preventDefault();
                }
            } else if (key === 'N') {
                saveNext();
                event.preventDefault();
            } else if (key === 'P') {
                prev();
                event.preventDefault();
            } else if (key === 'M') {
                markNext();
                event.preventDefault();
            } else if (key === 'C') {
                clearResponse();
                event.preventDefault();
            }
        });
    }

    return {
        setTest, start, resume, finish,
        get current() { return attempt; }
    };
})();