/* Live exam controller: navigation, responses, palette, per-question time */
const Exam = (() => {
    let bank = null, attempt = null, timer = null, qmap = {}, autosaveId = null, heartbeatId = null;
    let activeSince = null, bound = false, finishing = false;

    const $ = id => document.getElementById(id);
    const blank = () => ({
        selected_option: null, visited: false, marked_for_review: false, confidence: null,
        time_spent_seconds: 0, visit_count: 0, answer_change_count: 0,
        first_opened_at: null, error_type: null, personal_note: ''
    });

    function setBank(b) { bank = b; qmap = {}; b.questions.forEach(q => qmap[q.question_id] = q); }

    function buildAttempt({ ids, mode, label, durationSeconds, shuffle }) {
        const list = shuffle ? shuffleArr([...ids]) : [...ids];
        const now = Date.now();
        const responses = {};
        list.forEach(id => responses[id] = blank());
        return {
            attempt_id: `${bank.bank_id}_ATT_${new Date(now).toISOString().replace(/[-:.TZ]/g, '').slice(0, 14)}`,
            bank_id: bank.bank_id, mode, mode_label: label,
            question_ids: list, started_at: new Date(now).toISOString(),
            ends_at: new Date(now + durationSeconds * 1000).toISOString(),
            duration_seconds: durationSeconds, submitted_at: null, submission_reason: null,
            current_index: 0, tab_switches: 0, responses
        };
    }
    const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };

    /* ---------- lifecycle ---------- */
    function start(cfg) {
        if (Storage.lockHeld() && !confirm('Doosre tab me ek attempt already active lag raha hai. Phir bhi start karein?')) return;
        attempt = buildAttempt(cfg);
        Storage.claimLock(); Storage.saveActive(attempt);
        launch();
    }

    function resume(saved) {
        attempt = saved;
        // missing response records (older data) safe-fill
        attempt.question_ids.forEach(id => { if (!attempt.responses[id]) attempt.responses[id] = blank(); });
        Storage.claimLock();
        launch();
    }

    function launch() {
        finishing = false;
        App.show('exam');
        $('e-title').textContent = bank.title;
        bindOnce();
        buildPalette();
        goTo(attempt.current_index || 0, true);

        timer = new ExamTimer({
            endsAt: new Date(attempt.ends_at).getTime(),
            onTick: renderTimer,
            onWarning: s => App.toast(`${Math.round(s / 60)} minute remaining`, 'warn', 4000),
            onExpire: () => finish('time_expired')
        });
        timer.start();

        activeSince = document.hidden ? null : Date.now();
        autosaveId = setInterval(() => { accrue(); persist(); }, 3000);
        heartbeatId = setInterval(() => Storage.beatLock(), 5000);
    }

    function renderTimer(rem) {
        const el = $('e-timer');
        el.textContent = ExamTimer.fmt(rem);
        el.classList.toggle('warn', rem <= 300 && rem > 60);
        el.classList.toggle('crit', rem <= 60);
    }

    /* ---------- time accounting ---------- */
    function accrue() {
        if (activeSince && !document.hidden && attempt && !attempt.submitted_at) {
            const qid = curId();
            if (qid) attempt.responses[qid].time_spent_seconds += (Date.now() - activeSince) / 1000;
        }
        activeSince = document.hidden ? null : Date.now();
    }
    const persist = () => { if (attempt && !attempt.submitted_at) Storage.saveActive(attempt); };

    /* ---------- state helpers ---------- */
    const curId = () => attempt ? attempt.question_ids[attempt.current_index] : null;
    const curResp = () => attempt.responses[curId()];
    function statusOf(r) {
        if (!r.visited) return 'not_visited';
        if (r.marked_for_review) return r.selected_option ? 'answered_marked' : 'marked';
        return r.selected_option ? 'answered' : 'not_answered';
    }
    function counts() {
        const c = { answered: 0, not_answered: 0, not_visited: 0, marked: 0, answered_marked: 0 };
        attempt.question_ids.forEach(id => c[statusOf(attempt.responses[id])]++);
        return c;
    }

    /* ---------- rendering ---------- */
    function goTo(i, first) {
        if (!attempt || attempt.submitted_at) return;
        if (i < 0 || i >= attempt.question_ids.length) return;
        if (!first) accrue();
        attempt.current_index = i;
        const qid = curId(), r = attempt.responses[qid];
        if (!r.visited) { r.visited = true; r.first_opened_at = new Date().toISOString(); }
        r.visit_count = (r.visit_count || 0) + 1;
        activeSince = document.hidden ? null : Date.now();
        renderQuestion();
        persist();
    }

    function renderQuestion() {
        const q = qmap[curId()], r = curResp(), n = attempt.current_index + 1, tot = attempt.question_ids.length;
        $('e-counter').textContent = `Question ${n} of ${tot}`;
        $('q-num').textContent = 'Q' + n;
        $('q-topic').textContent = q.subtopic_name || '';
        $('q-diff').textContent = q.difficulty || '';
        $('q-marks').textContent = `+${q.marks} / -${q.negative_marks}`;
        $('q-text').textContent = q.question_text;

        const box = $('q-options'); box.innerHTML = '';
        q.options.forEach(o => {                       // NOTE: correctness/explanation DOM me nahi jaata
            const b = document.createElement('button');
            b.className = 'opt'; b.type = 'button'; b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', String(r.selected_option === o.id));
            b.dataset.opt = o.id;
            b.innerHTML = `<span class="key">${o.id}</span><span class="txt"></span>`;
            b.querySelector('.txt').textContent = o.text;
            b.addEventListener('click', () => select(o.id));
            box.appendChild(b);
        });

        [...$('conf-btns').children].forEach(b => b.classList.toggle('on', r.confidence === b.dataset.conf));
        $('btn-prev').disabled = attempt.current_index === 0;
        $('btn-save').textContent = (n === tot) ? 'Save' : 'Save & Next';
        updatePalette();
    }

    function buildPalette() {
        const g = $('pgrid'); g.innerHTML = '';
        attempt.question_ids.forEach((id, i) => {
            const b = document.createElement('button');
            b.className = 'pbtn'; b.textContent = i + 1; b.dataset.i = i;
            b.setAttribute('aria-label', `Question ${i + 1}`);
            b.addEventListener('click', () => { goTo(i); closeDrawer(); });
            g.appendChild(b);
        });
    }

    function updatePalette() {
        const kids = $('pgrid').children;
        attempt.question_ids.forEach((id, i) => {
            const st = statusOf(attempt.responses[id]);
            const b = kids[i];
            b.className = 'pbtn st-' + st + (i === attempt.current_index ? ' current' : '');
            b.title = `Q${i + 1} — ${st.replace(/_/g, ' ')}`;
        });
        const c = counts();
        $('counts').innerHTML = `
      <span>Answered</span><b>${c.answered}</b>
      <span>Not answered</span><b>${c.not_answered}</b>
      <span>Not visited</span><b>${c.not_visited}</b>
      <span>Marked for review</span><b>${c.marked}</b>
      <span>Answered &amp; marked</span><b>${c.answered_marked}</b>`;
        $('e-attempted').textContent = `Attempted ${c.answered + c.answered_marked}/${attempt.question_ids.length}`;
    }

    /* ---------- actions ---------- */
    function select(optId) {
        const r = curResp();
        if (r.selected_option && r.selected_option !== optId) r.answer_change_count++;
        r.selected_option = optId;
        renderQuestion(); persist();
    }
    function setConfidence(c) { const r = curResp(); r.confidence = (r.confidence === c) ? null : c; renderQuestion(); persist(); }
    function clearResponse() {
        const r = curResp();
        if (!r.selected_option) { App.toast('Koi response select nahi hai'); return; }
        r.selected_option = null; r.confidence = null;   // review flag preserved
        renderQuestion(); persist(); App.toast('Response cleared');
    }
    function saveNext() {
        const r = curResp();
        if (r.marked_for_review && r.selected_option) r.marked_for_review = false;
        next();
    }
    function markNext() { curResp().marked_for_review = true; next(); }
    function next() {
        persist();
        if (attempt.current_index < attempt.question_ids.length - 1) goTo(attempt.current_index + 1);
        else { renderQuestion(); App.toast('Last question — palette se navigate karein'); }
    }
    const prev = () => goTo(attempt.current_index - 1);

    /* ---------- submit ---------- */
    function submitSummaryHTML() {
        const c = counts(), tot = attempt.question_ids.length;
        const unans = c.not_answered + c.not_visited + c.marked;
        return `<table><tbody>
      <tr><td>Total questions</td><td class="num">${tot}</td></tr>
      <tr><td>Answered</td><td class="num">${c.answered + c.answered_marked}</td></tr>
      <tr><td>Not answered</td><td class="num">${c.not_answered + c.marked}</td></tr>
      <tr><td>Not visited</td><td class="num">${c.not_visited}</td></tr>
      <tr><td>Marked for review</td><td class="num">${c.marked + c.answered_marked}</td></tr>
      </tbody></table>
      ${unans ? `<p class="warn-note"><strong>${unans} question(s) unattempted hain.</strong> Submit ke baad answers lock ho jayenge.</p>` : ''}`;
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
        if (!attempt || attempt.submitted_at || finishing) return;   // double submission guard
        finishing = true;
        accrue();
        if (timer) timer.stop();
        clearInterval(autosaveId); clearInterval(heartbeatId);
        attempt.question_ids.forEach(id => {
            attempt.responses[id].time_spent_seconds = Math.round(attempt.responses[id].time_spent_seconds);
        });
        attempt.submitted_at = new Date().toISOString();
        attempt.submission_reason = reason;

        const result = Scoring.evaluate(bank, attempt);
        result.attempt_number = Storage.addHistory(result);
        Storage.updateHistory(result.attempt_id, e => { e.attempt_number = Storage.getHistory().length; });
        Storage.clearActive(); Storage.releaseLock();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
        if (reason === 'time_expired') App.toast('Time over — test auto-submitted', 'bad', 5000);
        const done = attempt; attempt = null;
        App.onSubmitted(result, done);
    }

    /* ---------- events ---------- */
    const closeDrawer = () => $('palette-panel').classList.remove('open');

    function bindOnce() {
        if (bound) return; bound = true;
        $('btn-save').onclick = saveNext;
        $('btn-mark').onclick = markNext;
        $('btn-clear').onclick = clearResponse;
        $('btn-prev').onclick = prev;
        $('btn-submit-test').onclick = askSubmit;
        $('btn-palette').onclick = () => $('palette-panel').classList.toggle('open');
        [...$('conf-btns').children].forEach(b => b.onclick = () => setConfidence(b.dataset.conf));

        document.addEventListener('visibilitychange', () => {
            if (!attempt || attempt.submitted_at) return;
            if (document.hidden) {
                accrue(); activeSince = null;
                attempt.tab_switches = (attempt.tab_switches || 0) + 1;
                persist();
            } else {
                activeSince = Date.now();
                App.toast(`Tab switch recorded (${attempt.tab_switches})`, 'warn');
            }
        });

        window.addEventListener('beforeunload', e => {
            if (attempt && !attempt.submitted_at) { accrue(); persist(); e.preventDefault(); e.returnValue = ''; }
        });

        document.addEventListener('fullscreenchange', () => {
            if (attempt && !attempt.submitted_at && !document.fullscreenElement) App.toast('Fullscreen exit hua', 'warn');
        });

        document.addEventListener('keydown', e => {
            if (!attempt || attempt.submitted_at) return;
            if (document.getElementById('view-exam').hidden) return;
            const tag = (e.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey || e.altKey) return;
            const k = e.key.toUpperCase();
            const q = qmap[curId()];
            if (['1', '2', '3', '4'].includes(k)) { const o = q.options[+k - 1]; if (o) { select(o.id); e.preventDefault(); } }
            else if (['A', 'B', 'C', 'D'].includes(k)) { if (q.options.some(o => o.id === k)) { select(k); e.preventDefault(); } }
            else if (k === 'N') { saveNext(); e.preventDefault(); }
            else if (k === 'P') { prev(); e.preventDefault(); }
            else if (k === 'M') { markNext(); e.preventDefault(); }
            else if (k === 'C') { clearResponse(); e.preventDefault(); }
        });
    }

    return { setBank, start, resume, finish, get current() { return attempt; } };
})();