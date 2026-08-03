// ================= STATE =================

// ================= THEME (macOS style light/dark) =================
(function () {
    const KEY = "portalTheme";
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    const meta = document.getElementById("themeColorMeta");
    const BAR = { light: "#EDF0F5", dark: "#08080B" };

    function apply(theme, save) {
        root.setAttribute("data-theme", theme);
        if (meta) meta.setAttribute("content", BAR[theme]);
        if (toggle) toggle.setAttribute("aria-checked", theme === "dark");
        if (save) localStorage.setItem(KEY, theme);
    }

    apply(root.getAttribute("data-theme") || "light", false);

    toggle.addEventListener("click", () => {
        apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });

    // User ne manually choose nahi kiya to system ke saath sync raho
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
        if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light", false);
    });
})();

// ================= KEYBOARD SHORTCUTS =================
document.addEventListener("keydown", e => {
    const modal = document.getElementById("userModal");
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        modal.classList.add("hidden");
        return;
    }
    if (document.getElementById("examScreen").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
    if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
});

let allQuestions = [];   // flattened pool
let examQuestions = [];  // current exam set
let currentIndex = 0;
let timerInterval = null;
let timeLeft = 0;
let reviewMode = false;
let examStartTime = null;
const MARKS_CORRECT = 2, MARKS_WRONG = -0.5, SEC_PER_Q = 48; // 25q = 20min

// ================= SUVICHAR =================
const SUVICHAR = [
    "सफलता उन्हीं को मिलती है जो लगातार प्रयास करते हैं।",
    "मेहनत इतनी खामोशी से करो कि सफलता शोर मचा दे।",
    "हर दिन का अभ्यास तुम्हें exam hall में confidence देगा।",
    "असफलता सिर्फ यह बताती है कि सफलता की कोशिश पूरे मन से नहीं हुई।",
    "जो आज कठिन लग रहा है, वही कल तुम्हारी ताकत बनेगा।",
    "सपने वो नहीं जो सोते समय आएं, सपने वो हैं जो सोने ना दें।",
    "एक-एक MCQ तुम्हें selection के करीब ले जा रहा है।"
];
document.getElementById("suvicharText").textContent =
    SUVICHAR[new Date().getDate() % SUVICHAR.length];

// ================= USER MODAL =================
const userModal = document.getElementById("userModal");
document.getElementById("userIcon").onclick = () => userModal.classList.remove("hidden");
document.getElementById("closeUserModal").onclick = () => userModal.classList.add("hidden");
userModal.onclick = e => { if (e.target === userModal) userModal.classList.add("hidden"); };

// ================= DATA LOADING =================
function flattenData(data) {
    allQuestions = [];
    for (const model in data) {
        data[model].forEach(q => allQuestions.push({ ...q, model }));
    }
    populateFilters();
    document.getElementById("poolInfo").textContent =
        `📚 Total ${allQuestions.length} MCQs loaded successfully.`;
    document.getElementById("startBtn").disabled = false;
}

function loadSubject(filename) {
    document.getElementById("startBtn").disabled = true;
    document.getElementById("poolInfo").textContent = "Loading questions...";
    fetch(filename)
        .then(r => { if (!r.ok) throw new Error(); return r.json(); })
        .then(flattenData)
        .catch(() => {
            document.getElementById("loadFallback").classList.remove("hidden");
            document.getElementById("poolInfo").textContent = "";
            document.querySelector("#loadFallback .warn").textContent = `${filename} auto-load nahi hua. Manually select karo:`;
        });
}

// Initial load
loadSubject("dbms_mcqs.json");

// Listen for subject change
document.getElementById("subjectSelect").addEventListener("change", e => {
    loadSubject(e.target.value);
});

document.getElementById("fileInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        try { flattenData(JSON.parse(ev.target.result)); }
        catch { alert("Invalid JSON file!"); }
    };
    reader.readAsText(file);
});

// ================= FILTERS =================
function populateFilters() {
    const modelSel = document.getElementById("modelFilter");
    modelSel.innerHTML = '<option value="all">All Models</option>';
    [...new Set(allQuestions.map(q => q.model))].forEach(m => {
        modelSel.innerHTML += `<option value="${m}">${m}</option>`;
    });

    const refs = [...new Set(allQuestions.map(q => q.exam_reference).filter(r => r))];
    const refSel = document.getElementById("refFilter");
    refSel.innerHTML = `<option value="all">All Questions</option>
    <option value="withref">Only With Exam Reference</option>`;
    refs.forEach(r => refSel.innerHTML += `<option value="${r}">${r}</option>`);
}

document.getElementById("countSelect").addEventListener("change", e => {
    const mins = Math.round(e.target.value * SEC_PER_Q / 60);
    document.getElementById("timePreview").textContent = mins + " minutes";
});

