const Analytics = (() => {
    const statusOf = (accuracy, attempted) => {
        if (attempted < 3) return 'Insufficient evidence';
        if (accuracy >= 85) return 'Strong';
        if (accuracy >= 70) return 'Needs revision';
        return 'Weak';
    };

    function group(result, keyFn, nameFn) {
        const buckets = new Map();

        result.per_question.forEach(p => {
            const key = keyFn(p);

            if (!buckets.has(key)) {
                buckets.set(key, {
                    key, name: nameFn(p), total: 0, attempted: 0,
                    correct: 0, wrong: 0, unattempted: 0, score: 0,
                    time: 0, guessed_correct: 0, marks_lost: 0, ids: []
                });
            }

            const bucket = buckets.get(key);
            bucket.total++;
            bucket.ids.push(p.question_id);
            bucket.score += p.awarded;
            bucket.time += p.time_spent_seconds;

            if (p.status === 'correct') {
                bucket.correct++;
                bucket.attempted++;
                if (p.flags.guessed_correct) bucket.guessed_correct++;
            } else if (p.status === 'wrong') {
                bucket.wrong++;
                bucket.attempted++;
                bucket.marks_lost += p.negative + p.marks;
            } else {
                bucket.unattempted++;
            }
        });

        return [...buckets.values()].map(b => ({
            ...b,
            score: +b.score.toFixed(2),
            accuracy: b.attempted
                ? +((b.correct / b.attempted) * 100).toFixed(1)
                : 0,
            avg_time: b.attempted ? Math.round(b.time / b.attempted) : 0,
            status: statusOf(
                b.attempted ? (b.correct / b.attempted) * 100 : 0,
                b.attempted
            )
        }));
    }

    const byTopic = result => group(
        result,
        p => p.topic_id,
        p => (typeof Catalog !== 'undefined'
            ? Catalog.topicName(p.topic_id)
            : p.topic_id)
    );

    const bySubtopic = result => group(
        result,
        p => p.subtopic_id,
        p => p.subtopic_name || p.subtopic_id
    );

    const byDifficulty = result => {
        const order = { easy: 1, moderate: 2, hard: 3 };

        return group(result, p => p.difficulty, p => p.difficulty)
            .sort((a, b) => (order[a.key] || 9) - (order[b.key] || 9));
    };

    function timeStats(result) {
        const attempted = result.per_question.filter(
            p => p.status !== 'unattempted'
        );

        const slowest = [...attempted]
            .sort((a, b) => b.time_spent_seconds - a.time_spent_seconds)
            .slice(0, 5);

        return {
            total_active: result.active_time_seconds,
            avg_per_attempted: result.avg_time_per_attempt,
            slowest,
            too_fast: result.per_question.filter(p => p.flags.too_fast).length,
            slow: result.per_question.filter(p => p.flags.slow).length,
            very_slow: result.per_question.filter(p => p.flags.very_slow).length,
            revisited: result.per_question.filter(p => p.flags.revisited).length,
            changed: result.per_question.filter(p => p.flags.changed_answer).length
        };
    }

    function confidenceMatrix(result) {
        const rows = [
            ['Correct + Sure', 'Strong knowledge',
                p => p.status === 'correct' && p.confidence === 'sure'],
            ['Correct + Unsure', 'Needs revision',
                p => p.status === 'correct' && p.confidence === 'unsure'],
            ['Correct + Guess', 'Guessed correct',
                p => p.status === 'correct' && p.confidence === 'guess'],
            ['Wrong + Sure', 'Misconception - highest priority',
                p => p.status === 'wrong' && p.confidence === 'sure'],
            ['Wrong + Unsure', 'Concept or memory gap',
                p => p.status === 'wrong' && p.confidence === 'unsure'],
            ['Wrong + Guess', 'Low-confidence attempt',
                p => p.status === 'wrong' && p.confidence === 'guess'],
            ['Confidence not set', 'Not recorded',
                p => !p.confidence && p.status !== 'unattempted']
        ];

        return rows.map(([label, meaning, fn]) => ({
            label, meaning, count: result.per_question.filter(fn).length
        }));
    }

    function readiness(result, history) {
        const notes = [];
        const lastTwo = history.filter(h => h.mode === 'full').slice(-2);

        let verdict;

        if (lastTwo.length === 2 && lastTwo.every(a => a.accuracy >= 85)) {
            verdict = 'Stage ready for this test';
        } else if (result.accuracy >= 85) {
            verdict = 'Strong attempt - ek aur timed attempt se confirm karein';
        } else if (result.accuracy >= 70) {
            verdict = 'Revision required';
        } else {
            verdict = 'Foundation weak';
        }

        if (result.guessed_correct >= 3) {
            notes.push(
                `${result.guessed_correct} guessed-correct - score stable nahi hai.`
            );
        }

        const weakSubtopics = bySubtopic(result)
            .filter(s => s.status === 'Weak')
            .map(s => s.name);

        if (weakSubtopics.length) {
            notes.push('Weak subtopics: ' + weakSubtopics.join(', '));
        }

        const weakTopics = byTopic(result)
            .filter(t => t.attempted >= 3 && t.accuracy < 70)
            .sort((a, b) => a.accuracy - b.accuracy)
            .slice(0, 3)
            .map(t => `${t.name} (${t.accuracy}%)`);

        if (weakTopics.length) {
            notes.push('Targeted repair topics: ' + weakTopics.join(', '));
        }

        const misconceptions = result.per_question.filter(
            p => p.flags.misconception
        ).length;

        if (misconceptions) {
            notes.push(
                `${misconceptions} "Wrong + Sure" answers - concept rule dobara padhein.`
            );
        }

        if (result.unattempted >= 5) {
            notes.push(
                `${result.unattempted} questions unattempted - pacing improve karein.`
            );
        }

        return { verdict, notes };
    }

    function trends(history) {
        return history.map((h, i) => ({
            n: i + 1, score: h.score, max: h.max_score, accuracy: h.accuracy,
            time: h.time_used_seconds, wrong: h.wrong,
            guessed_correct: h.guessed_correct, mode: h.mode_label,
            submitted_at: h.submitted_at, reason: h.submission_reason
        }));
    }

    function repeatedWrong(history) {
        const tally = new Map();

        history.forEach(h => (h.per_question || []).forEach(p => {
            if (p.status !== 'wrong') return;

            const entry = tally.get(p.question_id) ||
                { id: p.question_id, count: 0, text: p.question_text };

            entry.count++;
            tally.set(p.question_id, entry);
        }));

        return [...tally.values()]
            .filter(entry => entry.count >= 2)
            .sort((a, b) => b.count - a.count);
    }

    return {
        byTopic, bySubtopic, byDifficulty, timeStats,
        confidenceMatrix, readiness, trends, repeatedWrong, statusOf
    };
})();