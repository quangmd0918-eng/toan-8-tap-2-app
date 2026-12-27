// Trình tạo & xuất Video bài giảng AI (1280x720 WebM) chạy trực tiếp trên trình duyệt
window.AIVideoExporter = {
  isRecording: false,

  stripLatex(str) {
    return String(str || "")
      .replace(/<br\s*\/?>/gi, " • ")
      .replace(/<[^>]+>/g, "")
      .replace(/\\dfrac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
      .replace(/\\neq/g, "≠").replace(/\\le/g, "≤").replace(/\\ge/g, "≥")
      .replace(/\\pm/g, "±").replace(/\\cdot/g, "·").replace(/\\times/g, "×")
      .replace(/\\pi/g, "π").replace(/\\Delta/g, "Δ").replace(/\\alpha/g, "α")
      .replace(/\\widehat\{([^}]+)\}/g, "∠$1").replace(/\\triangle/g, "△")
      .replace(/\\backsim/g, "∽").replace(/\\Omega/g, "Ω").replace(/\\mathbb\{R\}/g, "ℝ")
      .replace(/\\text\{([^}]+)\}/g, "$1").replace(/\\mathbf\{([^}]+)\}/g, "$1")
      .replace(/\^\\circ/g, "°").replace(/\\;/g, " ").replace(/&nbsp;/g, " ")
      .replace(/\$/g, "").replace(/\\/g, "");
  },

  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = "", curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[i] + " ";
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x, curY);
    return curY + lineHeight;
  },

  async exportLessonVideo(lesson, chapter, appTitle, onProgress) {
    if (this.isRecording) return;
    if (!("MediaRecorder" in window)) {
      alert("Trình duyệt của bạn chưa hỗ trợ MediaRecorder để xuất video. Hãy dùng Chrome hoặc Edge bản mới.");
      return;
    }
    this.isRecording = true;

    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    const simCanvas = document.querySelector("#panel-sim canvas");
    let simSnapshot = null;
    if (simCanvas && simCanvas.width > 0 && simCanvas.height > 0) {
      simSnapshot = document.createElement("canvas");
      simSnapshot.width = simCanvas.width;
      simSnapshot.height = simCanvas.height;
      simSnapshot.getContext("2d").drawImage(simCanvas, 0, 0);
    }

    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 2500000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const totalMs = 11000;
    const startTime = performance.now();
    const color = (chapter && chapter.color) || "#0284c7";
    const cleanNarration = this.stripLatex(lesson.narration);
    const theoryItems = (lesson.theory || []).map(t => ({
      title: this.stripLatex(t.title),
      body: this.stripLatex(t.body)
    }));

    return new Promise((resolve) => {
      recorder.onstop = () => {
        this.isRecording = false;
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${lesson.id}_${appTitle.replace(/\s+/g, "_")}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        resolve(url);
      };

      recorder.start(200);

      const renderFrame = (now) => {
        const elapsed = now - startTime;
        const pct = Math.min(1, elapsed / totalMs);
        if (onProgress) onProgress(Math.round(pct * 100));

        const grad = ctx.createLinearGradient(0, 0, 1280, 720);
        grad.addColorStop(0, "#0f172a");
        grad.addColorStop(1, "#1e293b");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1280, 720);

        ctx.fillStyle = color + "33";
        ctx.beginPath(); ctx.arc(1150, 120, 220 + Math.sin(elapsed * 0.002) * 15, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(120, 620, 180 + Math.cos(elapsed * 0.002) * 15, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1280, 10);
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fillRect(48, 32, 320, 36);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 18px 'Segoe UI', sans-serif";
        ctx.fillText(`🎬 ${appTitle} • BÀI GIẢNG AI`, 64, 56);

        ctx.fillStyle = "rgba(255,255,255,0.15)";
        ctx.fillRect(0, 712, 1280, 8);
        ctx.fillStyle = color;
        ctx.fillRect(0, 712, 1280 * pct, 8);

        if (elapsed < 2800) {
          ctx.globalAlpha = Math.min(1, elapsed / 600);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "bold 26px 'Segoe UI', sans-serif";
          ctx.fillText(chapter ? chapter.name.toUpperCase() : "", 90, 250);
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 50px 'Segoe UI', sans-serif";
          this.wrapText(ctx, this.stripLatex(lesson.title), 90, 330, 1100, 64);
          ctx.fillStyle = "#38bdf8";
          ctx.font = "24px 'Segoe UI', sans-serif";
          ctx.fillText("Video tóm tắt trực quan & kiến thức trọng tâm", 90, 480);
          ctx.globalAlpha = 1;
        } else if (elapsed < 7000) {
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 28px 'Segoe UI', sans-serif";
          ctx.fillText("🔬 Trực quan hóa: " + this.stripLatex(lesson.title), 60, 115);

          if (simSnapshot) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(60, 145, 700, 440);
            ctx.drawImage(simSnapshot, 70, 155, 680, 420);
          }

          ctx.fillStyle = "rgba(255,255,255,0.08)";
          ctx.fillRect(790, 145, 430, 440);
          ctx.fillStyle = "#38bdf8";
          ctx.font = "bold 22px 'Segoe UI', sans-serif";
          ctx.fillText("🎙️ Thuyết minh AI:", 815, 190);
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "20px 'Segoe UI', sans-serif";
          this.wrapText(ctx, cleanNarration.slice(0, 260) + (cleanNarration.length > 260 ? "..." : ""), 815, 235, 380, 30);
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 32px 'Segoe UI', sans-serif";
          ctx.fillText("📖 Ghi nhớ trọng tâm — " + this.stripLatex(lesson.title), 60, 120);

          let curY = 175;
          theoryItems.slice(0, 3).forEach((item) => {
            ctx.fillStyle = "rgba(255,255,255,0.08)";
            ctx.fillRect(60, curY - 28, 1160, 145);
            ctx.fillStyle = "#38bdf8";
            ctx.font = "bold 22px 'Segoe UI', sans-serif";
            ctx.fillText(item.title, 85, curY + 5);
            ctx.fillStyle = "#f1f5f9";
            ctx.font = "19px 'Segoe UI', sans-serif";
            this.wrapText(ctx, item.body, 85, curY + 40, 1110, 28);
            curY += 165;
          });
        }

        if (elapsed < totalMs) requestAnimationFrame(renderFrame);
        else recorder.stop();
      };

      requestAnimationFrame(renderFrame);
    });
  }
};
