/* Score = (2 x correct) - (0.5 x wrong); unattempted = 0 */
const Scoring = (() => {
    function evaluate(bank, attempt) {
        const map = {};
        bank.questions.forEach(q => { map[q.question_id] = q; });
        const negOn = !!(bank.settings.negative_marking && bank.settings.negative_marking.enabled);
        const negDefault = negOn ? (bank.settings.negative_marking.value || 0) : 0;

        let correct = 0, wrong = 0, unattempted = 0, score = 0, maxScore = 0,
            negativeLost = 0, guessedCorrect = 0, activeTime = 0;

        const per = attempt.question_ids.map((qid, i) => {
            const q = map[qid];
            const r = attempt.responses[qid] || {};
            const marks = (q.marks != null) ? q.marks : bank.settings.default_marks;
            const neg = negOn ? ((q.negative_marks != null) ? q.negative_marks : negDefault) : 0;
            maxScore += marks;

            let status = 'unattempted', awarded = 0;
            if (r.selected_option) {
                if (r.selected_option === q.correct_option) {
                    status = 'correct'; awarded = marks; correct++;
                    if (r.confidence === 'guess') guessedCorrect++;
                } else {
                    status = 'wrong'; awarded = -neg; wrong++; negativeLost += neg;
                }
            } else unattempted++;
            score += awarded;

            const t = Math.round(r.time_spent_seconds || 0);
            activeTime += t;
            const est = q.estimated_time_seconds || 45;

            return {
                index: i + 1, question_id: qid, question_text: q.question_text,
                options: q.options, correct_option: q.correct_option,
                selected_option: r.selected_option || null, status, marks: marks, negative: neg,
                awarded, explanation: q.explanation, concept_rule: q.concept_rule,
                common_trap: q.common_trap, difficulty: q.difficulty,
                subtopic_id: q.subtopic_id, subtopic_name: q.subtopic_name,
                 topic_id: q.topic_id,    
                confidence: r.confidence || null, marked_for_review: !!r.marked_for_review,
                time_spent_seconds: t, visit_count: r.visit_count || 0,
                answer_change_count: r.answer_change_count || 0,
                estimated_time_seconds: est,
                error_type: r.error_type || null, personal_note: r.personal_note || '',
                flags: {
                    too_fast: status !== 'unattempted' && t > 0 && t < 10,
                    slow: t > est && t <= est * 1.5,
                    very_slow: t > est * 1.5,
                    revisited: (r.visit_count || 0) > 1,
                    changed_answer: (r.answer_change_count || 0) > 0,
                    guessed_correct: status === 'correct' && r.confidence === 'guess',
                    misconception: status === 'wrong' && r.confidence === 'sure',
                    easy_wrong: status === 'wrong' && q.difficulty === 'easy'
                }
            };
        });

        const attempted = correct + wrong;
        const total = attempt.question_ids.length;
        const started = new Date(attempt.started_at).getTime();
        const ended = attempt.submitted_at ? new Date(attempt.submitted_at).getTime() : Date.now();
        const timeUsed = Math.min(Math.round((ended - started) / 1000), attempt.duration_seconds);

        return {
            attempt_id: attempt.attempt_id, bank_id: attempt.bank_id,
            mode: attempt.mode, mode_label: attempt.mode_label,
            started_at: attempt.started_at, submitted_at: attempt.submitted_at,
            submission_reason: attempt.submission_reason,
            total, correct, wrong, unattempted, attempted,
            score: +score.toFixed(2), max_score: maxScore,
            accuracy: attempted ? +(correct / attempted * 100).toFixed(1) : 0,
            attempt_rate: +(attempted / total * 100).toFixed(1),
            negative_lost: +negativeLost.toFixed(2),
            guessed_correct: guessedCorrect,
            time_used_seconds: timeUsed,
            time_limit_seconds: attempt.duration_seconds,  
            active_time_seconds: activeTime,
            avg_time_per_attempt: attempted ? Math.round(activeTime / attempted) : 0,
            tab_switches: attempt.tab_switches || 0,
            marked_summary: (() => {
                const m = per.filter(p => p.marked_for_review);
                return {
                    total: m.length, correct: m.filter(p => p.status === 'correct').length,
                    wrong: m.filter(p => p.status === 'wrong').length,
                    unattempted: m.filter(p => p.status === 'unattempted').length
                };
            })(),
            per_question: per
        };
    }
    return { evaluate };
})();