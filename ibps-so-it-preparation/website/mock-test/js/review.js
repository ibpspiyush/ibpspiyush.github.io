/* Detailed review + filters + error notebook */
const Review = (() => {
    const ERROR_TYPES = [
        ['concept_gap', 'Concept gap'], ['memory_gap', 'Memory gap'],
        ['calculation_error', 'Calculation error'], ['question_misread', 'Question misread'],
        ['option_confusion', 'Option confusion'], ['time_pressure', 'Time pressure'],
        ['blind_guess', 'Blind guess'], ['convention_ambiguity', 'Convention ambiguity'],
        ['outdated_fact', 'Outdated fact']
    ];
    const ERROR_LABEL = Object.fromEntries(ERROR_TYPES);

    /* purane attempts me labels save hue the — unhe code me normalize karein */
    const errCode = v => {
        if (!v) return null;
        if (ERROR_LABEL[v]) return v;                       // already a code
        const s = String(v).toLowerCase().replace(/\s+/g, '_');
        return ERROR_LABEL[s] ? s : null;
    };
    const errLabel = v => ERROR_LABEL[errCode(v)] || null;

    const FILTERS = [
        ['all', 'All', () => true],
        ['wrong', 'Wrong', p => p.status === 'wrong'],
        ['unattempted', 'Unattempted', p => p.status === 'unattempted'],
        ['correct', 'Correct', p => p.status === 'correct'],
        ['guessed', 'Guessed correct', p => p.flags.guessed_correct],
        ['marked', 'Marked for review', p => p.marked_for_review],
        ['slow', 'Slow questions', p => p.flags.slow || p.flags.very_slow],
        ['easywrong', 'Easy answered wrong', p => p.flags.easy_wrong],
        ['misconception', 'Wrong + Sure', p => p.flags.misconception]
    ];

    let result = null, active = 'all';
    const esc = s => String(s == null ? '' : s)
        .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* ---------------- detailed review ---------------- */
    function render(res, filter) {
        result = res; active = filter || 'all';

        const fbox = document.getElementById('review-filters');
        fbox.innerHTML = '';
        FILTERS.forEach(([k, label, fn]) => {
            const n = result.per_question.filter(fn).length;
            const b = document.createElement('button');
            b.textContent = `${label} (${n})`;
            b.className = k === active ? 'on' : '';
            b.onclick = () => render(result, k);
            fbox.appendChild(b);
        });

        const fn = (FILTERS.find(f => f[0] === active) || FILTERS[0])[2];
        const list = result.per_question.filter(fn);
        const box = document.getElementById('review-list');
        box.innerHTML = list.length ? '' : '<p class="muted">Is filter me koi question nahi hai.</p>';
        list.forEach(p => box.appendChild(card(p)));
    }

    function card(p) {
        const el = document.createElement('div');
        el.className = 'rq ' + p.status;

        const flags = Object.entries(p.flags).filter(([, v]) => v)
            .map(([k]) => `<span class="flagchip">${k.replace(/_/g, ' ')}</span>`).join(' ');
        const badge = p.status === 'correct' ? '<span class="badge ok">Correct</span>'
            : p.status === 'wrong' ? '<span class="badge bad">Wrong</span>'
                : '<span class="badge neutral">Unattempted</span>';

        el.innerHTML = `
      <div class="qh">
        <span class="badge">Q${p.index}</span>${badge}
        <span class="badge soft">${esc(p.difficulty)}</span>
        <span class="badge soft">${esc(p.subtopic_name)}</span>
        ${p.marked_for_review ? '<span class="badge mark">Marked</span>' : ''}
        <span class="badge soft">${p.awarded >= 0 ? '+' : ''}${p.awarded} marks</span>
        <span class="badge soft">${p.time_spent_seconds}s / est ${p.estimated_time_seconds}s</span>
        ${p.confidence ? `<span class="badge soft">Confidence: ${esc(p.confidence)}</span>` : ''}
      </div>
      <p><strong>${esc(p.question_text)}</strong></p>
      <div class="opts"></div>
      <div class="note"><strong>Explanation:</strong> ${esc(p.explanation)}</div>
      <div class="note"><strong>Concept rule:</strong> ${esc(p.concept_rule)}</div>
      <div class="note"><strong>Common trap:</strong> ${esc(p.common_trap)}</div>
      <div class="muted" style="margin-top:.4rem;font-size:.85rem">
        Your answer: <strong>${esc(p.selected_option || '—')}</strong> ·
        Correct: <strong>${esc(p.correct_option)}</strong> ·
        Visits: ${p.visit_count} · Answer changes: ${p.answer_change_count}
      </div>
      <div style="margin-top:.4rem">${flags}</div>
      <div class="errbox no-print"></div>`;

        const opts = el.querySelector('.opts');
        p.options.forEach(o => {
            const d = document.createElement('div');
            d.className = 'opt-r' + (o.id === p.correct_option ? ' is-correct'
                : (o.id === p.selected_option ? ' is-chosen-wrong' : ''));
            d.innerHTML = `<strong>${esc(o.id)}.</strong> ${esc(o.text)}
        <span class="exp">${esc(o.explanation)}</span>`;
            opts.appendChild(d);
        });

        if (p.status !== 'correct' || p.flags.guessed_correct)
            el.querySelector('.errbox').appendChild(errorLog(p));
        return el;
    }

    function errorLog(p) {
        const w = document.createElement('div');
        w.style.width = '100%';

        const cur = errCode(p.error_type);
        const sel = document.createElement('select');
        sel.setAttribute('aria-label', 'Error type');
        sel.innerHTML = '<option value="">Error type select karein…</option>' +
            ERROR_TYPES.map(([c, l]) =>
                `<option value="${c}"${cur === c ? ' selected' : ''}>${l}</option>`).join('');

        const ta = document.createElement('textarea');
        ta.setAttribute('aria-label', 'Personal note');
        ta.placeholder = 'Personal note, e.g. "Candidate key = minimal super key; primary key se confuse nahi karna."';
        ta.value = p.personal_note || '';

        const save = () => {
            p.error_type = sel.value || null;      // hamesha snake_case code
            p.personal_note = ta.value;
            Storage.updateHistory(result.attempt_id, e => {
                const t = (e.per_question || []).find(x => x.question_id === p.question_id);
                if (t) { t.error_type = p.error_type; t.personal_note = p.personal_note; }
            });
            App.toast('Note saved');
        };

        sel.onchange = save;
        ta.onblur = save;
        w.append(sel, ta);
        return w;
    }

    /* ---------------- error notebook: saare attempts ---------------- */
    function notebook() {
        const box = document.getElementById('notebook-body');
        const hist = Storage.getHistory();

        const rows = [];
        hist.forEach((h, hi) => (h.per_question || []).forEach(p => {
            if (p.status === 'wrong' || p.error_type || p.personal_note || (p.flags && p.flags.guessed_correct))
                rows.push({ ...p, attempt: h.attempt_number || hi + 1, when: h.submitted_at });
        }));

        if (!rows.length) {
            box.innerHTML = '<p class="muted">Abhi koi error entry nahi hai.</p>';
            return;
        }

        rows.sort((a, b) => b.attempt - a.attempt || a.index - b.index);   // latest attempt upar

        const byType = {};
        rows.forEach(r => {
            const k = errLabel(r.error_type) || 'Unclassified';
            byType[k] = (byType[k] || 0) + 1;
        });

        box.innerHTML = `<div class="card"><h3>Error type distribution</h3>
      <table><thead><tr><th>Error type</th><th class="num">Count</th></tr></thead><tbody>
      ${Object.entries(byType).sort((a, b) => b[1] - a[1])
                .map(([k, v]) => `<tr><td>${esc(k)}</td><td class="num">${v}</td></tr>`).join('')}
      </tbody></table></div>` +
            rows.map(r => `<div class="rq ${r.status}">
        <div class="qh">
          <span class="badge soft">Attempt ${r.attempt}</span>
          <span class="badge soft">${esc(r.subtopic_name)}</span>
          <span class="badge ${r.status === 'wrong' ? 'bad' : 'ok'}">${esc(r.status)}</span>
          ${r.error_type ? `<span class="badge">${esc(errLabel(r.error_type) || r.error_type)}</span>` : ''}
        </div>
        <p><strong>${esc(r.question_text)}</strong></p>
        <div class="muted" style="font-size:.88rem">Your: ${esc(r.selected_option || '—')} · Correct: ${esc(r.correct_option)}</div>
        ${r.personal_note ? `<div class="note">${esc(r.personal_note)}</div>` : ''}
        <div class="note"><strong>Concept rule:</strong> ${esc(r.concept_rule)}</div>
      </div>`).join('');
    }

    return { render, notebook, ERROR_TYPES, ERROR_LABEL, errCode, errLabel };
})();