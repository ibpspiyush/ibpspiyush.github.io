const Analytics = (() => {
    const statusOf = (acc, attempted) => {
        if (attempted < 3) return 'Insufficient evidence';
        if (acc >= 85) return 'Strong';
        if (acc >= 70) return 'Needs revision';
        return 'Weak';
    };

    function group(result, keyFn, nameFn) {
        const buckets = new Map();
        result.per_question.forEach(p => {
            const k = keyFn(p);
            if (!buckets.has(k)) buckets.set(k, {
                key: k, name: nameFn(p), total: 0, attempted: 0,
                correct: 0, wrong: 0, unattempted: 0, score: 0, time: 0, guessed_correct: 0, marks_lost: 0, ids: []
            });
            const b = buckets.get(k);
            b.total++; b.ids.push(p.question_id); b.score += p.awarded; b.time += p.time_spent_seconds;
            if (p.status === 'correct') { b.correct++; b.attempted++; if (p.flags.guessed_correct) b.guessed_correct++; }
            else if (p.status === 'wrong') { b.wrong++; b.attempted++; b.marks_lost += p.negative + p.marks; }
            else b.unattempted++;
        });
        return [...buckets.values()].map(b => ({
            ...b,
            score: +b.score.toFixed(2),
            accuracy: b.attempted ? +(b.correct / b.attempted * 100).toFixed(1) : 0,
            avg_time: b.attempted ? Math.round(b.time / b.attempted) : 0,
            status: statusOf(b.attempted ? (b.correct / b.attempted * 100) : 0, b.attempted)
        }));
    }

    const bySubtopic = r => group(r, p => p.subtopic_id, p => p.subtopic_name || p.subtopic_id);
    const byDifficulty = r => {
        const order = { easy: 1, moderate: 2, hard: 3 };
        return group(r, p => p.difficulty, p => p.difficulty)
            .sort((a, b) => (order[a.key] || 9) - (order[b.key] || 9));
    };

    function timeStats(r) {
        const at = r.per_question.filter(p => p.status !== 'unattempted');
        const sorted = [...at].sort((a, b) => b.time_spent_seconds - a.time_spent_seconds);
        return {
            total_active: r.active_time_seconds,
            avg_per_attempted: r.avg_time_per_attempt,
            slowest: sorted.slice(0, 5),
            too_fast: r.per_question.filter(p => p.flags.too_fast).length,
            slow: r.per_question.filter(p => p.flags.slow).length,
            very_slow: r.per_question.filter(p => p.flags.very_slow).length,
            revisited: r.per_question.filter(p => p.flags.revisited).length,
            changed: r.per_question.filter(p => p.flags.changed_answer).length
        };
    }

    function confidenceMatrix(r) {
        const rows = [
            ['Correct + Sure', 'Strong knowledge', p => p.status === 'correct' && p.confidence === 'sure'],
            ['Correct + Unsure', 'Needs revision', p => p.status === 'correct' && p.confidence === 'unsure'],
            ['Correct + Guess', 'Guessed correct', p => p.status === 'correct' && p.confidence === 'guess'],
            ['Wrong + Sure', 'Misconception — highest priority', p => p.status === 'wrong' && p.confidence === 'sure'],
            ['Wrong + Unsure', 'Concept or memory gap', p => p.status === 'wrong' && p.confidence === 'unsure'],
            ['Wrong + Guess', 'Low-confidence attempt', p => p.status === 'wrong' && p.confidence === 'guess'],
            ['Confidence not set', '—', p => !p.confidence && p.status !== 'unattempted']
        ];
        return rows.map(([label, meaning, fn]) => ({ label, meaning, count: r.per_question.filter(fn).length }));
    }

    function readiness(result, history) {
        const notes = [];
        const timed = history.filter(h => h.mode === 'full');
        const lastTwo = timed.slice(-2);
        let verdict;
        if (lastTwo.length === 2 && lastTwo.every(a => a.accuracy >= 85)) verdict = 'Prelims ready';
        else if (result.accuracy >= 85) verdict = 'Strong attempt — ek aur timed full attempt se confirm karein';
        else if (result.accuracy >= 70) verdict = 'Revision required';
        else verdict = 'Foundation weak';

        if (result.guessed_correct >= 3) notes.push(`${result.guessed_correct} guessed-correct — score stable nahi hai.`);
        const weak = bySubtopic(result).filter(s => s.status === 'Weak').map(s => s.name);
        if (weak.length) notes.push('Weak subtopics: ' + weak.join(', '));
        const fdNorm = result.per_question.filter(p =>
            ['IT_01_06', 'IT_01_07'].includes(p.subtopic_id) && p.status === 'wrong').length;
        if (fdNorm >= 3) notes.push('Normalization / FD me repeated errors — targeted retest required.');
        if (result.unattempted >= 5) notes.push(`${result.unattempted} questions unattempted — pacing improve karein.`);
        return { verdict, notes };
    }

    function trends(history) {
        return history.map((h, i) => ({
            n: i + 1, score: h.score, max: h.max_score, accuracy: h.accuracy,
            time: h.time_used_seconds, wrong: h.wrong, guessed_correct: h.guessed_correct,
            mode: h.mode_label, submitted_at: h.submitted_at, reason: h.submission_reason
        }));
    }

    function repeatedWrong(history) {
        const tally = new Map();
        history.forEach(h => (h.per_question || []).forEach(p => {
            if (p.status === 'wrong') {
                const e = tally.get(p.question_id) || { id: p.question_id, count: 0, text: p.question_text };
                e.count++; tally.set(p.question_id, e);
            }
        }));
        return [...tally.values()].filter(e => e.count >= 2).sort((a, b) => b.count - a.count);
    }

    return { bySubtopic, byDifficulty, timeStats, confidenceMatrix, readiness, trends, repeatedWrong, statusOf };
})();