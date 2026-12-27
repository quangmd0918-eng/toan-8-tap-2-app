// Mô phỏng Chương IX (Tam giác đồng dạng & Pythagore) & Chương X (Hình chóp đều 3D & Khai triển)
window.SimGeom3D = {
  render(type, container) {
    if (type === "simTri" || type === "rightSim") return this.simTri(container);
    if (type === "pythagore") return this.pythagore(container);
    if (type === "simShapes") return this.simShapes(container);
    if (type === "pyramid3") return this.pyramid(container, 3);
    if (type === "pyramid4") return this.pyramid(container, 4);
  },

  simTri(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>🔺 Hai tam giác đồng dạng với tỉ số $k$</span></div>
          <div class="canvas-wrap"><canvas id="stCanvas" width="620" height="390"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Điều chỉnh tỉ số đồng dạng $k$</div>
          <div class="control-row"><div class="control-label"><span>Tỉ số đồng dạng $k$:</span><span class="control-val" id="stKV">1.5</span></div><input type="range" id="stK" min="0.5" max="2.5" step="0.25" value="1.5"></div>
          <div class="stat-grid">
            <div class="stat-box"><div class="label">Tỉ số cạnh</div><div class="val" id="stSide">1.5</div></div>
            <div class="stat-box"><div class="label">Tỉ số diện tích ($k^2$)</div><div class="val" id="stArea">2.25</div></div>
          </div>
          <div class="info-box">Khi thay đổi $k$, các góc tương ứng của $\\triangle A'B'C'$ và $\\triangle ABC$ luôn <b>bằng nhau</b>, còn các cạnh tỉ lệ theo $k$.</div>
        </div>
      </div>`;
    const canvas = container.querySelector("#stCanvas"), ctx = canvas.getContext("2d");
    const sK = container.querySelector("#stK");
    const draw = () => {
      const k = +sK.value;
      container.querySelector("#stKV").textContent = k;
      container.querySelector("#stSide").textContent = k;
      container.querySelector("#stArea").textContent = (k * k).toFixed(2).replace(/\.00$/, "");
      ctx.clearRect(0, 0, 620, 390);
      const drawT = (ox, oy, sc, color, lbl) => {
        const A = { x: ox + 30 * sc, y: oy - 90 * sc }, B = { x: ox, y: oy }, C = { x: ox + 120 * sc, y: oy };
        ctx.fillStyle = color + "26"; ctx.strokeStyle = color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px sans-serif";
        ctx.fillText(lbl[0], A.x - 5, A.y - 10); ctx.fillText(lbl[1], B.x - 16, B.y + 18); ctx.fillText(lbl[2], C.x + 6, C.y + 18);
      };
      drawT(70, 290, 1, "#0284c7", ["A", "B", "C"]);
      drawT(260, 310, k, "#059669", ["A'", "B'", "C'"]);
    };
    sK.oninput = draw; draw();
  },

  pythagore(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>📐 Trực quan hóa Định lí Pythagore: $a^2 + b^2 = c^2$</span></div>
          <div class="canvas-wrap"><canvas id="pyCanvas" width="620" height="410"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Điều chỉnh 2 cạnh góc vuông</div>
          <div class="control-row"><div class="control-label"><span>Cạnh $a$:</span><span class="control-val" id="pyAV">3</span></div><input type="range" id="pyA" min="2" max="5" step="1" value="3"></div>
          <div class="control-row"><div class="control-label"><span>Cạnh $b$:</span><span class="control-val" id="pyBV">4</span></div><input type="range" id="pyB" min="2" max="5" step="1" value="4"></div>
          <div class="stat-grid">
            <div class="stat-box"><div class="label">$a^2 + b^2$</div><div class="val" id="pySum">25</div></div>
            <div class="stat-box"><div class="label">Cạnh huyền $c$</div><div class="val" id="pyC">5</div></div>
          </div>
          <div class="info-box" id="pyInfo"></div>
        </div>
      </div>`;
    const canvas = container.querySelector("#pyCanvas"), ctx = canvas.getContext("2d");
    const sA = container.querySelector("#pyA"), sB = container.querySelector("#pyB");
    const draw = () => {
      const a = +sA.value, b = +sB.value, c2 = a * a + b * b, c = Math.sqrt(c2);
      container.querySelector("#pyAV").textContent = a;
      container.querySelector("#pyBV").textContent = b;
      container.querySelector("#pySum").textContent = c2;
      container.querySelector("#pyC").textContent = c.toFixed(2).replace(/\.00$/, "");

      ctx.clearRect(0, 0, 620, 410);
      const sc = 26, x0 = 230, y0 = 240, pa = a * sc, pb = b * sc;
      // Square on a (left)
      ctx.fillStyle = "rgba(2,132,199,0.2)"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2;
      ctx.fillRect(x0 - pa, y0 - pa, pa, pa); ctx.strokeRect(x0 - pa, y0 - pa, pa, pa);
      ctx.fillStyle = "#0284c7"; ctx.font = "bold 14px sans-serif"; ctx.fillText(`a² = ${a * a}`, x0 - pa / 2 - 20, y0 - pa / 2);

      // Square on b (bottom)
      ctx.fillStyle = "rgba(234,88,12,0.2)"; ctx.strokeStyle = "#ea580c";
      ctx.fillRect(x0, y0, pb, pb); ctx.strokeRect(x0, y0, pb, pb);
      ctx.fillStyle = "#ea580c"; ctx.fillText(`b² = ${b * b}`, x0 + pb / 2 - 20, y0 + pb / 2 + 5);

      // Square on hypotenuse c
      ctx.fillStyle = "rgba(5,150,105,0.2)"; ctx.strokeStyle = "#059669";
      ctx.beginPath();
      ctx.moveTo(x0, y0 - pa);
      ctx.lineTo(x0 + pb, y0);
      ctx.lineTo(x0 + pb + pa, y0 - pb);
      ctx.lineTo(x0 + pa, y0 - pa - pb);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#059669"; ctx.fillText(`c² = ${c2}`, x0 + (pb + pa) / 2 - 20, y0 - (pa + pb) / 2 + 10);

      // Right triangle
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 - pa); ctx.lineTo(x0 + pb, y0); ctx.closePath(); ctx.fill(); ctx.stroke();

      container.querySelector("#pyInfo").innerHTML = `Kiểm chứng: $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c2} = c^2$.`;
      window.renderMathInPage && window.renderMathInPage(container);
    };
    sA.oninput = draw; sB.oninput = draw; draw();
  },

  simShapes(container) {
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>🖼️ Phép vị tự / Hình đồng dạng phối cảnh</span></div>
          <div class="canvas-wrap"><canvas id="ss8Canvas" width="620" height="380"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Tỉ số phóng to / thu nhỏ $k$</div>
          <div class="control-row"><div class="control-label"><span>Tỉ số $k$:</span><span class="control-val" id="ss8KV">2.0</span></div><input type="range" id="ss8K" min="0.5" max="2.5" step="0.25" value="2"></div>
          <div class="info-box">Các đường nối từ tâm phối cảnh $O$ qua các đỉnh tương ứng luôn thẳng hàng và giữ nguyên tỉ lệ $k$.</div>
        </div>
      </div>`;
    const canvas = container.querySelector("#ss8Canvas"), ctx = canvas.getContext("2d");
    const sK = container.querySelector("#ss8K");
    const draw = () => {
      const k = +sK.value;
      container.querySelector("#ss8KV").textContent = k.toFixed(2);
      ctx.clearRect(0, 0, 620, 380);
      const O = { x: 60, y: 190 };
      const base = [{ x: 180, y: 140 }, { x: 240, y: 140 }, { x: 240, y: 230 }, { x: 180, y: 230 }];
      const scaled = base.map(p => ({ x: O.x + k * (p.x - O.x), y: O.y + k * (p.y - O.y) }));

      ctx.strokeStyle = "#cbd5e1"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
      scaled.forEach(p => { ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(p.x, p.y); ctx.stroke(); });
      ctx.setLineDash([]);

      const drawPoly = (pts, col) => {
        ctx.fillStyle = col + "22"; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
        ctx.beginPath(); pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)); ctx.closePath(); ctx.fill(); ctx.stroke();
      };
      drawPoly(base, "#0284c7"); drawPoly(scaled, "#059669");
      ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(O.x, O.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px sans-serif"; ctx.fillText("O", O.x - 16, O.y + 5);
    };
    sK.oninput = draw; draw();
  },

  pyramid(container, sides) {
    const title = sides === 3 ? "Hình chóp tam giác đều" : "Hình chóp tứ giác đều";
    container.innerHTML = `
      <div class="sim-grid">
        <div class="card">
          <div class="card-title"><span>🔺 Mô hình 3D & Khai triển ${title}</span></div>
          <div class="btn-row" style="margin-bottom:10px;">
            <button class="btn-primary" id="pyrNetBtn">📦 Khai triển / Đóng hình</button>
          </div>
          <div class="canvas-wrap"><canvas id="pyrCanvas" width="600" height="390"></canvas></div>
        </div>
        <div class="card controls-stack">
          <div class="card-title">🎛️ Kích thước hình chóp</div>
          <div class="control-row"><div class="control-label"><span>Cạnh đáy $a$:</span><span class="control-val" id="pyrAV">6 cm</span></div><input type="range" id="pyrA" min="3" max="10" value="6"></div>
          <div class="control-row"><div class="control-label"><span>Chiều cao $h$:</span><span class="control-val" id="pyrHV">8 cm</span></div><input type="range" id="pyrH" min="4" max="12" value="8"></div>
          <div class="stat-grid">
            <div class="stat-box"><div class="label">Trung đoạn $d$</div><div class="val" id="pyrD">0</div></div>
            <div class="stat-box"><div class="label">$S_{xq}$</div><div class="val" id="pyrSxq">0</div></div>
            <div class="stat-box"><div class="label">Thể tích $V$</div><div class="val" id="pyrV">0</div></div>
          </div>
          <div class="info-box" id="pyrInfo"></div>
        </div>
      </div>`;
    let net = false;
    const canvas = container.querySelector("#pyrCanvas"), ctx = canvas.getContext("2d");
    const sA = container.querySelector("#pyrA"), sH = container.querySelector("#pyrH");

    const draw = () => {
      const a = +sA.value, h = +sH.value;
      container.querySelector("#pyrAV").textContent = a + " cm";
      container.querySelector("#pyrHV").textContent = h + " cm";

      let sBase, pHalf, apothemBase;
      if (sides === 3) {
        sBase = (a * a * Math.sqrt(3)) / 4;
        pHalf = (3 * a) / 2;
        apothemBase = (a * Math.sqrt(3)) / 6;
      } else {
        sBase = a * a;
        pHalf = 2 * a;
        apothemBase = a / 2;
      }
      const d = Math.hypot(h, apothemBase);
      const sxq = pHalf * d, v = (1 / 3) * sBase * h;
      container.querySelector("#pyrD").textContent = d.toFixed(1) + " cm";
      container.querySelector("#pyrSxq").textContent = sxq.toFixed(1) + " cm²";
      container.querySelector("#pyrV").textContent = v.toFixed(1) + " cm³";
      container.querySelector("#pyrInfo").innerHTML = `${title}: $S_{xq} = p \\cdot d$, $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$.`;

      ctx.clearRect(0, 0, 600, 390);
      const cx = 300, cy = 225, sc = 18;
      if (!net) {
        const S = { x: cx, y: cy - h * sc * 0.9 };
        ctx.fillStyle = "rgba(225,29,72,0.12)"; ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.5;
        if (sides === 3) {
          const A = { x: cx - a * sc * 0.7, y: cy + 35 }, B = { x: cx + a * sc * 0.7, y: cy + 35 }, C = { x: cx + 15, y: cy - 20 };
          ctx.beginPath(); ctx.moveTo(S.x, S.y); ctx.lineTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.moveTo(S.x, S.y); ctx.lineTo(C.x, C.y); ctx.stroke(); ctx.setLineDash([]);
        } else {
          const w = a * sc * 0.85, dx = 35, dy = 25;
          const A = { x: cx - w, y: cy + dy }, B = { x: cx + w - dx, y: cy + dy }, C = { x: cx + w, y: cy - dy }, D = { x: cx - w + dx, y: cy - dy };
          ctx.beginPath(); ctx.moveTo(S.x, S.y); ctx.lineTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(S.x, S.y); ctx.lineTo(B.x, B.y); ctx.stroke();
          ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.moveTo(S.x, S.y); ctx.lineTo(D.x, D.y); ctx.stroke(); ctx.setLineDash([]);
        }
      } else {
        ctx.fillStyle = "rgba(225,29,72,0.16)"; ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.2;
        const sidePx = a * 12, wing = Math.min(110, d * 11);
        if (sides === 4) {
          const hs = sidePx / 2;
          ctx.fillRect(cx - hs, cy - 30 - hs, sidePx, sidePx); ctx.strokeRect(cx - hs, cy - 30 - hs, sidePx, sidePx);
          const cy0 = cy - 30;
          [[cx, cy0 - hs - wing, cx - hs, cy0 - hs, cx + hs, cy0 - hs],
           [cx, cy0 + hs + wing, cx - hs, cy0 + hs, cx + hs, cy0 + hs],
           [cx - hs - wing, cy0, cx - hs, cy0 - hs, cx - hs, cy0 + hs],
           [cx + hs + wing, cy0, cx + hs, cy0 - hs, cx + hs, cy0 + hs]].forEach(t => {
            ctx.beginPath(); ctx.moveTo(t[0], t[1]); ctx.lineTo(t[2], t[3]); ctx.lineTo(t[4], t[5]); ctx.closePath(); ctx.fill(); ctx.stroke();
          });
        } else {
          const r = sidePx * 0.65, cy0 = cy - 20;
          const pts = [0, 1, 2].map(i => ({ x: cx + r * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 3), y: cy0 + r * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 3) }));
          ctx.beginPath(); pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)); ctx.closePath(); ctx.fill(); ctx.stroke();
          for (let i = 0; i < 3; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 3], mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
            const ang = Math.atan2(my - cy0, mx - cx);
            const tip = { x: mx + wing * 0.85 * Math.cos(ang), y: my + wing * 0.85 * Math.sin(ang) };
            ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(tip.x, tip.y); ctx.lineTo(p2.x, p2.y); ctx.closePath(); ctx.fill(); ctx.stroke();
          }
        }
      }
      window.renderMathInPage && window.renderMathInPage(container);
    };

    container.querySelector("#pyrNetBtn").onclick = () => { net = !net; draw(); };
    sA.oninput = draw; sH.oninput = draw; draw();
  }
};
