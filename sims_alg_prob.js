// Mô phỏng Chương VI (Phân thức), Chương VII (PT & Hàm số bậc nhất) & Chương VIII (Xác suất)
window.SimAlgProb = {
  drawAxes(ctx, w, h, scale = 38) {
    const cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(148,163,184,0.22)"; ctx.lineWidth = 1;
    for (let x = cx % scale; x < w; x += scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = cy % scale; y < h; y += scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.font = "11px sans-serif";
    ctx.fillText("O", cx + 5, cy + 14); ctx.fillText("x", w - 14, cy - 8); ctx.fillText("y", cx + 8, 14);
    for (let i = -8; i <= 8; i++) {
      if (i === 0) continue;
      const px = cx + i * scale, py = cy - i * scale;
      if (px > 18 && px < w - 18) ctx.fillText(i, px - 4, cy + 15);
      if (py > 18 && py < h - 18) ctx.fillText(i, cx + 6, py + 4);
    }
    return { cx, cy, scale };
  },

  render(type, container) {
    if (type === "rational") return this.rational(container);
    if (type === "rationalOps") return this.rationalOps(container);
    if (type === "linearEq") return this.linearEq(container);
    if (type === "wordEq8") return this.wordEq8(container);
    if (type === "funcGraph" || type === "linearFunc") return this.linearFunc(container);
    if (type === "slope") return this.slope(container);
    if (type === "prob8") return this.prob8(container);
  },

  rational(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>🧮 Khám phá Điều kiện xác định & Rút gọn phân thức</span></div>
          <div class="canvas-wrap"><canvas id="ratCanvas" width="620" height="360"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Thử giá trị của $x$</div>
          <div class="control-row"><div class="control-label"><span>Giá trị $x$:</span><span class="control-val" id="ratXV">4</span></div><input type="range" id="ratX" min="-3" max="6" step="1" value="4"></div>
          <div class="control-row"><div class="control-label"><span>Hằng số $a$ (trong $\\frac{x^2-a^2}{x-a}$):</span><span class="control-val" id="ratAV">2</span></div><input type="range" id="ratA" min="1" max="4" step="1" value="2"></div>
          <div class="info-box" id="ratInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#ratCanvas"), ctx = canvas.getContext("2d");
    const sX = container.querySelector("#ratX"), sA = container.querySelector("#ratA");
    const draw = () => {
      const x = +sX.value, a = +sA.value;
      container.querySelector("#ratXV").textContent = x;
      container.querySelector("#ratAV").textContent = a;
      const num = x * x - a * a, den = x - a;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#0284c7"; ctx.font = "bold 22px sans-serif";
      ctx.fillText(`Phân thức:  (x² - ${a * a}) / (x - ${a})`, 145, 75);
      ctx.strokeStyle = den === 0 ? "#ef4444" : "#10b981"; ctx.lineWidth = 3;
      ctx.strokeRect(110, 120, 400, 150);

      ctx.fillStyle = "#0f172a"; ctx.font = "bold 18px sans-serif";
      ctx.fillText(`Tử thức A = ${x}² - ${a * a} = ${num}`, 160, 165);
      ctx.fillText(`Mẫu thức B = ${x} - ${a} = ${den}`, 160, 205);

      if (den === 0) {
        ctx.fillStyle = "#ef4444";
        ctx.fillText(`⚠️ KHÔNG XÁC ĐỊNH (Mẫu = 0)!`, 160, 245);
        container.querySelector("#ratInfo").innerHTML = `Tại $x = ${a}$, mẫu thức bằng $0$ nên phân thức <b>không xác định</b>! ĐKXĐ: $x \\neq ${a}$.`;
      } else {
        ctx.fillStyle = "#10b981";
        ctx.fillText(`✅ Giá trị = ${num}/${den} = ${num / den} (= x + ${a})`, 160, 245);
        container.querySelector("#ratInfo").innerHTML = `Với $x \\neq ${a}$, ta rút gọn:<br>$\\dfrac{x^2-${a * a}}{x-${a}} = \\dfrac{(x-${a})(x+${a})}{x-${a}} = x + ${a}$.`;
      }
      window.renderMathInPage && window.renderMathInPage(container);
    };
    sX.oninput = draw; sA.oninput = draw; draw();
  },

  rationalOps(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>⚙️ Trực quan hóa Quy đồng & Phép toán phân thức</span></div>
          <div class="btn-row" style="margin-bottom:12px;">
            <button class="btn-secondary active" id="roAddBtn">➕ Cộng khác mẫu</button>
            <button class="btn-secondary" id="roMulBtn">✖️ Nhân & Chia</button>
          </div>
          <div class="canvas-wrap"><canvas id="roCanvas" width="620" height="340"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Chọn hệ số</div>
          <div class="control-row"><div class="control-label"><span>Số $m$:</span><span class="control-val" id="roMV">2</span></div><input type="range" id="roM" min="1" max="5" value="2"></div>
          <div class="control-row"><div class="control-label"><span>Số $n$:</span><span class="control-val" id="roNV">3</span></div><input type="range" id="roN" min="1" max="5" value="3"></div>
          <div class="info-box" id="roInfo"></div>
        </div>
      </div>`;
    let mode = "add";
    const canvas = container.querySelector("#roCanvas"), ctx = canvas.getContext("2d");
    const sM = container.querySelector("#roM"), sN = container.querySelector("#roN");
    const draw = () => {
      const m = +sM.value, n = +sN.value;
      container.querySelector("#roMV").textContent = m;
      container.querySelector("#roNV").textContent = n;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 18px sans-serif";
      if (mode === "add") {
        ctx.fillText(`Bài toán:  ${m}/x  +  ${n}/(x + 1)`, 70, 70);
        ctx.fillStyle = "#0284c7";
        ctx.fillText(`Bước 1 (Quy đồng MTC = x(x+1)):`, 70, 130);
        ctx.fillText(`= ${m}(x + 1) / [x(x+1)]  +  ${n}x / [x(x+1)]`, 70, 170);
        ctx.fillStyle = "#10b981";
        ctx.fillText(`Bước 2 (Cộng tử, giữ nguyên mẫu):`, 70, 230);
        ctx.fillText(`= (${m + n}x + ${m}) / [x(x + 1)]`, 70, 270);
        container.querySelector("#roInfo").innerHTML = `$\\dfrac{${m}}{x} + \\dfrac{${n}}{x+1} = \\dfrac{${m + n}x + ${m}}{x(x+1)}$`;
      } else {
        ctx.fillText(`Bài toán:  (${m}x / (x+1))  :  (${n} / (x+1))`, 70, 70);
        ctx.fillStyle = "#0284c7";
        ctx.fillText(`Bước 1 (Nhân nghịch đảo):`, 70, 130);
        ctx.fillText(`= (${m}x / (x+1))  ·  ((x+1) / ${n})`, 70, 170);
        ctx.fillStyle = "#10b981";
        ctx.fillText(`Bước 2 (Rút gọn nhân tử chung x + 1):`, 70, 230);
        ctx.fillText(`= ${m}x / ${n}`, 70, 270);
        container.querySelector("#roInfo").innerHTML = `$\\dfrac{${m}x}{x+1} : \\dfrac{${n}}{x+1} = \\dfrac{${m}x}{${n}}$`;
      }
      window.renderMathInPage && window.renderMathInPage(container);
    };
    container.querySelector("#roAddBtn").onclick = e => { mode = "add"; e.target.classList.add("active"); container.querySelector("#roMulBtn").classList.remove("active"); draw(); };
    container.querySelector("#roMulBtn").onclick = e => { mode = "mul"; e.target.classList.add("active"); container.querySelector("#roAddBtn").classList.remove("active"); draw(); };
    sM.oninput = draw; sN.oninput = draw; draw();
  },

  linearEq(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>⚖️ Cân thăng bằng Phương trình $ax + b = c$</span></div>
          <div class="canvas-wrap"><canvas id="leCanvas" width="620" height="360"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Điều chỉnh $a, b, c$ và thử $x$</div>
          <div class="control-row"><div class="control-label"><span>Hệ số $a$:</span><span class="control-val" id="leAV">2</span></div><input type="range" id="leA" min="1" max="5" value="2"></div>
          <div class="control-row"><div class="control-label"><span>Hằng số $b$:</span><span class="control-val" id="leBV">4</span></div><input type="range" id="leB" min="-6" max="10" value="4"></div>
          <div class="control-row"><div class="control-label"><span>Vế phải $c$:</span><span class="control-val" id="leCV">10</span></div><input type="range" id="leC" min="-4" max="16" value="10"></div>
          <div class="control-row"><div class="control-label"><span>Thử giá trị $x$:</span><span class="control-val" id="leXV">3</span></div><input type="range" id="leX" min="-5" max="8" step="0.5" value="3"></div>
          <div class="info-box" id="leInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#leCanvas"), ctx = canvas.getContext("2d");
    const ids = ["A", "B", "C", "X"];
    const draw = () => {
      const a = +container.querySelector("#leA").value, b = +container.querySelector("#leB").value;
      const c = +container.querySelector("#leC").value, x = +container.querySelector("#leX").value;
      ids.forEach(id => container.querySelector("#le" + id + "V").textContent = eval(id.toLowerCase()));
      const left = a * x + b, right = c, diff = left - right;
      const tilt = Math.max(-0.22, Math.min(0.22, -diff * 0.025));

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = 310, cy = 200;
      // Fulcrum
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 25, cy + 80); ctx.lineTo(cx + 25, cy + 80); ctx.closePath(); ctx.fill();
      // Beam
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
      ctx.strokeStyle = Math.abs(diff) < 0.01 ? "#10b981" : "#7c3aed"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(180, 0); ctx.stroke();
      ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2;
      ctx.fillRect(-220, -45, 95, 40); ctx.strokeRect(-220, -45, 95, 40);
      ctx.fillRect(125, -45, 95, 40); ctx.strokeRect(125, -45, 95, 40);
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`VT = ${left}`, -205, -20); ctx.fillText(`VP = ${right}`, 140, -20);
      ctx.restore();

      const sol = ((c - b) / a).toFixed(2).replace(/\.00$/, "");
      container.querySelector("#leInfo").innerHTML = Math.abs(diff) < 0.01
        ? `🎉 <b>Cân thăng bằng!</b> $x = ${x}$ là nghiệm của phương trình $${a}x ${b >= 0 ? "+" + b : b} = ${c}$.`
        : `Cân đang nghiêng! Nghiệm đúng của phương trình là $x = \\dfrac{${c} - (${b})}{${a}} = ${sol}$.`;
      window.renderMathInPage && window.renderMathInPage(container);
    };
    ids.forEach(id => container.querySelector("#le" + id).oninput = draw);
    draw();
  },

  wordEq8(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>📐 Mô hình Bài toán Chu vi Hình chữ nhật</span></div>
          <div class="canvas-wrap"><canvas id="weCanvas" width="620" height="360"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Thông số bài toán</div>
          <div class="control-row"><div class="control-label"><span>Nửa chu vi ($P/2$):</span><span class="control-val" id="wePV">18 cm</span></div><input type="range" id="weP" min="10" max="30" value="18"></div>
          <div class="control-row"><div class="control-label"><span>Dài hơn rộng ($d$):</span><span class="control-val" id="weDV">4 cm</span></div><input type="range" id="weD" min="2" max="10" step="2" value="4"></div>
          <div class="info-box" id="weInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#weCanvas"), ctx = canvas.getContext("2d");
    const sP = container.querySelector("#weP"), sD = container.querySelector("#weD");
    const draw = () => {
      const p = +sP.value, d = +sD.value;
      const w = (p - d) / 2, l = w + d;
      container.querySelector("#wePV").textContent = p + " cm";
      container.querySelector("#weDV").textContent = d + " cm";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sc = 16, rw = l * sc, rh = w * sc, x0 = (620 - rw) / 2, y0 = (360 - rh) / 2;
      ctx.fillStyle = "rgba(124,58,237,0.16)"; ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 3;
      ctx.fillRect(x0, y0, rw, rh); ctx.strokeRect(x0, y0, rw, rh);
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 15px sans-serif";
      ctx.fillText(`Chiều dài: x + ${d} = ${l} cm`, x0, y0 - 12);
      ctx.fillText(`Rộng: x = ${w} cm`, x0, y0 + rh + 24);
      container.querySelector("#weInfo").innerHTML = `Phương trình: $x + (x + ${d}) = ${p} \\Leftrightarrow 2x = ${p - d} \\Leftrightarrow x = ${w}\\text{ cm}$.`;
      window.renderMathInPage && window.renderMathInPage(container);
    };
    sP.oninput = draw; sD.oninput = draw; draw();
  },

  linearFunc(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>📈 Đồ thị Đường thẳng $y = ax + b$</span><span class="chapter-pill" id="lfEq">y = 2x - 2</span></div>
          <div class="canvas-wrap"><canvas id="lfCanvas" width="620" height="420"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Điều chỉnh hệ số $a, b$</div>
          <div class="control-row"><div class="control-label"><span>Hệ số $a$:</span><span class="control-val" id="lfAV">2</span></div><input type="range" id="lfA" min="-4" max="4" step="0.5" value="2"></div>
          <div class="control-row"><div class="control-label"><span>Tung độ gốc $b$:</span><span class="control-val" id="lfBV">-2</span></div><input type="range" id="lfB" min="-5" max="5" step="0.5" value="-2"></div>
          <div class="info-box" id="lfInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#lfCanvas"), ctx = canvas.getContext("2d");
    const sA = container.querySelector("#lfA"), sB = container.querySelector("#lfB");
    const draw = () => {
      let a = +sA.value; if (Math.abs(a) < 0.1) a = 0.5;
      const b = +sB.value;
      container.querySelector("#lfAV").textContent = a;
      container.querySelector("#lfBV").textContent = b;
      container.querySelector("#lfEq").textContent = `y = ${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)}`;
      const { cx, cy, scale } = this.drawAxes(ctx, canvas.width, canvas.height, 36);
      ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(0, cy - (a * (-cx / scale) + b) * scale);
      ctx.lineTo(canvas.width, cy - (a * ((canvas.width - cx) / scale) + b) * scale);
      ctx.stroke();

      const x0 = -b / a;
      ctx.fillStyle = "#e11d48";
      ctx.beginPath(); ctx.arc(cx, cy - b * scale, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + x0 * scale, cy, 5.5, 0, Math.PI * 2); ctx.fill();
      container.querySelector("#lfInfo").innerHTML = `• Cắt trục tung $Oy$ tại $A(0; ${b})$.<br>• Cắt trục hoành $Ox$ tại $B(${x0.toFixed(2).replace(/\.00$/, "")}; 0)$.`;
      window.renderMathInPage && window.renderMathInPage(container);
    };
    sA.oninput = draw; sB.oninput = draw; draw();
  },

  slope(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>📐 Vị trí tương đối của 2 đường thẳng</span></div>
          <div class="canvas-wrap"><canvas id="slCanvas" width="620" height="420"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ $(d_1): y = a_1x + b_1$ &amp; $(d_2): y = a_2x + b_2$</div>
          <div class="control-row"><div class="control-label"><span>$a_1$:</span><span class="control-val" id="sA1V">2</span></div><input type="range" id="sA1" min="-3" max="3" step="0.5" value="2"></div>
          <div class="control-row"><div class="control-label"><span>$b_1$:</span><span class="control-val" id="sB1V">1</span></div><input type="range" id="sB1" min="-4" max="4" step="1" value="1"></div>
          <div class="control-row"><div class="control-label"><span>$a_2$:</span><span class="control-val" id="sA2V">2</span></div><input type="range" id="sA2" min="-3" max="3" step="0.5" value="2"></div>
          <div class="control-row"><div class="control-label"><span>$b_2$:</span><span class="control-val" id="sB2V">-2</span></div><input type="range" id="sB2" min="-4" max="4" step="1" value="-2"></div>
          <div class="info-box" id="slInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#slCanvas"), ctx = canvas.getContext("2d");
    const ids = ["sA1", "sB1", "sA2", "sB2"];
    const draw = () => {
      let a1 = +container.querySelector("#sA1").value; if (!a1) a1 = 0.5;
      let a2 = +container.querySelector("#sA2").value; if (!a2) a2 = 0.5;
      const b1 = +container.querySelector("#sB1").value, b2 = +container.querySelector("#sB2").value;
      container.querySelector("#sA1V").textContent = a1; container.querySelector("#sB1V").textContent = b1;
      container.querySelector("#sA2V").textContent = a2; container.querySelector("#sB2V").textContent = b2;
      const { cx, cy, scale } = this.drawAxes(ctx, canvas.width, canvas.height, 36);
      const drawLine = (a, b, color) => {
        ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
        ctx.moveTo(0, cy - (a * (-cx / scale) + b) * scale);
        ctx.lineTo(canvas.width, cy - (a * ((canvas.width - cx) / scale) + b) * scale);
        ctx.stroke();
      };
      drawLine(a1, b1, "#7c3aed");
      drawLine(a2, b2, "#e11d48");

      let status = "";
      if (a1 === a2 && b1 !== b2) status = "Hai đường thẳng <b>SONG SONG</b> ($a_1 = a_2, b_1 \\neq b_2$).";
      else if (a1 === a2 && b1 === b2) status = "Hai đường thẳng <b>TRÙNG NHAU</b> ($a_1 = a_2, b_1 = b_2$).";
      else {
        const xi = (b2 - b1) / (a1 - a2), yi = a1 * xi + b1;
        ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(cx + xi * scale, cy - yi * scale, 6, 0, Math.PI * 2); ctx.fill();
        status = `Hai đường thẳng <b>CẮT NHAU</b> tại $I(${xi.toFixed(2)}; ${yi.toFixed(2)})$.`;
      }
      container.querySelector("#slInfo").innerHTML = status;
      window.renderMathInPage && window.renderMathInPage(container);
    };
    ids.forEach(id => container.querySelector("#" + id).oninput = draw);
    draw();
  },

  prob8(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>🎲 Mô phỏng Xác suất thực nghiệm (Gieo xúc xắc ra mặt chẵn)</span></div>
          <div class="canvas-wrap"><canvas id="p8Canvas" width="620" height="360"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Thử nghiệm</div>
          <div class="btn-row">
            <button class="btn-primary" id="p8_1">+1 lần</button>
            <button class="btn-primary" id="p8_100">+100 lần</button>
            <button class="btn-primary" id="p8_1000">+1000 lần</button>
            <button class="btn-secondary" id="p8_r">↺ Đặt lại</button>
          </div>
          <div class="stat-grid">
            <div class="stat-box"><div class="label">Tổng số lần gieo</div><div class="val" id="p8T">0</div></div>
            <div class="stat-box"><div class="label">Số lần mặt chẵn</div><div class="val" id="p8E">0</div></div>
            <div class="stat-box"><div class="label">Xác suất thực nghiệm</div><div class="val" id="p8F">0%</div></div>
          </div>
          <div class="info-box">Xác suất lý thuyết ra mặt chẵn $\\{2, 4, 6\\}$ là $P = \\frac{3}{6} = 50\\%$.</div>
        </div>
      </div>`;
    let total = 0, even = 0;
    const canvas = container.querySelector("#p8Canvas"), ctx = canvas.getContext("2d");
    const draw = () => {
      const f = total ? (even / total) * 100 : 0;
      container.querySelector("#p8T").textContent = total;
      container.querySelector("#p8E").textContent = even;
      container.querySelector("#p8F").textContent = f.toFixed(1) + "%";
      ctx.clearRect(0, 0, 620, 360);
      const baseY = 300, maxH = 220, y50 = baseY - 0.5 * maxH;
      ctx.strokeStyle = "#ef4444"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(60, y50); ctx.lineTo(560, y50); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ef4444"; ctx.font = "bold 13px sans-serif"; ctx.fillText("Lý thuyết: 50%", 440, y50 - 8);
      const h1 = (f / 100) * maxH, h2 = ((100 - f) / 100) * maxH;
      ctx.fillStyle = "#ea580c"; ctx.fillRect(150, baseY - (total ? h1 : 0), 100, total ? h1 : 0);
      ctx.fillStyle = "#0284c7"; ctx.fillRect(340, baseY - (total ? h2 : 0), 100, total ? h2 : 0);
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`Chẵn: ${f.toFixed(1)}%`, 155, baseY + 25);
      ctx.fillText(`Lẻ: ${(total ? 100 - f : 0).toFixed(1)}%`, 355, baseY + 25);
    };
    const run = n => { for (let i = 0; i < n; i++) { total++; if ((Math.floor(Math.random() * 6) + 1) % 2 === 0) even++; } draw(); };
    container.querySelector("#p8_1").onclick = () => run(1);
    container.querySelector("#p8_100").onclick = () => run(100);
    container.querySelector("#p8_1000").onclick = () => run(1000);
    container.querySelector("#p8_r").onclick = () => { total = 0; even = 0; draw(); };
    draw();
  }
};