// ================= START EXAM =================
document.getElementById("startBtn").onclick = () => {
    const model = document.getElementById("modelFilter").value;
    const ref = document.getElementById("refFilter").value;
    const count = +document.getElementById("countSelect").value;

    let pool = allQuestions.filter(q =>
        (model === "all" || q.model === model) &&
        (ref === "all" || (ref === "withref" ? q.exam_reference : q.exam_reference === ref))
    );

    if (pool.length === 0) return alert("Is filter me koi question nahi mila!");

    // Shuffle (Fisher-Yates)
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    examQuestions = pool.slice(0, Math.min(count, pool.length))
        .map(q => ({ ...q, userAnswer: null }));

    currentIndex = 0;
    timeLeft = examQuestions.length * SEC_PER_Q;
    examStartTime = new Date();

    document.getElementById("setupScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("examScreen").classList.remove("hidden");
    document.getElementById("timerBox").classList.remove("hidden");

    buildPalette();
    renderQuestion();
    startTimer();
};

// ================= TIMER =================
function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("⏱ Time over! Exam auto-submit ho raha hai.");
            submitExam();
        }
    }, 1000);
}
function updateTimerDisplay() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const s = String(timeLeft % 60).padStart(2, "0");
    const box = document.getElementById("timerBox");
    document.getElementById("timerText").textContent = `${m}:${s}`;
    box.classList.toggle("low", timeLeft <= 60);
}

// ================= RENDER QUESTION =================
function renderQuestion() {
    const q = examQuestions[currentIndex];
    document.getElementById("qNumber").textContent =
        `Question ${currentIndex + 1} / ${examQuestions.length}` +
        (q.exam_reference ? `  •  [${q.exam_reference}]` : "");
    document.getElementById("qText").textContent = q.question;

    const box = document.getElementById("optionsBox");
    box.innerHTML = "";
    for (const key in q.options) {
        const div = document.createElement("div");
        div.className = "option";
        div.innerHTML = `<span class="opt-key">${key}.</span> <span>${q.options[key]}</span>`;
        if (q.userAnswer || reviewMode) {
            div.classList.add("locked");
            if (key === q.answer) div.classList.add("correct");
            if (key === q.userAnswer && q.userAnswer !== q.answer) div.classList.add("wrong");
        } else {
            div.onclick = () => selectAnswer(key);
        }
        box.appendChild(div);
    }

    // Review mode me explanation hamesha, warna sirf wrong answer par
    const expBox = document.getElementById("explanationBox");
    const showExp = reviewMode
        ? true
        : (q.userAnswer && q.userAnswer !== q.answer && !q.expHidden);
    if (showExp) {
        document.getElementById("expText").textContent = q.explanation;
        expBox.classList.remove("hidden");
    } else {
        expBox.classList.add("hidden");
    }

    // Mark button + submit button state
    const markBtn = document.getElementById("markBtn");
    markBtn.classList.toggle("hidden", reviewMode);
    markBtn.textContent = q.marked ? "🔖 Unmark" : "🔖 Mark";
    document.getElementById("submitBtn").textContent =
        reviewMode ? "← Back to Result" : "Submit Exam";

    updatePalette();
}

function selectAnswer(key) {
    const q = examQuestions[currentIndex];
    if (q.userAnswer) return; // locked
    q.userAnswer = key;
    q.expHidden = false;
    renderQuestion();
}

document.getElementById("hideExpBtn").onclick = () => {
    examQuestions[currentIndex].expHidden = true;
    document.getElementById("explanationBox").classList.add("hidden");
};

// ================= NAVIGATION & PALETTE =================
document.getElementById("prevBtn").onclick = () => {
    if (currentIndex > 0) { currentIndex--; renderQuestion(); }
};
document.getElementById("nextBtn").onclick = () => {
    if (currentIndex < examQuestions.length - 1) { currentIndex++; renderQuestion(); }
};

function buildPalette() {
    const pal = document.getElementById("palette");
    pal.innerHTML = "";
    examQuestions.forEach((_, i) => {
        const b = document.createElement("button");
        b.className = "pal-btn";
        b.textContent = i + 1;
        b.onclick = () => { currentIndex = i; renderQuestion(); };
        pal.appendChild(b);
    });
}
function updatePalette() {
    document.querySelectorAll(".pal-btn").forEach((b, i) => {
        const q = examQuestions[i];
        b.className = "pal-btn";
        if (q.userAnswer) b.classList.add(q.userAnswer === q.answer ? "correct" : "wrong");
        if (q.marked) b.classList.add("marked");
        if (i === currentIndex) b.classList.add("current");
    });
}

