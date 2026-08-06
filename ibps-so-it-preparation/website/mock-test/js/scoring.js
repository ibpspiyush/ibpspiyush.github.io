/* Evaluates an attempt against a runtime test */
const Scoring = (() => {
    function evaluate(test, attempt) {
        const map = new Map(test.questions.map(q => [q.question_id, q]));
        const negativeOn = !!test.settings.negative_marking?.enabled;

        const negativeDefault = negativeOn
            ? (test.settings.negative_marking.value || 0)
            : 0;

        let correct = 0, wrong = 0, unattempted = 0;
        let score = 0, maxScore = 0, negativeLost = 0;
        let guessedCorrect = 0, activeTime = 0;

        const perQuestion = attempt.question_ids.map((qid, index) => {
            const question = map.get(qid);
            const response = attempt.responses[qid] || {};

            const marks = question.marks != null
                ? question.marks
                : test.settings.default_marks;

            const negative = negativeOn
                ? (question.negative_marks != null
                    ? question.negative_marks
                    : negativeDefault)
                : 0;

            maxScore += marks;

            let status = 'unattempted';
            let awarded = 0;

            if (response.selected_option) {
                if (response.selected_option === question.correct_option) {
                    status = 'correct';
                    awarded = marks;
                    correct++;

                    if (response.confidence === 'guess') {
                        guessedCorrect++;
                    }
                } else {
                    status = 'wrong';
                    awarded = -negative;
                    wrong++;
                    negativeLost += negative;
                }
            } else {
                unattempted++;
            }

            score += awarded;

            const spent = Math.round(response.time_spent_seconds || 0);
            activeTime += spent;

            const estimated = question.estimated_time_seconds || 45;

            return {
                index: index + 1,
                question_id: qid,
                bank_id: question.bank_id,
                question_text: question.question_text,
                options: question.options,
                correct_option: question.correct_option,
                selected_option: response.selected_option || null,
                status,
                marks,
                negative,
                awarded,
                explanation: question.explanation,
                concept_rule: question.concept_rule,
                common_trap: question.common_trap,
                difficulty: question.difficulty,
                topic_id: question.topic_id,
                subtopic_id: question.subtopic_id,
                subtopic_name: question.subtopic_name,
                confidence: response.confidence || null,
                marked_for_review: !!response.marked_for_review,
                time_spent_seconds: spent,
                visit_count: response.visit_count || 0,
                answer_change_count: response.answer_change_count || 0,
                estimated_time_seconds: estimated,
                error_type: response.error_type || null,
                personal_note: response.personal_note || '',
                flags: {
                    too_fast: status !== 'unattempted' && spent > 0 && spent < 10,
                    slow: spent > estimated && spent <= estimated * 1.5,
                    very_slow: spent > estimated * 1.5,
                    revisited: (response.visit_count || 0) > 1,
                    changed_answer: (response.answer_change_count || 0) > 0,
                    guessed_correct:
                        status === 'correct' && response.confidence === 'guess',
                    misconception:
                        status === 'wrong' && response.confidence === 'sure',
                    easy_wrong:
                        status === 'wrong' && question.difficulty === 'easy'
                }
            };
        });

        const attempted = correct + wrong;
        const total = attempt.question_ids.length;
        const started = new Date(attempt.started_at).getTime();

        const ended = attempt.submitted_at
            ? new Date(attempt.submitted_at).getTime()
            : Date.now();

        const timeUsed = Math.min(
            Math.round((ended - started) / 1000),
            attempt.duration_seconds
        );

        const marked = perQuestion.filter(p => p.marked_for_review);

        return {
            attempt_id: attempt.attempt_id,
            test_id: attempt.test_id,
            test_title: test.title,
            plan_id: test.plan_id || null,
            day_number: test.day_number || null,
            bank_ids: test.source_bank_ids,
            bank_id: test.source_bank_ids[0],
            mode: attempt.mode,
            mode_label: attempt.mode_label,
            started_at: attempt.started_at,
            submitted_at: attempt.submitted_at,
            submission_reason: attempt.submission_reason,
            total, correct, wrong, unattempted, attempted,
            score: +score.toFixed(2),
            max_score: maxScore,
            accuracy: attempted
                ? +((correct / attempted) * 100).toFixed(1)
                : 0,
            attempt_rate: +((attempted / total) * 100).toFixed(1),
            negative_lost: +negativeLost.toFixed(2),
            guessed_correct: guessedCorrect,
            time_used_seconds: timeUsed,
            time_limit_seconds: attempt.duration_seconds,
            active_time_seconds: activeTime,
            avg_time_per_attempt: attempted
                ? Math.round(activeTime / attempted)
                : 0,
            tab_switches: attempt.tab_switches || 0,
            marked_summary: {
                total: marked.length,
                correct: marked.filter(p => p.status === 'correct').length,
                wrong: marked.filter(p => p.status === 'wrong').length,
                unattempted: marked.filter(p => p.status === 'unattempted').length
            },
            per_question: perQuestion
        };
    }

    return { evaluate };
})();