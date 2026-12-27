(() => {
  const state = {
    currentIdx: 0,
    doneIds: JSON.parse(localStorage.getItem("toan8_t2_done") || "[]"),
    timerSec: 180,
    timerRunning: false,
    timerInterval: null,
    penActive: false,
    penColor: "#ef4444",
    strokes: [],
    currentStroke: null
  };

  window.renderMathInPage = (el) => {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  };

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.add("hidden"), 2500);
  }

  function playBeep(freq = 880, dur = 0.15) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.stop(ctx.currentTime + dur);
    } catch {}
  }

  function renderSidebar(filter = "") {
    const nav = document.getElementById("lessonNav");
    const q = filter.trim().toLowerCase();
    let html = "";
    window.CHAPTERS.forEach(ch => {
      const items = window.LESSONS.filter(l => l.chapter === ch.id && (!q || l.title.toLowerCase().includes(q)));
      if (!items.length) return;
      html += `<div class="chapter-group"><div class="chapter-header"><span class="chapter-dot" style="background:${ch.color}"></span>${ch.name}</div>`;
      items.forEach(l => {
        const idx = window.LESSONS.indexOf(l);
        const isDone = state.doneIds.includes(l.id);
        html += `<button class="nav-item ${idx === state.currentIdx ? "active" : ""}" data-idx="${idx}"><span>${l.title}</span>${isDone ? '<span class="done-badge">✔</span>' : ""}</button>`;
      });
      html += `</div>`;
    });
    nav.innerHTML = html;
    nav.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => selectLesson(+btn.dataset.idx); });
    const total = window.LESSONS.length, done = state.doneIds.length;
    document.getElementById("progressText").textContent = `Đã dạy: ${done} / ${total} bài`;
    document.getElementById("progressFill").style.width = `${Math.round((done / total) * 100)}%`;
  }

  function selectLesson(idx) {
    state.currentIdx = Math.max(0, Math.min(window.LESSONS.length - 1, idx));
    stopTTS();
    const lesson = window.LESSONS[state.currentIdx];
    document.body.dataset.chapter = lesson.chapter;
    document.getElementById("chapterPill").textContent = `CHƯƠNG ${lesson.chapter}`;
    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("markDoneBtn").classList.toggle("active", state.doneIds.includes(lesson.id));
    renderSidebar(document.getElementById("lessonSearch").value);
    renderSimulation(lesson);
    renderTheory(lesson);
    renderQuiz(lesson);
  }

  function renderSimulation(lesson) {
    const panel = document.getElementById("panel-sim");
    panel.innerHTML = "";
    const algTypes = ["rational", "rationalOps", "linearEq", "wordEq8", "funcGraph", "linearFunc", "slope", "prob8"];
    if (algTypes.includes(lesson.simType)) window.SimAlgProb.render(lesson.simType, panel);
    else window.SimGeom3D.render(lesson.simType, panel);
    window.renderMathInPage(panel);
  }

  function renderTheory(lesson) {
    const panel = document.getElementById("panel-theory");
    const rich = (window.THEORY_RICH && window.THEORY_RICH[lesson.id]) || null;
    let cardsHtml = lesson.theory.map((item, i) => `
      <div class="reveal-card">
        <div class="card-title"><span>${item.title}</span><button class="btn-secondary toggle-reveal-btn" data-idx="${i}">👁️ Ẩn/Hiện</button></div>
        <div class="reveal-content" id="rev-${i}">${item.body}</div>
      </div>`).join("");

    const svgHtml = rich ? `<div class="svg-diagram-box"><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">🖼️ Hình ảnh minh họa định nghĩa / định lý</div>${rich.svg}</div>` : "";
    const noteHtml = rich ? `<div class="note-box"><b>⚠️ Chú ý quan trọng:</b> ${rich.note}</div>` : "";
    const exampleHtml = rich ? `
      <div class="example-box">
        <div class="card-title" style="margin-bottom:8px;">
          <span>💡 Ví dụ minh họa</span>
          <button class="btn-secondary" id="toggleExampleSolBtn">👁️ Ẩn/Hiện lời giải</button>
        </div>
        <div><b>Đề bài:</b> ${rich.example.q}</div>
        <div class="reveal-content" id="exampleSol" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);">
          <b>Lời giải:</b><br>${rich.example.sol}
        </div>
      </div>` : "";

    panel.innerHTML = `
      <div class="theory-grid">
        <div class="card">
          <div class="card-title"><span>📖 Kiến thức trọng tâm</span><button class="btn-secondary" id="toggleAllRevealBtn">🙈 Ẩn/Hiện tất cả</button></div>
          ${svgHtml}
          ${cardsHtml}
          ${noteHtml}
        </div>
        <div class="card">
          <div class="card-title"><span>🎙️ Kịch bản Giọng nói thuyết minh AI</span><button class="btn-primary" id="theorySpeakBtn">🔊 Đọc thuyết minh</button></div>
          <div class="info-box" style="font-size:15px; line-height:1.7;">${lesson.narration}</div>
          ${exampleHtml}
        </div>
      </div>`;
    panel.querySelectorAll(".toggle-reveal-btn").forEach(btn => { btn.onclick = () => panel.querySelector(`#rev-${btn.dataset.idx}`).classList.toggle("blurred"); });
    const exBtn = panel.querySelector("#toggleExampleSolBtn");
    if (exBtn) exBtn.onclick = () => panel.querySelector("#exampleSol").classList.toggle("blurred");
    let allHidden = false;
    panel.querySelector("#toggleAllRevealBtn").onclick = () => {
      allHidden = !allHidden;
      panel.querySelectorAll(".reveal-content").forEach(el => el.classList.toggle("blurred", allHidden));
    };
    panel.querySelector("#theorySpeakBtn").onclick = () => speakText(lesson.narration);
    window.renderMathInPage(panel);
  }

  function renderQuiz(lesson) {
    const panel = document.getElementById("panel-quiz");
    let html = `<div class="quiz-container">`;
    lesson.quizzes.forEach((q, qi) => {
      html += `<div class="quiz-card" id="qcard-${qi}">
        <div class="quiz-q">Câu ${qi + 1}: ${q.q}</div>
        <div class="quiz-options">${q.opts.map((o, oi) => `<button class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}</div>
        <div class="quiz-exp hidden" id="qexp-${qi}">💡 <b>Giải thích:</b> ${q.exp}</div>
      </div>`;
    });
    panel.innerHTML = html + `</div>`;
    panel.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.onclick = () => {
        const qi = +btn.dataset.qi, oi = +btn.dataset.oi, q = lesson.quizzes[qi];
        const card = panel.querySelector(`#qcard-${qi}`);
        card.querySelectorAll(".quiz-opt").forEach((b, idx) => { b.disabled = true; if (idx === q.ans) b.classList.add("correct"); });
        if (oi === q.ans) { playBeep(980, 0.14); showToast("🎉 Chính xác!"); }
        else { btn.classList.add("wrong"); playBeep(260, 0.2); }
        panel.querySelector(`#qexp-${qi}`).classList.remove("hidden");
      };
    });
    window.renderMathInPage(panel);
  }

  let cachedVoices = [];
  function getViVoices() {
    const voices = cachedVoices.length ? cachedVoices : (("speechSynthesis" in window ? window.speechSynthesis.getVoices() : []) || []);
    return voices.filter(v =>
      (v.lang && v.lang.toLowerCase().replace("_", "-").startsWith("vi")) ||
      (v.name && /vietnam|tiếng việt|hoaimy|namminh|linh/i.test(v.name))
    );
  }
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
    const sel = document.getElementById("ttsVoiceSelect");
    if (!sel) return;
    const viVoices = getViVoices();
    if (!viVoices.length) {
      sel.innerHTML = `<option value="">Mặc định (vi-VN)</option>`;
      return;
    }
    const sorted = [...viVoices].sort((a, b) => {
      const aMale = /namminh|nam\b|male/i.test(a.name) ? -1 : 0;
      const bMale = /namminh|nam\b|male/i.test(b.name) ? -1 : 0;
      return aMale - bMale;
    });
    sel.innerHTML = sorted.map(v => `<option value="${v.name}">${v.name.replace(/Microsoft |Online \(Natural\) - /g, "")}</option>`).join("");
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVietnameseVoice() {
    const viVoices = getViVoices();
    if (!viVoices.length) return null;
    const sel = document.getElementById("ttsVoiceSelect");
    if (sel && sel.value) {
      const chosen = viVoices.find(v => v.name === sel.value);
      if (chosen) return chosen;
    }
    return viVoices.find(v => /namminh|nam\b|male/i.test(v.name)) ||
           viVoices.find(v => /natural|online|google|hoaimy/i.test(v.name)) ||
           viVoices[0];
  }

  let ttsQueue = [];
  function speakNextChunk(rate, viVoice, playBtn) {
    if (!ttsQueue.length) { playBtn.classList.remove("speaking"); return; }
    const utter = new SpeechSynthesisUtterance(ttsQueue.shift());
    if (viVoice) utter.voice = viVoice;
    utter.lang = "vi-VN";
    utter.rate = rate;
    utter.onend = () => speakNextChunk(rate, viVoice, playBtn);
    utter.onerror = () => { ttsQueue = []; playBtn.classList.remove("speaking"); };
    window.speechSynthesis.speak(utter);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) { showToast("Trình duyệt không hỗ trợ đọc giọng nói TTS."); return; }
    window.speechSynthesis.cancel();
    const viVoice = pickVietnameseVoice();
    if (!viVoice) {
      showToast("⚠️ Máy chưa cài giọng tiếng Việt. Khuyên dùng trình duyệt Microsoft Edge để có sẵn giọng Hoài My / Nam Minh tiếng Việt!");
    }
    const rate = parseFloat(document.getElementById("ttsRate").value) || 1;
    const playBtn = document.getElementById("ttsPlayBtn");
    ttsQueue = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    playBtn.classList.add("speaking");
    speakNextChunk(rate, viVoice, playBtn);
  }
  function stopTTS() { ttsQueue = []; if ("speechSynthesis" in window) window.speechSynthesis.cancel(); document.getElementById("ttsPlayBtn").classList.remove("speaking"); }

  function updateTimerDisplay() {
    document.getElementById("timerDisplay").textContent = `${String(Math.floor(state.timerSec / 60)).padStart(2, "0")}:${String(state.timerSec % 60).padStart(2, "0")}`;
  }

  const annCanvas = document.getElementById("annotationCanvas"), annCtx = annCanvas.getContext("2d");
  function resizeAnn() { annCanvas.width = window.innerWidth; annCanvas.height = window.innerHeight; redrawStrokes(); }
  function redrawStrokes() {
    annCtx.clearRect(0, 0, annCanvas.width, annCanvas.height);
    annCtx.lineCap = "round"; annCtx.lineJoin = "round"; annCtx.lineWidth = 3.5;
    state.strokes.forEach(st => {
      if (st.pts.length < 2) return;
      annCtx.strokeStyle = st.color; annCtx.beginPath();
      st.pts.forEach((p, i) => i === 0 ? annCtx.moveTo(p.x, p.y) : annCtx.lineTo(p.x, p.y));
      annCtx.stroke();
    });
  }

  document.getElementById("toggleSidebarBtn").onclick = () => document.getElementById("sidebar").classList.toggle("collapsed");
  document.getElementById("lessonSearch").oninput = e => renderSidebar(e.target.value);
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
      document.getElementById("workspace").scrollTop = 0;
    };
  });
  document.getElementById("prevLessonBtn").onclick = () => selectLesson(state.currentIdx - 1);
  document.getElementById("nextLessonBtn").onclick = () => selectLesson(state.currentIdx + 1);
  document.getElementById("markDoneBtn").onclick = () => {
    const id = window.LESSONS[state.currentIdx].id;
    state.doneIds = state.doneIds.includes(id) ? state.doneIds.filter(x => x !== id) : [...state.doneIds, id];
    localStorage.setItem("toan8_t2_done", JSON.stringify(state.doneIds));
    document.getElementById("markDoneBtn").classList.toggle("active", state.doneIds.includes(id));
    renderSidebar(document.getElementById("lessonSearch").value);
  };
  document.getElementById("ttsPlayBtn").onclick = () => speakText(window.LESSONS[state.currentIdx].narration);
  document.getElementById("ttsStopBtn").onclick = stopTTS;

  document.getElementById("exportVideoBtn").onclick = async () => {
    const btn = document.getElementById("exportVideoBtn");
    if (window.AIVideoExporter.isRecording) return;
    const lesson = window.LESSONS[state.currentIdx];
    const ch = window.CHAPTERS.find(c => c.id === lesson.chapter);
    btn.disabled = true;
    showToast("🎬 Đang kết xuất Video bài giảng AI (11 giây)...");
    await window.AIVideoExporter.exportLessonVideo(lesson, ch, "Toán 8 Tập 2", (pct) => {
      btn.textContent = `⏳ ${pct}%`;
    });
    btn.textContent = "🎬 Video AI";
    btn.disabled = false;
    showToast("✅ Đã tải xong Video bài giảng AI (.webm)!");
  };
  document.getElementById("timerPreset").onchange = e => { state.timerSec = +e.target.value; state.timerRunning = false; clearInterval(state.timerInterval); document.getElementById("timerToggleBtn").textContent = "▶"; updateTimerDisplay(); };
  document.getElementById("timerResetBtn").onclick = () => { state.timerSec = +document.getElementById("timerPreset").value; state.timerRunning = false; clearInterval(state.timerInterval); document.getElementById("timerToggleBtn").textContent = "▶"; updateTimerDisplay(); };
  document.getElementById("timerToggleBtn").onclick = e => {
    state.timerRunning = !state.timerRunning; e.target.textContent = state.timerRunning ? "⏸" : "▶";
    if (state.timerRunning) {
      state.timerInterval = setInterval(() => {
        if (state.timerSec > 0) { state.timerSec--; updateTimerDisplay(); }
        else { clearInterval(state.timerInterval); state.timerRunning = false; e.target.textContent = "▶"; playBeep(660, 0.4); showToast("⏰ Hết giờ hoạt động nhóm!"); }
      }, 1000);
    } else clearInterval(state.timerInterval);
  };

  document.getElementById("penToggleBtn").onclick = e => {
    state.penActive = !state.penActive; e.target.classList.toggle("active", state.penActive);
    annCanvas.classList.toggle("drawing", state.penActive);
    document.getElementById("penControls").classList.toggle("hidden", !state.penActive);
  };
  document.querySelectorAll(".color-dot").forEach(dot => {
    dot.onclick = () => { document.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active")); dot.classList.add("active"); state.penColor = dot.dataset.color; };
  });
  document.getElementById("penUndoBtn").onclick = () => { state.strokes.pop(); redrawStrokes(); };
  document.getElementById("penClearBtn").onclick = () => { state.strokes = []; redrawStrokes(); };
  annCanvas.onmousedown = e => { if (!state.penActive) return; state.currentStroke = { color: state.penColor, pts: [{ x: e.clientX, y: e.clientY }] }; state.strokes.push(state.currentStroke); };
  annCanvas.onmousemove = e => { if (!state.currentStroke) return; state.currentStroke.pts.push({ x: e.clientX, y: e.clientY }); redrawStrokes(); };
  window.addEventListener("mouseup", () => { state.currentStroke = null; });

  document.getElementById("themeToggleBtn").onclick = () => { document.body.classList.toggle("theme-dark"); document.body.classList.toggle("theme-light"); };
  document.getElementById("fullscreenBtn").onclick = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); };

  window.addEventListener("resize", resizeAnn);
  window.addEventListener("load", () => window.renderMathInPage(document.getElementById("workspace")));
  resizeAnn(); updateTimerDisplay(); selectLesson(0);
})();