// ================= SUBMIT & RESULT =================
document.getElementById("submitBtn").onclick = () => {
    if (reviewMode) {
        reviewMode = false;
        document.getElementById("examScreen").classList.add("hidden");
        document.getElementById("resultScreen").classList.remove("hidden");
        return;
    }
    if (confirm("Kya aap exam submit karna chahte hain?")) submitExam();
};

function submitExam() {
    if (reviewMode) return; // safety: review mode se accidental resubmit na ho

    clearInterval(timerInterval);
    document.getElementById("timerBox").classList.add("hidden");

    let correct = 0, wrong = 0, skipped = 0;
    const details = examQuestions.map(q => {
        let status;
        if (!q.userAnswer) { skipped++; status = "skipped"; }
        else if (q.userAnswer === q.answer) { correct++; status = "correct"; }
        else { wrong++; status = "wrong"; }
        return {
            question: q.question, model: q.model,
            exam_reference: q.exam_reference,
            correct_answer: q.answer, user_answer: q.userAnswer, status
        };
    });

    const score = correct * MARKS_CORRECT + wrong * MARKS_WRONG;
    const dtString = examStartTime.toISOString().replace("T", "_")
        .replace(/:/g, "-").split(".")[0]; // exam_date&time_string

    const result = {
        "exam_date&time_string": dtString,
        exam_start: examStartTime.toLocaleString(),
        exam_end: new Date().toLocaleString(),
        total_questions: examQuestions.length,
        correct, wrong, skipped,
        marks_per_correct: MARKS_CORRECT,
        negative_marking: MARKS_WRONG,
        score,
        max_score: examQuestions.length * MARKS_CORRECT,
        details
    };

    // JSON file download (date-time naam se)
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `exam_result_${dtString}.json`;
    a.click();

    // History bhi localStorage me save
    const history = JSON.parse(localStorage.getItem("examHistory") || "[]");
    history.push(result);
    localStorage.setItem("examHistory", JSON.stringify(history));

    renderHistory();

    // Model-wise performance
    const perModel = {};
    examQuestions.forEach(q => {
        perModel[q.model] = perModel[q.model] || { total: 0, correct: 0 };
        perModel[q.model].total++;
        if (q.userAnswer === q.answer) perModel[q.model].correct++;
    });
    let mRows = "";
    for (const m in perModel) {
        const p = perModel[m];
        const acc = Math.round((p.correct / p.total) * 100);
        mRows += `<tr><td>${m}</td><td>${p.correct} / ${p.total}</td><td>${acc}%</td></tr>`;
    }
    document.getElementById("modelStats").innerHTML =
        `<h3>📊 Model-wise Performance</h3>
     <table class="history-table">
       <tr><th>Model</th><th>Correct</th><th>Accuracy</th></tr>${mRows}</table>`;

    // Show result
    document.getElementById("examScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");
    document.getElementById("rCorrect").textContent = correct;
    document.getElementById("rWrong").textContent = wrong;
    document.getElementById("rSkipped").textContent = skipped;
    document.getElementById("rScore").textContent = `${score} / ${examQuestions.length * MARKS_CORRECT}`;
    document.getElementById("resultMeta").textContent =
        `Exam: ${dtString} • ${examQuestions.length} questions • +2 correct, −0.5 wrong`;
}

document.getElementById("newExamBtn").onclick = () => location.reload();

// ================= MARK FOR REVIEW =================
document.getElementById("markBtn").onclick = () => {
    const q = examQuestions[currentIndex];
    q.marked = !q.marked;
    renderQuestion();
};

// ================= REVIEW MODE =================
document.getElementById("reviewBtn").onclick = () => {
    reviewMode = true;
    currentIndex = 0;
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("examScreen").classList.remove("hidden");
    renderQuestion();
};

// ================= EXAM HISTORY =================
function renderHistory() {
    const history = JSON.parse(localStorage.getItem("examHistory") || "[]");
    const box = document.getElementById("historyBox");
    if (!history.length) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    let rows = "";
    history.slice(-10).reverse().forEach(h => {
        const acc = h.total_questions
            ? Math.round((h.correct / h.total_questions) * 100) : 0;
        rows += `<tr><td>${h["exam_date&time_string"]}</td>
      <td>${h.total_questions}</td>
      <td>${h.score} / ${h.max_score}</td>
      <td>${acc}%</td></tr>`;
    });
    document.getElementById("historyTable").innerHTML =
        `<tr><th>Date & Time</th><th>Qs</th><th>Score</th><th>Accuracy</th></tr>${rows}`;
}
renderHistory();

document.getElementById("clearHistoryBtn").onclick = () => {
    if (confirm("Puri exam history delete karni hai?")) {
        localStorage.removeItem("examHistory");
        renderHistory();
    }
};