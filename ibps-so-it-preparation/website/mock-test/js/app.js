/* Views, bank loading, result/analytics/history/retest screens */
const App = (() => {
    let bank = null, lastResult = null;
    const $ = id => document.getElementById(id);
    const VIEWS = ['home', 'exam', 'result', 'review', 'analytics', 'notebook', 'history', 'retest'];
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* ---------- shell ---------- */
    function show(name) {
        VIEWS.forEach(v => $('view-' + v).hidden = (v !== name));
        const post = !['home', 'exam'].includes(name);
        $('post-nav').hidden = !post;
        [...$('post-nav').children].forEach(b => b.classList.toggle('on', b.dataset.go === name));
        if (name === 'review' && lastResult) Review.render(lastResult);
        if (name === 'analytics' && lastResult) renderAnalytics(lastResult);
        if (name === 'notebook') Review.notebook();
        if (name === 'history') renderHistory();
        if (name === 'retest') renderRetest();
        window.scrollTo(0, 0);
    }

    let toastId = null;
    function toast(msg, kind, ms) {
        const t = $('toast'); t.textContent = msg; t.className = 'toast ' + (kind || ''); t.hidden = false;
        clearTimeout(toastId); toastId = setTimeout(() => t.hidden = true, ms || 2200);
    }

    function modal({ title, body, actions }) {
        $('modal-title').textContent = title;
        $('modal-body').innerHTML = body;
        const box = $('modal-actions'); box.innerHTML = '';
        (actions || [{ label: 'OK' }]).forEach(a => {
            const b = document.createElement('button');
            b.textContent = a.label; b.className = a.cls || '';
            b.onclick = () => { $('modal').hidden = true; if (a.fn) a.fn(); };
            box.appendChild(b);
        });
        $('modal').hidden = false;
        box.firstChild && box.lastChild.focus();
    }

    /* ---------- prefs ---------- */
    function applyPrefs() {
        const p = Storage.getPrefs();
        document.documentElement.dataset.theme = p.theme || 'light';
        document.documentElement.dataset.fs = p.fs || 'md';
    }
    function toggleTheme() {
        const p = Storage.getPrefs(); p.theme = (p.theme === 'dark' ? 'light' : 'dark');
        Storage.savePrefs(p); applyPrefs();
    }
    function cycleFont() {
        const order = ['sm', 'md', 'lg'], p = Storage.getPrefs();
        p.fs = order[(order.indexOf(p.fs || 'md') + 1) % 3]; Storage.savePrefs(p); applyPrefs();
    }
    const goFullscreen = () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { });
        else document.exitFullscreen().catch(() => { });
    };

    /* ---------- home ---------- */
    function renderHome() {
        const s = bank.settings;
        $('home-title').textContent = bank.title;
        $('home-desc').textContent = bank.description;
        $('i-title').textContent = bank.title;
        $('i-count').textContent = bank.questions.length;
        $('i-time').textContent = s.time_limit_minutes + ' minutes';
        $('i-max').textContent = bank.questions.reduce((a, q) => a + (q.marks ?? s.default_marks), 0);
        $('i-marks').textContent = '+' + s.default_marks;
        $('i-neg').textContent = s.negative_marking.enabled ? `-${s.negative_marking.value} per wrong answer` : 'None';
        $('opt-shuffle').checked = !!s.shuffle_questions;

        const active = Storage.getActive();
        if (active && !active.submitted_at) {
            const rem = Math.max(0, Math.round((new Date(active.ends_at).getTime() - Date.now()) / 1000));
            $('resume-banner').hidden = false;
            $('resume-info').textContent =
                `${active.mode_label} · started ${new Date(active.started_at).toLocaleString()} · remaining ${ExamTimer.fmt(rem)}`;
        } else $('resume-banner').hidden = true;
        show('home');
    }

    /* ---------- start / retest ---------- */
    function perQuestionSeconds() {
        return (bank.settings.time_limit_minutes * 60) / bank.settings.total_questions;
    }
    function startAttempt(ids, mode, label) {
        if (!ids.length) { toast('Is mode ke liye koi question nahi mila', 'bad'); return; }
        const dur = Math.max(120, Math.round(perQuestionSeconds() * ids.length));
        modal({
            title: 'Start ' + label + '?',
            body: `<p>${ids.length} questions · ${Math.round(dur / 60)} minutes · +${bank.settings.default_marks} / -${bank.settings.negative_marking.value}</p>
             <p class="muted">Timer start hote hi chal padega aur refresh par bhi continue rahega.</p>`,
            actions: [{ label: 'Cancel', cls: 'ghost' }, {
                label: 'Start', cls: 'primary', fn: () => {
                    if ($('opt-fullscreen').checked) goFullscreen();
                    Exam.start({ ids, mode, label, durationSeconds: dur, shuffle: $('opt-shuffle').checked });
                }
            }]
        });
    }

    function retestSets() {
        const all = bank.questions.map(q => q.question_id);
        const last = Storage.getHistory().slice(-1)[0] || null;
        const pq = last ? last.per_question : [];
        const pick = fn => pq.filter(fn).map(p => p.question_id);
        const weak = last ? Analytics.bySubtopic(last)
            .filter(s => s.status === 'Weak' || s.status === 'Needs revision')
            .flatMap(s => s.ids) : [];
        const rnd = [...all].sort(() => Math.random() - .5).slice(0, 10);
        return [
            { mode: 'full', label: 'Full retest', desc: 'Saare questions, full timer', ids: all },
            { mode: 'wrong_only', label: 'Wrong-only retest', desc: 'Pichhli attempt ke galat questions', ids: pick(p => p.status === 'wrong') },
            { mode: 'wrong_guessed', label: 'Wrong + guessed-correct', desc: 'Unstable knowledge zone', ids: pick(p => p.status === 'wrong' || p.flags.guessed_correct) },
            { mode: 'marked', label: 'Marked-for-review retest', desc: 'Jo flag kiye the', ids: pick(p => p.marked_for_review) },
            { mode: 'normalization', label: 'Normalization only', desc: 'Subtopic IT_01_07', ids: bank.questions.filter(q => q.subtopic_id === 'IT_01_07').map(q => q.question_id) },
            { mode: 'fd', label: 'Functional dependencies only', desc: 'Subtopic IT_01_06', ids: bank.questions.filter(q => q.subtopic_id === 'IT_01_06').map(q => q.question_id) },
            { mode: 'weak', label: 'Weak-subtopic retest', desc: 'Last attempt ke weak areas', ids: [...new Set(weak)] },
            { mode: 'random10', label: 'Random 10 revision', desc: 'Quick 8-minute drill', ids: rnd },
            { mode: 'unattempted', label: 'Unattempted-only retest', desc: 'Jo chhod diye the', ids: pick(p => p.status === 'unattempted') }
        ];
    }

    function renderRetest() {
        const box = $('retest-body'); box.innerHTML = '';
        retestSets().forEach(s => {
            const c = document.createElement('div'); c.className = 'stat';
            c.innerHTML = `<div class="v">${s.ids.length}</div><div class="l">${esc(s.label)}</div>
        <p class="muted" style="font-size:.85rem">${esc(s.desc)}</p>`;
            const b = document.createElement('button');
            b.textContent = 'Start'; b.className = 'primary'; b.disabled = !s.ids.length;
            b.onclick = () => startAttempt(s.ids, s.mode, s.label);
            c.appendChild(b); box.appendChild(c);
        });
    }

    /* ---------- result ---------- */
    function onSubmitted(result) {
        lastResult = result;
        renderResult(result);
        show('result');
    }

    function renderResult(r) {
        const hist = Storage.getHistory();
        const ready = Analytics.readiness(r, hist);
        $('result-head').innerHTML = `
      <h2>${esc(r.mode_label)} — Attempt ${r.attempt_number || hist.length}</h2>
      <p class="muted">Submitted ${new Date(r.submitted_at).toLocaleString()} ·
      Reason: <strong>${r.submission_reason === 'time_expired' ? 'Time expired (auto-submit)' : 'Manual'}</strong> ·
      Tab switches: ${r.tab_switches}</p>`;

        const cards = [
            ['Score', `${r.score} / ${r.max_score}`],
            ['Accuracy', r.accuracy + '%'],
            ['Attempt rate', r.attempt_rate + '%'],
            ['Correct', r.correct], ['Wrong', r.wrong], ['Unattempted', r.unattempted],
            ['Negative marks lost', '-' + r.negative_lost],
            ['Time used', ExamTimer.human(r.time_used_seconds)],
            ['Avg time / attempted', r.avg_time_per_attempt + 's'],
            ['Guessed correct', r.guessed_correct],
            ['Marked for review', `${r.marked_summary.total} (✔${r.marked_summary.correct} ✘${r.marked_summary.wrong} –${r.marked_summary.unattempted})`]
        ];
        $('result-cards').innerHTML = cards.map(([l, v]) =>
            `<div class="stat"><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></div>`).join('');

        $('result-readiness').innerHTML = `<h3>Readiness</h3>
      <p><span class="badge">${esc(ready.verdict)}</span></p>
      ${ready.notes.length ? '<ul>' + ready.notes.map(n => `<li>${esc(n)}</li>`).join('') + '</ul>' : ''}`;
    }

    /* ---------- analytics view ---------- */
    function tbl(head, rows) {
        return `<table><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }

    function renderAnalytics(r) {
        const sub = Analytics.bySubtopic(r), dif = Analytics.byDifficulty(r),
            t = Analytics.timeStats(r), conf = Analytics.confidenceMatrix(r),
            hist = Storage.getHistory(), tr = Analytics.trends(hist), rep = Analytics.repeatedWrong(hist);

        $('analytics-body').innerHTML = `
      <div class="card"><h3>Subtopic-wise performance</h3>
      ${tbl(['Subtopic', 'Q', 'Att', 'Correct', 'Wrong', 'Accuracy', 'Score', 'Avg time', 'Guessed', 'Status'],
            sub.map(s => [esc(s.name), s.total, s.attempted, s.correct, s.wrong, s.accuracy + '%',
            s.score, s.avg_time + 's', s.guessed_correct, s.status]))}</div>

      <div class="card"><h3>Difficulty-wise performance</h3>
      ${tbl(['Difficulty', 'Correct / Total', 'Accuracy', 'Avg time', 'Marks lost', 'Guessed'],
                dif.map(d => [esc(d.name), `${d.correct}/${d.total}`, d.accuracy + '%', d.avg_time + 's',
                d.marks_lost.toFixed(2), d.guessed_correct]))}</div>

      <div class="card"><h3>Time analytics</h3>
      ${tbl(['Metric', 'Value'], [
                    ['Total active question time', ExamTimer.human(t.total_active)],
                    ['Average per attempted question', t.avg_per_attempted + 's'],
                    ['Too fast (&lt;10s)', t.too_fast], ['Slow (&gt; estimated)', t.slow],
                    ['Very slow (&gt;1.5x estimated)', t.very_slow],
                    ['Revisited questions', t.revisited], ['Answer changed', t.changed]])}
      <h3>Slowest questions</h3>
      ${tbl(['Q', 'Subtopic', 'Time', 'Estimated', 'Status'],
                        t.slowest.map(p => [`Q${p.index}`, esc(p.subtopic_name), p.time_spent_seconds + 's',
                        p.estimated_time_seconds + 's', p.status]))}</div>

      <div class="card"><h3>Confidence matrix</h3>
      ${tbl(['Category', 'Interpretation', 'Count'], conf.map(c => [esc(c.label), esc(c.meaning), c.count]))}
      <p class="muted">Wrong + Sure questions ko highest revision priority dein.</p></div>

      ${tr.length > 1 ? `<div class="card"><h3>Attempt trend</h3>
      ${tbl(['#', 'Mode', 'Score', 'Accuracy', 'Time', 'Wrong', 'Guessed'],
                            tr.map(a => [a.n, esc(a.mode), `${a.score}/${a.max}`, a.accuracy + '%',
                            ExamTimer.human(a.time), a.wrong, a.guessed_correct]))}</div>` : ''}

      ${rep.length ? `<div class="card"><h3>Repeatedly wrong questions</h3>
      ${tbl(['Question', 'Times wrong'], rep.map(x => [esc(x.text.slice(0, 90)) + '…', x.count]))}</div>` : ''}
    `;
    }

    /* ---------- history ---------- */
    function renderHistory() {
        const h = Storage.getHistory();
        const box = $('history-body');
        if (!h.length) { box.innerHTML = '<p class="muted">Abhi tak koi attempt complete nahi hua.</p>'; return; }
        box.innerHTML = `<div class="card">${tbl(
            ['#', 'Mode', 'Submitted on', 'Reason', 'Score', 'Accuracy', 'Time used', 'Wrong', 'Guessed correct'],
            h.map((a, i) => [a.attempt_number || i + 1, esc(a.mode_label),
            new Date(a.submitted_at).toLocaleString(),
            a.submission_reason === 'time_expired' ? 'Time expired' : 'Manual',
            `${a.score}/${a.max_score}`, a.accuracy + '%', ExamTimer.human(a.time_used_seconds),
            a.wrong, a.guessed_correct]))}</div>`;

        const list = document.createElement('div'); list.className = 'row gap no-print';
        h.slice().reverse().forEach((a, i) => {
            const b = document.createElement('button');
            b.textContent = `Open attempt ${a.attempt_number || h.length - i}`;
            b.onclick = () => { lastResult = a; renderResult(a); show('result'); };
            list.appendChild(b);
        });
        box.appendChild(list);
    }

    /* ---------- bank loading ---------- */
    async function loadBank() {
        try {
            const res = await fetch('data/IT_01_DBMS_diagnostic_30.json', { cache: 'no-store' });
            if (res.ok) return await res.json();
        } catch (e) { /* file:// protocol par fetch block hota hai */ }
        if (window.QUESTION_BANK) return window.QUESTION_BANK;
        throw new Error('Question bank load nahi hua. Local server se chalayein ya data/bank.js banayein.');
    }

    async function init() {
        applyPrefs();
        try { bank = await loadBank(); }
        catch (e) { $('boot').textContent = e.message; return; }
        $('boot').hidden = true;
        Exam.setBank(bank);

        $('btn-start').onclick = () => startAttempt(bank.questions.map(q => q.question_id), 'full', 'Full test');
        $('btn-goto-history').onclick = () => show('history');
        $('btn-goto-retest').onclick = () => show('retest');
        $('btn-theme').onclick = toggleTheme;
        $('btn-font').onclick = cycleFont;
        $('btn-fs').onclick = goFullscreen;
        $('btn-print').onclick = () => window.print();
        $('btn-export').onclick = () => {
            if (!lastResult) { toast('Pehle koi attempt submit karein', 'warn'); return; }
            const doc = ResultExport.build(lastResult, bank, { history: Storage.getHistory() });
            const issues = ResultExport.validate(doc);
            if (issues.length) { console.warn('Schema issues:', issues); toast(`${issues.length} schema issue — console dekhein`, 'warn', 4000); }
            else toast('Schema-valid result export ho gaya');
            ResultExport.download(doc);
        };
        $('btn-clear-history').onclick = () => modal({
            title: 'Clear all saved data?', body: '<p>History, notes aur active attempt delete ho jayenge.</p>',
            actions: [{ label: 'Cancel', cls: 'ghost' }, { label: 'Delete', cls: 'danger', fn: () => { Storage.wipe(); location.reload(); } }]
        });
        [...$('post-nav').children].forEach(b => b.onclick = () => show(b.dataset.go));

        $('btn-resume').onclick = () => {
            const a = Storage.getActive();
            if (a && !a.submitted_at) Exam.resume(a);
        };
        $('btn-discard').onclick = () => { Storage.clearActive(); Storage.releaseLock(); renderHome(); };

        /* refresh recovery + expired-while-away handling */
        const active = Storage.getActive();
        if (active && !active.submitted_at && Date.now() >= new Date(active.ends_at).getTime()) {
            Exam.resume(active);      // timer 0 hoga -> turant time_expired auto-submit
            return;
        }
        renderHome();
    }

    document.addEventListener('DOMContentLoaded', init);
    return { show, toast, modal, onSubmitted, get bank() { return bank; } };
})();