// Hình ảnh SVG minh họa định lý/định nghĩa, Chú ý & Ví dụ minh họa cho Toán 8 - Tập 2
window.THEORY_RICH = {
  b21: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="35" y="25" width="90" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="52" y="50" font-size="15" font-weight="bold" fill="#0284c7">Tử thức A</text>
      <line x1="30" y1="73" x2="130" y2="73" stroke="#0f172a" stroke-width="3"/>
      <rect x="35" y="82" width="90" height="40" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
      <text x="43" y="107" font-size="14" font-weight="bold" fill="#dc2626">Mẫu B ≠ 0</text>
      <text x="155" y="65" font-size="13" fill="#0f172a" font-weight="bold">ĐKXĐ: Mẫu thức B ≠ 0</text>
      <text x="155" y="95" font-size="13" fill="#059669" font-weight="bold">A/B = C/D ⇔ A·D = B·C</text>
    </svg>`,
    note: "Mỗi đa thức đều được coi là một phân thức với mẫu thức bằng $1$. Khi tính giá trị phân thức, <b>luôn kiểm tra ĐKXĐ</b> trước khi thay số.",
    example: {
      q: "Tìm ĐKXĐ và tính giá trị của phân thức $P = \\dfrac{x+2}{x-1}$ tại $x = 4$.",
      sol: "• ĐKXĐ: $x - 1 \\neq 0 \\Leftrightarrow x \\neq 1$.<br>• Tại $x = 4$ (thỏa ĐK): $P = \\dfrac{4+2}{4-1} = \\dfrac{6}{3} = 2$."
    }
  },
  b22: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="20" y="35" width="70" height="65" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="42" y="73" font-size="18" font-weight="bold" fill="#0284c7">A / B</text>
      <line x1="95" y1="68" x2="145" y2="68" stroke="#059669" stroke-width="2.5"/>
      <text x="102" y="56" font-size="11" fill="#059669" font-weight="bold">× M (M≠0)</text>
      <rect x="150" y="35" width="145" height="65" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="165" y="73" font-size="17" font-weight="bold" fill="#059669">(A · M) / (B · M)</text>
    </svg>`,
    note: "Không được rút gọn theo kiểu cộng/trừ từng hạng tử! Phải <b>phân tích tử và mẫu thành nhân tử</b> rồi mới chia cho nhân tử chung.",
    example: {
      q: "Rút gọn phân thức $\\dfrac{x^2 - 4}{x^2 + 2x}$.",
      sol: "• Phân tích: $\\dfrac{(x-2)(x+2)}{x(x+2)}$.<br>• Chia cả tử và mẫu cho $(x+2)$: kết quả là $\\dfrac{x-2}{x}$ ($x \\neq 0, x \\neq -2$)."
    }
  },
  b23: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="20" y="25" width="280" height="42" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="38" y="51" font-size="14" font-weight="bold" fill="#0284c7">Cùng mẫu:  A/M ± B/M = (A ± B) / M</text>
      <rect x="20" y="82" width="280" height="42" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="38" y="108" font-size="13" font-weight="bold" fill="#c2410c">Khác mẫu: Quy đồng MTC → Đưa về cùng mẫu</text>
    </svg>`,
    note: "Khi trừ hai phân thức có tử là một tổng/hiệu, nhớ đặt <b>dấu ngoặc</b> cho tử thức thứ hai để tránh sai dấu.",
    example: {
      q: "Tính $\\dfrac{2x + 1}{x - 1} - \\dfrac{x + 2}{x - 1}$.",
      sol: "• $\\dfrac{(2x + 1) - (x + 2)}{x - 1} = \\dfrac{2x + 1 - x - 2}{x - 1} = \\dfrac{x - 1}{x - 1} = 1$ ($x \\neq 1$)."
    }
  },
  b24: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="20" y="22" width="280" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="55" y="50" font-size="15" font-weight="bold" fill="#059669">Nhân: (A/B) · (C/D) = (A·C) / (B·D)</text>
      <rect x="20" y="80" width="280" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="55" y="108" font-size="15" font-weight="bold" fill="#4f46e5">Chia: (A/B) : (C/D) = (A/B) · (D/C)</text>
    </svg>`,
    note: "Trong phép chia phân thức, phải nhân với <b>phân thức nghịch đảo</b> $\\dfrac{D}{C}$ chứ không đảo ngược số bị chia.",
    example: {
      q: "Tính $\\dfrac{x^2}{x+1} : \\dfrac{x}{x+1}$.",
      sol: "• $\\dfrac{x^2}{x+1} \\cdot \\dfrac{x+1}{x} = \\dfrac{x^2(x+1)}{x(x+1)} = x$ ($x \\neq 0, x \\neq -1$)."
    }
  },
  b25: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <line x1="60" y1="85" x2="260" y2="85" stroke="#7c3aed" stroke-width="4"/>
      <polygon points="160,85 145,120 175,120" fill="#64748b"/>
      <rect x="45" y="45" width="70" height="35" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="56" y="68" font-size="13" font-weight="bold" fill="#6d28d9">ax + b</text>
      <rect x="205" y="45" width="70" height="35" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="234" y="68" font-size="14" font-weight="bold" fill="#059669">0</text>
      <text x="105" y="25" font-size="14" font-weight="bold" fill="#7c3aed">Nghiệm: x = -b / a</text>
    </svg>`,
    note: "Khi chuyển một hạng tử từ vế này sang vế kia, <b>bắt buộc phải đổi dấu</b> hạng tử đó ($+$ thành $-$, $-$ thành $+$).",
    example: {
      q: "Giải phương trình $4x - 7 = 2x + 5$.",
      sol: "• Chuyển vế: $4x - 2x = 5 + 7 \\Leftrightarrow 2x = 12 \\Leftrightarrow x = 6$."
    }
  },
  b26: {
    svg: `<svg viewBox="0 0 320 135" width="100%" height="135">
      <rect x="12" y="38" width="88" height="55" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="20" y="62" font-size="11" font-weight="bold" fill="#6d28d9">1. Chọn ẩn &amp;</text><text x="20" y="79" font-size="11" fill="#6d28d9">Lập PT</text>
      <line x1="100" y1="66" x2="118" y2="66" stroke="#64748b" stroke-width="2"/>
      <rect x="118" y="38" width="84" height="55" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="130" y="62" font-size="11" font-weight="bold" fill="#059669">2. Giải PT</text><text x="130" y="79" font-size="11" fill="#059669">bậc nhất</text>
      <line x1="202" y1="66" x2="220" y2="66" stroke="#64748b" stroke-width="2"/>
      <rect x="220" y="38" width="88" height="55" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="228" y="62" font-size="11" font-weight="bold" fill="#e11d48">3. Kiểm tra</text><text x="228" y="79" font-size="11" fill="#e11d48">ĐK &amp; Kết luận</text>
    </svg>`,
    note: "Đơn vị của các đại lượng trong phương trình phải đồng nhất (VD: nếu vận tốc tính bằng km/h thì thời gian phải đổi ra giờ).",
    example: {
      q: "Tổng hai số là $25$, số lớn hơn số bé $7$ đơn vị. Tìm hai số đó.",
      sol: "• Gọi số bé là $x$, số lớn là $x + 7$.<br>• PT: $x + (x + 7) = 25 \\Leftrightarrow 2x = 18 \\Leftrightarrow x = 9$.<br>• Vậy hai số là $9$ và $16$."
    }
  },
  b27: {
    svg: `<svg viewBox="0 0 320 155" width="100%" height="155">
      <line x1="30" y1="80" x2="290" y2="80" stroke="#64748b" stroke-width="1.5"/>
      <line x1="160" y1="15" x2="160" y2="145" stroke="#64748b" stroke-width="1.5"/>
      <line x1="160" y1="35" x2="235" y2="35" stroke="#7c3aed" stroke-dasharray="4"/>
      <line x1="235" y1="80" x2="235" y2="35" stroke="#7c3aed" stroke-dasharray="4"/>
      <circle cx="235" cy="35" r="5" fill="#e11d48"/>
      <text x="242" y="34" font-size="12" font-weight="bold" fill="#e11d48">M(x₀; y₀)</text>
      <text x="230" y="96" font-size="11" fill="#7c3aed">x₀</text><text x="142" y="39" font-size="11" fill="#7c3aed">y₀</text>
      <text x="172" y="25" font-size="11" fill="#64748b">Góc phần tư I (+; +)</text>
    </svg>`,
    note: "Trong cặp tọa độ $(x_0; y_0)$, luôn viết <b>hoành độ $x_0$ trước</b>, <b>tung độ $y_0$ sau</b>.",
    example: {
      q: "Cho hàm số $y = f(x) = 3x - 2$. Tính $f(0)$ và $f(-1)$.",
      sol: "• $f(0) = 3\\cdot 0 - 2 = -2$.<br>• $f(-1) = 3\\cdot (-1) - 2 = -5$."
    }
  },
  b28: {
    svg: `<svg viewBox="0 0 320 155" width="100%" height="155">
      <line x1="30" y1="100" x2="290" y2="100" stroke="#64748b" stroke-width="1.5"/>
      <line x1="140" y1="15" x2="140" y2="145" stroke="#64748b" stroke-width="1.5"/>
      <line x1="65" y1="140" x2="255" y2="20" stroke="#7c3aed" stroke-width="3"/>
      <circle cx="140" cy="92" r="4.5" fill="#e11d48"/><text x="148" y="90" font-size="11" font-weight="bold" fill="#e11d48">(0; b)</text>
      <circle cx="128" cy="100" r="4.5" fill="#059669"/>
      <text x="200" y="35" font-size="12" font-weight="bold" fill="#7c3aed">y = ax + b (a ≠ 0)</text>
    </svg>`,
    note: "Để vẽ đồ thị hàm số $y = ax + b$ ($a \\neq 0, b \\neq 0$), chỉ cần xác định đúng <b>2 điểm</b> giao với trục $Ox$ và $Oy$ rồi nối bằng thước thẳng.",
    example: {
      q: "Tìm giao điểm của đường thẳng $y = 2x - 6$ với trục $Oy$ và $Ox$.",
      sol: "• Cho $x = 0 \\Rightarrow y = -6 \\Rightarrow$ cắt $Oy$ tại $A(0; -6)$.<br>• Cho $y = 0 \\Rightarrow 2x - 6 = 0 \\Rightarrow x = 3 \\Rightarrow$ cắt $Ox$ tại $B(3; 0)$."
    }
  },
  b29: {
    svg: `<svg viewBox="0 0 320 155" width="100%" height="155">
      <line x1="25" y1="120" x2="295" y2="120" stroke="#64748b" stroke-width="1.5"/>
      <line x1="50" y1="130" x2="190" y2="25" stroke="#7c3aed" stroke-width="2.5"/>
      <line x1="120" y1="130" x2="260" y2="25" stroke="#e11d48" stroke-width="2.5"/>
      <text x="175" y="45" font-size="12" font-weight="bold" fill="#7c3aed">d₁: y = ax + b₁</text>
      <text x="225" y="75" font-size="12" font-weight="bold" fill="#e11d48">d₂: y = ax + b₂</text>
      <text x="145" y="142" font-size="11" fill="#059669" font-weight="bold">Cùng hệ số góc a → Song song</text>
    </svg>`,
    note: "Hai đường thẳng song song phải thỏa <b>đồng thời</b>: $a = a'$ <b>và</b> $b \\neq b'$ (nếu $b = b'$ thì chúng trùng nhau).",
    example: {
      q: "Tìm $m$ để đường thẳng $y = (m + 1)x - 3$ song song với $y = 4x + 2$.",
      sol: "• Vì $-3 \\neq 2$ nên hai đường thẳng song song khi $m + 1 = 4 \\Leftrightarrow m = 3$."
    }
  },
  b30: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="20" y="25" width="130" height="85" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="32" y="52" font-size="12" font-weight="bold" fill="#ea580c">Kết quả có thể:</text>
      <text x="35" y="78" font-size="14" font-weight="bold">{1; 2; 3; 4; 5; 6}</text>
      <rect x="170" y="25" width="130" height="85" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="180" y="52" font-size="12" font-weight="bold" fill="#059669">Thuận lợi (Chẵn):</text>
      <text x="198" y="78" font-size="14" font-weight="bold">{2; 4; 6}</text>
    </svg>`,
    note: "Số kết quả thuận lợi cho một biến cố luôn nhỏ hơn hoặc bằng tổng số kết quả có thể.",
    example: {
      q: "Rút 1 thẻ từ hộp chứa 8 thẻ đánh số từ $1$ đến $8$. Tìm số kết quả thuận lợi cho biến cố \"Số trên thẻ là số nguyên tố\".",
      sol: "• Các số nguyên tố từ 1 đến 8 là $\\{2; 3; 5; 7\\}$. Vậy có $4$ kết quả thuận lợi."
    }
  },
  b31: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="35" y="35" width="250" height="65" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>
      <text x="58" y="73" font-size="16" font-weight="bold" fill="#c2410c">P(E) = Số KQ thuận lợi / Tổng số KQ</text>
    </svg>`,
    note: "Xác suất của một biến cố luôn nằm từ $0$ đến $1$ ($0 \\le P(E) \\le 1$).",
    example: {
      q: "Một túi có $5$ viên bi trắng và $3$ viên bi đen giống hệt nhau. Lấy ngẫu nhiên 1 bi, tính xác suất lấy được bi đen.",
      sol: "• Tổng số bi: $5 + 3 = 8$. Số bi đen: $3$.<br>• $P = \\dfrac{3}{8} = 0,375$."
    }
  },
  b32: {
    svg: `<svg viewBox="0 0 320 145" width="100%" height="145">
      <line x1="40" y1="65" x2="285" y2="65" stroke="#ef4444" stroke-width="2" stroke-dasharray="5"/>
      <path d="M 40 110 Q 90 35 140 72 T 280 65" fill="none" stroke="#0284c7" stroke-width="2.5"/>
      <text x="155" y="52" font-size="11" fill="#ef4444" font-weight="bold">Xác suất lý thuyết</text>
      <text x="65" y="130" font-size="11" fill="#0284c7" font-weight="bold">n càng lớn → k/n tiến sát P(E)</text>
    </svg>`,
    note: "Khi số lần thử $n$ nhỏ, xác suất thực nghiệm có thể lệch nhiều so với lý thuyết; khi $n$ rất lớn, hai giá trị này rất gần nhau.",
    example: {
      q: "Tung đồng xu $1000$ lần thấy có $495$ lần mặt Ngửa. Tính xác suất thực nghiệm xuất hiện mặt Ngửa.",
      sol: "• $P_{\\text{thực nghiệm}} = \\dfrac{495}{1000} = 0,495$ (rất gần xác suất lý thuyết $0,5$)."
    }
  },
  b33: {
    svg: `<svg viewBox="0 0 320 155" width="100%" height="155">
      <polygon points="45,125 90,45 140,125" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
      <polygon points="175,125 235,20 300,125" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
      <text x="70" y="143" font-size="12" font-weight="bold" fill="#0284c7">△ABC</text>
      <text x="215" y="143" font-size="12" font-weight="bold" fill="#059669">△A'B'C' (tỉ số k)</text>
    </svg>`,
    note: "Khi viết kí hiệu đồng dạng $\\triangle A'B'C' \\backsim \\triangle ABC$, thứ tự các đỉnh tương ứng <b>phải viết đúng vị trí</b>.",
    example: {
      q: "Cho $\\triangle A'B'C' \\backsim \\triangle ABC$ theo tỉ số $k = 3$. Biết $AB = 4\\text{ cm}$, tính $A'B'$.",
      sol: "• $\\dfrac{A'B'}{AB} = k = 3 \\Rightarrow A'B' = 3 \\cdot 4 = 12\\text{ cm}$."
    }
  },
  b34: {
    svg: `<svg viewBox="0 0 320 140" width="100%" height="140">
      <rect x="15" y="30" width="90" height="80" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="38" y="65" font-size="15" font-weight="bold" fill="#059669">c.c.c</text><text x="25" y="88" font-size="11">3 cạnh tỉ lệ</text>
      <rect x="115" y="30" width="90" height="80" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="138" y="65" font-size="15" font-weight="bold" fill="#0284c7">c.g.c</text><text x="122" y="88" font-size="11">2 cạnh, góc xen</text>
      <rect x="215" y="30" width="90" height="80" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="245" y="65" font-size="15" font-weight="bold" fill="#7c3aed">g.g</text><text x="225" y="88" font-size="11">2 góc bằng nhau</text>
    </svg>`,
    note: "Ở trường hợp (c.g.c), góc bằng nhau bắt buộc phải là <b>góc xen giữa</b> hai cặp cạnh tỉ lệ.",
    example: {
      q: "Cho $\\triangle ABC$ có $\\widehat{A} = 60^\\circ, \\widehat{B} = 70^\\circ$ và $\\triangle DEF$ có $\\widehat{D} = 60^\\circ, \\widehat{E} = 70^\\circ$. Hai tam giác có đồng dạng không?",
      sol: "• Có $\\widehat{A} = \\widehat{D} = 60^\\circ$ và $\\widehat{B} = \\widehat{E} = 70^\\circ \\Rightarrow \\triangle ABC \\backsim \\triangle DEF$ (g.g)."
    }
  },
  b35: {
    svg: `<svg viewBox="0 0 320 155" width="100%" height="155">
      <polygon points="100,115 100,45 195,115" fill="#ecfdf5" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="100" y="103" width="12" height="12" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="82" y="85" font-size="13" font-weight="bold" fill="#0284c7">a</text>
      <text x="145" y="132" font-size="13" font-weight="bold" fill="#ea580c">b</text>
      <text x="155" y="72" font-size="13" font-weight="bold" fill="#059669">c (huyền)</text>
      <text x="210" y="75" font-size="14" font-weight="bold" fill="#059669">c² = a² + b²</text>
    </svg>`,
    note: "Định lí Pythagore chỉ áp dụng cho <b>tam giác vuông</b>, và bình phương nằm một mình ở vế trái luôn là <b>cạnh huyền</b> (cạnh dài nhất).",
    example: {
      q: "Tam giác $ABC$ vuông tại $A$ có $AB = 9\\text{ cm}, AC = 12\\text{ cm}$. Tính $BC$.",
      sol: "• Theo Pythagore: $BC^2 = AB^2 + AC^2 = 9^2 + 12^2 = 81 + 144 = 225 \\Rightarrow BC = 15\\text{ cm}$."
    }
  },
  b36: {
    svg: `<svg viewBox="0 0 320 150" width="100%" height="150">
      <polygon points="45,120 45,55 125,120" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <polygon points="165,120 165,30 280,120" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="105" y="35" font-size="12" font-weight="bold" fill="#059669">Tỉ số diện tích = k²</text>
      <text x="105" y="55" font-size="12" fill="#0284c7">Cạnh huyền – Cạnh góc vuông</text>
    </svg>`,
    note: "Tỉ số chu vi và tỉ số đường cao bằng $k$, nhưng <b>tỉ số diện tích bằng $k^2$</b>.",
    example: {
      q: "Hai tam giác vuông đồng dạng có tỉ số cạnh tương ứng $k = 2$. Diện tích tam giác nhỏ là $10\\text{ cm}^2$. Tính diện tích tam giác lớn.",
      sol: "• Tỉ số diện tích $= k^2 = 2^2 = 4 \\Rightarrow S_{\\text{lớn}} = 10 \\cdot 4 = 40\\text{ cm}^2$."
    }
  },
  b37: {
    svg: `<svg viewBox="0 0 320 145" width="100%" height="145">
      <circle cx="35" cy="75" r="4" fill="#e11d48"/><text x="20" y="70" font-size="12" font-weight="bold">O</text>
      <line x1="35" y1="75" x2="265" y2="25" stroke="#cbd5e1" stroke-dasharray="4"/>
      <line x1="35" y1="75" x2="265" y2="125" stroke="#cbd5e1" stroke-dasharray="4"/>
      <rect x="105" y="58" width="35" height="35" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="195" y="38" width="70" height="70" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    </svg>`,
    note: "Hai hình đồng dạng có hình dạng giống hệt nhau, chỉ khác kích thước (phóng to hoặc thu nhỏ theo tỉ số $k$).",
    example: {
      q: "Bản đồ tỉ lệ $1 : 100\\,000$. Khoảng cách trên bản đồ là $3\\text{ cm}$ ứng với thực tế bao nhiêu km?",
      sol: "• Khoảng cách thực tế $= 3 \\cdot 100\\,000 = 300\\,000\\text{ cm} = 3\\text{ km}$."
    }
  },
  b38: {
    svg: `<svg viewBox="0 0 320 165" width="100%" height="165">
      <polygon points="150,25 80,130 205,130" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.5"/>
      <line x1="150" y1="25" x2="165" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <line x1="80" y1="130" x2="165" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <line x1="205" y1="130" x2="165" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <text x="145" y="18" font-size="12" font-weight="bold">S</text>
      <text x="218" y="75" font-size="12" fill="#e11d48" font-weight="bold">Sₓq = p · d</text>
      <text x="218" y="98" font-size="12" fill="#e11d48" font-weight="bold">V = ⅓ Sđáy · h</text>
    </svg>`,
    note: "Phân biệt rõ <b>chiều cao $h$</b> (từ đỉnh vuông góc xuống tâm đáy) và <b>trung đoạn $d$</b> (đường cao của mặt bên tam giác cân).",
    example: {
      q: "Hình chóp tam giác đều có chu vi đáy $18\\text{ cm}$, trung đoạn $d = 5\\text{ cm}$. Tính $S_{xq}$.",
      sol: "• Nửa chu vi đáy $p = 18 : 2 = 9\\text{ cm}$.<br>• $S_{xq} = p \\cdot d = 9 \\cdot 5 = 45\\text{ cm}^2$."
    }
  },
  b39: {
    svg: `<svg viewBox="0 0 320 165" width="100%" height="165">
      <polygon points="145,25 75,125 185,125 215,95" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.5"/>
      <line x1="145" y1="25" x2="185" y2="125" stroke="#e11d48" stroke-width="2"/>
      <line x1="75" y1="125" x2="105" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <line x1="105" y1="95" x2="215" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <line x1="145" y1="25" x2="105" y2="95" stroke="#e11d48" stroke-dasharray="4"/>
      <text x="225" y="75" font-size="12" fill="#e11d48" font-weight="bold">Đáy: Hình vuông</text>
      <text x="225" y="98" font-size="12" fill="#e11d48" font-weight="bold">V = ⅓ a² · h</text>
    </svg>`,
    note: "Hình chóp tứ giác đều có đáy là <b>hình vuông</b>, nên nửa chu vi đáy $p = 2a$ và diện tích đáy $S_{\\text{đáy}} = a^2$.",
    example: {
      q: "Kim tự tháp nhỏ hình chóp tứ giác đều có cạnh đáy $a = 6\\text{ cm}$, chiều cao $h = 7\\text{ cm}$. Tính thể tích.",
      sol: "• $V = \\dfrac{1}{3} a^2 h = \\dfrac{1}{3} \\cdot 6^2 \\cdot 7 = 84\\text{ cm}^3$."
    }
  }
};
