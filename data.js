// Dữ liệu toàn bộ 19 bài học SGK Toán 8 - Tập 2 (Kết nối tri thức với cuộc sống)
window.CHAPTERS = [
  { id: 6, name: "Chương VI. Phân thức đại số", color: "#0284c7" },
  { id: 7, name: "Chương VII. PT bậc nhất & Hàm số bậc nhất", color: "#7c3aed" },
  { id: 8, name: "Chương VIII. Mở đầu về xác suất", color: "#ea580c" },
  { id: 9, name: "Chương IX. Tam giác đồng dạng", color: "#059669" },
  { id: 10, name: "Chương X. Hình khối trong thực tiễn", color: "#e11d48" }
];

window.LESSONS = [
  {
    id: "b21", chapter: 6, title: "Bài 21. Phân thức đại số", simType: "rational",
    narration: "Bài 21: Phân thức đại số. Một phân thức đại số có dạng A phần B, trong đó A và B là những đa thức và B khác đa thức 0. A gọi là tử thức, B gọi là mẫu thức. Điều kiện xác định của phân thức là giá trị của biến sao cho mẫu thức B khác 0. Hai phân thức A phần B và C phần D bằng nhau nếu A nhân D bằng B nhân C.",
    theory: [
      { title: "1. Định nghĩa & Điều kiện xác định", body: "Phân thức đại số có dạng $\\dfrac{A}{B}$ ($A, B$ là đa thức, $B \\neq 0$).<br>Điều kiện xác định (ĐKXĐ): $B \\neq 0$." },
      { title: "2. Hai phân thức bằng nhau", body: "$\\dfrac{A}{B} = \\dfrac{C}{D}$ nếu $A \\cdot D = B \\cdot C$." }
    ],
    quizzes: [
      { q: "Điều kiện xác định của phân thức $\\dfrac{x+1}{x-3}$ là:", opts: ["$x \\neq 3$", "$x \\neq -1$", "$x \\neq -3$", "$x = 3$"], ans: 0, exp: "Mẫu thức $x - 3 \\neq 0 \\Leftrightarrow x \\neq 3$." },
      { q: "Giá trị của phân thức $\\dfrac{x^2 - 1}{x + 2}$ tại $x = 3$ là:", opts: ["$\\frac{8}{5}$", "$\\frac{5}{8}$", "$2$", "$0$"], ans: 0, exp: "Thay $x = 3$: $\\frac{3^2 - 1}{3 + 2} = \\frac{8}{5}$." },
      { q: "Phân thức nào bằng phân thức $\\dfrac{x}{2}$?", opts: ["$\\dfrac{x^2}{2x}$ ($x \\neq 0$)", "$\\dfrac{x+1}{3}$", "$\\dfrac{2}{x}$", "$\\dfrac{x^2}{4}$"], ans: 0, exp: "$x \\cdot 2x = 2 \\cdot x^2 = 2x^2$." }
    ]
  },
  {
    id: "b22", chapter: 6, title: "Bài 22. Tính chất cơ bản của phân thức", simType: "rational",
    narration: "Bài 22: Tính chất cơ bản của phân thức đại số. Nếu nhân cả tử và mẫu của một phân thức với cùng một đa thức khác đa thức 0, ta được phân thức mới bằng phân thức đã cho. Tương tự, nếu chia cả tử và mẫu cho một nhân tử chung, ta rút gọn được phân thức.",
    theory: [
      { title: "1. Tính chất cơ bản", body: "• $\\dfrac{A}{B} = \\dfrac{A \\cdot M}{B \\cdot M}$ ($M \\neq 0$)<br>• $\\dfrac{A}{B} = \\dfrac{A : N}{B : N}$ ($N$ là nhân tử chung)" },
      { title: "2. Quy tắc đổi dấu & Rút gọn", body: "$\\dfrac{A}{B} = \\dfrac{-A}{-B}$. Để rút gọn: phân tích tử và mẫu thành nhân tử rồi chia cho nhân tử chung." }
    ],
    quizzes: [
      { q: "Rút gọn phân thức $\\dfrac{6x^2y}{8xy^2}$ ta được:", opts: ["$\\dfrac{3x}{4y}$", "$\\dfrac{3y}{4x}$", "$\\dfrac{6x}{8y}$", "$\\dfrac{3x^2}{4y^2}$"], ans: 0, exp: "Chia cả tử và mẫu cho $2xy$: $\\frac{3x}{4y}$." },
      { q: "Mẫu thức chung của $\\dfrac{1}{x-2}$ và $\\dfrac{3}{x+2}$ là:", opts: ["$(x-2)(x+2)$", "$x-2$", "$x+2$", "$2x$"], ans: 0, exp: "Hai mẫu không có nhân tử chung nên MTC là $(x-2)(x+2)$." },
      { q: "Rút gọn $\\dfrac{x^2 - 9}{x - 3}$ ($x \\neq 3$) được:", opts: ["$x + 3$", "$x - 3$", "$x + 9$", "$3$"], ans: 0, exp: "$\\frac{(x-3)(x+3)}{x-3} = x + 3$." }
    ]
  },
  {
    id: "b23", chapter: 6, title: "Bài 23. Phép cộng & phép trừ phân thức", simType: "rationalOps",
    narration: "Bài 23: Phép cộng và phép trừ phân thức đại số. Muốn cộng hai phân thức cùng mẫu, ta cộng các tử thức và giữ nguyên mẫu thức. Nếu khác mẫu, ta quy đồng mẫu thức rồi đưa về cùng mẫu. Phép trừ phân thức thực chất là cộng với phân thức đối.",
    theory: [
      { title: "1. Cộng, trừ cùng mẫu", body: "$\\dfrac{A}{M} \\pm \\dfrac{B}{M} = \\dfrac{A \\pm B}{M}$." },
      { title: "2. Cộng, trừ khác mẫu", body: "Bước 1: Quy đồng mẫu thức.<br>Bước 2: Cộng, trừ các phân thức cùng mẫu vừa tìm được rồi rút gọn." }
    ],
    quizzes: [
      { q: "Kết quả của $\\dfrac{2x}{5} + \\dfrac{3x}{5}$ là:", opts: ["$x$", "$5x$", "$\\dfrac{x}{5}$", "$\\dfrac{6x^2}{25}$"], ans: 0, exp: "$\\frac{2x + 3x}{5} = \\frac{5x}{5} = x$." },
      { q: "Phân thức đối của $\\dfrac{x - 1}{x + 2}$ là:", opts: ["$\\dfrac{1 - x}{x + 2}$", "$\\dfrac{x + 1}{x - 2}$", "$\\dfrac{x - 1}{x - 2}$", "$\\dfrac{1 - x}{-x - 2}$"], ans: 0, exp: "$-\\frac{x-1}{x+2} = \\frac{1-x}{x+2}$." },
      { q: "Kết quả của $\\dfrac{1}{x} - \\dfrac{1}{x+1}$ là:", opts: ["$\\dfrac{1}{x(x+1)}$", "$\\dfrac{2x+1}{x(x+1)}$", "$0$", "$\\dfrac{-1}{x(x+1)}$"], ans: 0, exp: "$\\frac{x+1 - x}{x(x+1)} = \\frac{1}{x(x+1)}$." }
    ]
  },
  {
    id: "b24", chapter: 6, title: "Bài 24. Phép nhân & phép chia phân thức", simType: "rationalOps",
    narration: "Bài 24: Phép nhân và phép chia phân thức đại số. Muốn nhân hai phân thức, ta nhân các tử thức với nhau và nhân các mẫu thức với nhau. Muốn chia phân thức A phần B cho phân thức C phần D khác 0, ta nhân A phần B với phân thức nghịch đảo D phần C.",
    theory: [
      { title: "1. Phép nhân phân thức", body: "$\\dfrac{A}{B} \\cdot \\dfrac{C}{D} = \\dfrac{A \\cdot C}{B \\cdot D}$." },
      { title: "2. Phép chia phân thức", body: "$\\dfrac{A}{B} : \\dfrac{C}{D} = \\dfrac{A}{B} \\cdot \\dfrac{D}{C}$ (với $\\dfrac{C}{D} \\neq 0$)." }
    ],
    quizzes: [
      { q: "Kết quả của $\\dfrac{x}{y} \\cdot \\dfrac{y^2}{x^2}$ là:", opts: ["$\\dfrac{y}{x}$", "$\\dfrac{x}{y}$", "$xy$", "$1$"], ans: 0, exp: "Rút gọn $xy$: $\\frac{xy^2}{yx^2} = \\frac{y}{x}$." },
      { q: "Phân thức nghịch đảo của $\\dfrac{x - 2}{x + 5}$ là:", opts: ["$\\dfrac{x + 5}{x - 2}$", "$-\\dfrac{x - 2}{x + 5}$", "$\\dfrac{2 - x}{x + 5}$", "$1$"], ans: 0, exp: "Đảo ngược tử và mẫu được $\\frac{x+5}{x-2}$." },
      { q: "Kết quả của $\\dfrac{3x}{4} : \\dfrac{6x}{8}$ là:", opts: ["$1$", "$\\frac{1}{2}$", "$2$", "$\\frac{9x^2}{16}$"], ans: 0, exp: "$\\frac{3x}{4} \\cdot \\frac{8}{6x} = \\frac{24x}{24x} = 1$." }
    ]
  },
  {
    id: "b25", chapter: 7, title: "Bài 25. Phương trình bậc nhất một ẩn", simType: "linearEq",
    narration: "Bài 25: Phương trình bậc nhất một ẩn có dạng a x cộng b bằng 0, với a khác 0. Phương trình luôn có nghiệm duy nhất x bằng trừ b trên a. Trên mô hình cân thăng bằng, việc chuyển vế đổi dấu tương đương với việc thêm hoặc bớt cùng một lượng ở cả hai đĩa cân.",
    theory: [
      { title: "1. Định nghĩa & Nghiệm", body: "Phương trình dạng $ax + b = 0$ ($a \\neq 0$) có nghiệm duy nhất $x = -\\dfrac{b}{a}$." },
      { title: "2. Hai quy tắc biến đổi tương đương", body: "• <b>Quy tắc chuyển vế:</b> Chuyển một hạng tử từ vế này sang vế kia thì phải đổi dấu hạng tử đó.<br>• <b>Quy tắc nhân (chia):</b> Nhân hoặc chia cả hai vế với cùng một số khác $0$." }
    ],
    quizzes: [
      { q: "Nghiệm của phương trình $3x - 12 = 0$ là:", opts: ["$x = 4$", "$x = -4$", "$x = 3$", "$x = 9$"], ans: 0, exp: "$3x = 12 \\Leftrightarrow x = 4$." },
      { q: "Phương trình nào sau đây là phương trình bậc nhất một ẩn?", opts: ["$2x + 5 = 0$", "$0x + 3 = 0$", "$x^2 - 1 = 0$", "$\\frac{1}{x} + 2 = 0$"], ans: 0, exp: "Có dạng $ax + b = 0$ với $a = 2 \\neq 0$." },
      { q: "Giải phương trình $5x - 3 = 2x + 9$ ta được:", opts: ["$x = 4$", "$x = 2$", "$x = 3$", "$x = 6$"], ans: 0, exp: "$5x - 2x = 9 + 3 \\Leftrightarrow 3x = 12 \\Leftrightarrow x = 4$." }
    ]
  },
  {
    id: "b26", chapter: 7, title: "Bài 26. Giải bài toán bằng cách lập PT", simType: "wordEq8",
    narration: "Bài 26: Giải bài toán bằng cách lập phương trình bậc nhất. Quy trình gồm 3 bước: Chọn ẩn và đặt điều kiện cho ẩn, biểu diễn các đại lượng chưa biết rồi lập phương trình, giải phương trình và đối chiếu điều kiện để kết luận.",
    theory: [
      { title: "Quy trình 3 bước", body: "1. <b>Lập phương trình:</b> Chọn ẩn, đặt ĐK; biểu diễn đại lượng qua ẩn; lập PT.<br>2. <b>Giải phương trình</b> vừa lập.<br>3. <b>Kiểm tra điều kiện & Kết luận.</b>" }
    ],
    quizzes: [
      { q: "Một số tự nhiên có hai chữ số, biết tổng hai chữ số bằng 10. Nếu chữ số hàng chục là $x$, chữ số hàng đơn vị là:", opts: ["$10 - x$", "$x - 10$", "$10x$", "$x + 10$"], ans: 0, exp: "Tổng hai chữ số là $10$ nên chữ số còn lại là $10 - x$." },
      { q: "Chu vi hình chữ nhật là $36\\text{ cm}$, chiều dài hơn chiều rộng $4\\text{ cm}$. Chiều rộng là:", opts: ["$7\\text{ cm}$", "$11\\text{ cm}$", "$8\\text{ cm}$", "$9\\text{ cm}$"], ans: 0, exp: "Nửa chu vi $18$: $x + (x+4) = 18 \\Rightarrow 2x = 14 \\Rightarrow x = 7\\text{ cm}$." },
      { q: "Một người đi bộ với vận tốc $5\\text{ km/h}$ trong $t$ giờ được $15\\text{ km}$. Phương trình là:", opts: ["$5t = 15$", "$t + 5 = 15$", "$\\frac{t}{5} = 15$", "$15t = 5$"], ans: 0, exp: "Quãng đường $S = v \\cdot t \\Rightarrow 5t = 15$." }
    ]
  },
  {
    id: "b27", chapter: 7, title: "Bài 27. Khái niệm hàm số & Đồ thị", simType: "funcGraph",
    narration: "Bài 27: Khái niệm hàm số và đồ thị. Nếu đại lượng y phụ thuộc vào đại lượng thay đổi x sao cho với mỗi giá trị của x ta luôn xác định được chỉ một giá trị tương ứng của y thì y được gọi là hàm số của x. Trên mặt phẳng tọa độ Oxy, mỗi điểm M được xác định bởi cặp số hoành độ x và tung độ y.",
    theory: [
      { title: "1. Khái niệm Hàm số", body: "Với mỗi giá trị của $x$ cho duy nhất một giá trị $y$, ta nói $y$ là hàm số của biến số $x$, viết $y = f(x)$." },
      { title: "2. Mặt phẳng tọa độ $Oxy$", body: "Trục ngang $Ox$ là trục hoành, trục dọc $Oy$ là trục tung. Điểm $M(x_0; y_0)$ có hoành độ $x_0$, tung độ $y_0$." }
    ],
    quizzes: [
      { q: "Cho hàm số $y = f(x) = 2x - 3$. Giá trị $f(4)$ bằng:", opts: ["$5$", "$11$", "$-5$", "$1$"], ans: 0, exp: "$f(4) = 2\\cdot 4 - 3 = 5$." },
      { q: "Điểm $M(-2; 3)$ nằm ở góc phần tư thứ mấy?", opts: ["Thứ II", "Thứ I", "Thứ III", "Thứ IV"], ans: 0, exp: "$x < 0, y > 0$ nên nằm ở góc phần tư thứ II." },
      { q: "Điểm nằm trên trục hoành $Ox$ có tung độ bằng:", opts: ["$0$", "$1$", "$-1$", "Tùy ý"], ans: 0, exp: "Mọi điểm trên $Ox$ đều có dạng $(x; 0)$." }
    ]
  },
  {
    id: "b28", chapter: 7, title: "Bài 28. Hàm số bậc nhất & Đồ thị", simType: "linearFunc",
    narration: "Bài 28: Hàm số bậc nhất có dạng y bằng a x cộng b, với a khác 0. Đồ thị của hàm số bậc nhất là một đường thẳng cắt trục tung tại điểm có tung độ bằng b. Khi hệ số a dương, đường thẳng đi lên từ trái sang phải. Khi a âm, đường thẳng đi xuống.",
    theory: [
      { title: "1. Định nghĩa", body: "Hàm số bậc nhất có dạng $y = ax + b$ ($a \\neq 0$)." },
      { title: "2. Đồ thị hàm số $y = ax + b$", body: "Là một <b>đường thẳng</b> đi qua 2 điểm: $A(0; b)$ trên $Oy$ và $B(-\\frac{b}{a}; 0)$ trên $Ox$." }
    ],
    quizzes: [
      { q: "Hàm số nào là hàm số bậc nhất?", opts: ["$y = -3x + 2$", "$y = 2x^2 + 1$", "$y = 0x + 5$", "$y = \\frac{3}{x}$"], ans: 0, exp: "Dạng $y = ax + b$ với $a = -3 \\neq 0$." },
      { q: "Đồ thị $y = 2x - 4$ cắt trục tung $Oy$ tại điểm có tọa độ:", opts: ["$(0; -4)$", "$(-4; 0)$", "$(2; 0)$", "$(0; 2)$"], ans: 0, exp: "Cho $x = 0 \\Rightarrow y = -4$." },
      { q: "Đồ thị $y = 2x - 4$ cắt trục hoành $Ox$ tại điểm:", opts: ["$(2; 0)$", "$(-2; 0)$", "$(0; -4)$", "$(4; 0)$"], ans: 0, exp: "Cho $y = 0 \\Rightarrow 2x - 4 = 0 \\Rightarrow x = 2$." }
    ]
  },
  {
    id: "b29", chapter: 7, title: "Bài 29. Hệ số góc của đường thẳng", simType: "slope",
    narration: "Bài 29: Hệ số góc của đường thẳng y bằng a x cộng b. Hệ số a được gọi là hệ số góc, quyết định độ dốc của đường thẳng so với trục hoành Ox. Hai đường thẳng có cùng hệ số góc a và khác tung độ gốc b thì song song với nhau. Nếu hệ số góc khác nhau thì chúng cắt nhau.",
    theory: [
      { title: "1. Hệ số góc $a$", body: "Trong $y = ax + b$ ($a \\neq 0$), $a$ là hệ số góc. Khi $a > 0$ góc tạo với $Ox$ là góc nhọn; khi $a < 0$ là góc tù." },
      { title: "2. Vị trí tương đối hai đường thẳng $(d): y=ax+b$ và $(d'): y=a'x+b'$", body: "• Song song: $a = a'$ và $b \\neq b'$<br>• Trùng nhau: $a = a'$ và $b = b'$<br>• Cắt nhau: $a \\neq a'$" }
    ],
    quizzes: [
      { q: "Hệ số góc của đường thẳng $y = -5x + 3$ là:", opts: ["$-5$", "$3$", "$5$", "$-3$"], ans: 0, exp: "Hệ số đi với $x$ là $a = -5$." },
      { q: "Đường thẳng nào song song với $y = 2x + 1$?", opts: ["$y = 2x - 5$", "$y = -2x + 1$", "$y = 3x + 1$", "$y = 2x + 1$"], ans: 0, exp: "Có cùng $a = 2$ và $b = -5 \\neq 1$." },
      { q: "Hai đường thẳng $y = 3x + 1$ và $y = (m-1)x + 5$ cắt nhau khi:", opts: ["$m \\neq 4$", "$m = 4$", "$m \\neq 1$", "$m = 3$"], ans: 0, exp: "Cắt nhau khi $m - 1 \\neq 3 \\Leftrightarrow m \\neq 4$." }
    ]
  },
  {
    id: "b30", chapter: 8, title: "Bài 30. Kết quả có thể & Kết quả thuận lợi", simType: "prob8",
    narration: "Bài 30: Kết quả có thể và kết quả thuận lợi. Trong một phép thử ngẫu nhiên, các kết quả có thể xảy ra tạo thành tập hợp kết quả có thể. Những kết quả làm cho biến cố E xảy ra gọi là kết quả thuận lợi cho biến cố E.",
    theory: [
      { title: "Khái niệm", body: "• <b>Kết quả có thể:</b> Mọi kết quả có khả năng xảy ra của phép thử.<br>• <b>Kết quả thuận lợi cho biến cố $E$:</b> Các kết quả làm $E$ xảy ra." }
    ],
    quizzes: [
      { q: "Chọn ngẫu nhiên một số trong tập $\\{1, 2, 3, 4, 5, 6\\}$. Số kết quả thuận lợi cho biến cố \"Số chia hết cho 3\" là:", opts: ["$2$", "$3$", "$1$", "$6$"], ans: 0, exp: "Gồm 2 số là $3$ và $6$." },
      { q: "Rút ngẫu nhiên 1 thẻ từ 10 thẻ đánh số 1 đến 10. Số kết quả có thể là:", opts: ["$10$", "$5$", "$9$", "$1$"], ans: 0, exp: "Có 10 kết quả có thể." },
      { q: "Gieo 1 xúc xắc, số kết quả thuận lợi cho biến cố \"Mặt xuất hiện lớn hơn 4\" là:", opts: ["$2$", "$3$", "$4$", "$1$"], ans: 0, exp: "Gồm mặt $5$ và $6$ ($2$ kết quả)." }
    ]
  },
  {
    id: "b31", chapter: 8, title: "Bài 31. Cách tính xác suất bằng tỉ số", simType: "prob8",
    narration: "Bài 31: Cách tính xác suất của biến cố bằng tỉ số. Khi các kết quả có cùng khả năng xảy ra, xác suất của biến cố E bằng tỉ số giữa số kết quả thuận lợi cho E và tổng số kết quả có thể.",
    theory: [
      { title: "Công thức tính xác suất", body: "$P(E) = \\dfrac{\\text{Số kết quả thuận lợi cho } E}{\\text{Tổng số kết quả có thể}}$." }
    ],
    quizzes: [
      { q: "Hộp có 4 bi xanh và 6 bi đỏ. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi xanh là:", opts: ["$0,4$", "$0,6$", "$0,25$", "$0,5$"], ans: 0, exp: "$P = \\frac{4}{4+6} = 0,4$." },
      { q: "Gieo 1 xúc xắc cân đối. Xác suất ra mặt 6 chấm là:", opts: ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"], ans: 0, exp: "Có 1 kết quả thuận lợi trên 6 kết quả." },
      { q: "Biến cố chắc chắn có xác suất bằng:", opts: ["$1$", "$0$", "$0,5$", "$100$"], ans: 0, exp: "Xác suất biến cố chắc chắn luôn bằng $1$." }
    ]
  },
  {
    id: "b32", chapter: 8, title: "Bài 32. Xác suất thực nghiệm & Ứng dụng", simType: "prob8",
    narration: "Bài 32: Mối liên hệ giữa xác suất thực nghiệm và xác suất. Xác suất thực nghiệm của biến cố E trong n lần thử là tỉ số k trên n, với k là số lần E xảy ra. Khi số lần thử n càng lớn, xác suất thực nghiệm càng gần với xác suất lý thuyết.",
    theory: [
      { title: "Xác suất thực nghiệm", body: "Thực hiện phép thử $n$ lần, biến cố $E$ xảy ra $k$ lần $\\Rightarrow$ Xác suất thực nghiệm là $\\dfrac{k}{n}$. Khi $n$ rất lớn thì $\\dfrac{k}{n} \\approx P(E)$." }
    ],
    quizzes: [
      { q: "Tung đồng xu 200 lần, thấy 104 lần mặt Sấp. Xác suất thực nghiệm của mặt Sấp là:", opts: ["$0,52$", "$0,48$", "$0,5$", "$1,04$"], ans: 0, exp: "$\\frac{104}{200} = 0,52$." },
      { q: "Khi số lần thử $n$ tăng lên rất lớn, xác suất thực nghiệm sẽ:", opts: ["Tiến gần tới xác suất lý thuyết", "Luôn bằng 1", "Luôn bằng 0", "Giảm về 0"], ans: 0, exp: "Đây là quy luật số lớn trong xác suất." },
      { q: "Kiểm tra 500 sản phẩm có 10 sản phẩm lỗi. Dự đoán tỉ lệ lỗi của lô hàng là:", opts: ["$2\\%$", "$5\\%$", "$10\\%$", "$1\\%$"], ans: 0, exp: "$\\frac{10}{500} = 0,02 = 2\\%$." }
    ]
  },
  {
    id: "b33", chapter: 9, title: "Bài 33. Hai tam giác đồng dạng", simType: "simTri",
    narration: "Bài 33: Hai tam giác đồng dạng. Tam giác A phẩy B phẩy C phẩy gọi là đồng dạng với tam giác ABC nếu các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ theo tỉ số k, gọi là tỉ số đồng dạng. Định lí: Một đường thẳng cắt hai cạnh của tam giác và song song với cạnh còn lại tạo thành một tam giác mới đồng dạng với tam giác đã cho.",
    theory: [
      { title: "1. Định nghĩa", body: "$\\triangle A'B'C' \\backsim \\triangle ABC$ nếu $\\widehat{A'}=\\widehat{A},\\; \\widehat{B'}=\\widehat{B},\\; \\widehat{C'}=\\widehat{C}$ và $\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC} = \\dfrac{C'A'}{CA} = k$." },
      { title: "2. Định lí (Từ đường thẳng song song)", body: "Nếu một đường thẳng cắt hai cạnh của tam giác và song song với cạnh còn lại thì tạo thành tam giác mới đồng dạng với tam giác đã cho." }
    ],
    quizzes: [
      { q: "Nếu $\\triangle A'B'C' \\backsim \\triangle ABC$ theo tỉ số $k = 2$ thì $\\triangle ABC \\backsim \\triangle A'B'C'$ theo tỉ số:", opts: ["$\\frac{1}{2}$", "$2$", "$4$", "$1$"], ans: 0, exp: "Tỉ số đồng dạng đảo ngược là $\\frac{1}{k} = \\frac{1}{2}$." },
      { q: "Hai tam giác bằng nhau thì đồng dạng với nhau theo tỉ số:", opts: ["$1$", "$0$", "$2$", "Không đồng dạng"], ans: 0, exp: "Các cạnh tương ứng bằng nhau nên $k = 1$." },
      { q: "Cho $\\triangle MNP \\backsim \\triangle DEF$, biết $\\widehat{M} = 50^\\circ, \\widehat{E} = 70^\\circ$. Số đo $\\widehat{P}$ là:", opts: ["$60^\\circ$", "$50^\\circ$", "$70^\\circ$", "$120^\\circ$"], ans: 0, exp: "$\\widehat{N} = \\widehat{E} = 70^\\circ \\Rightarrow \\widehat{P} = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$." }
    ]
  },
  {
    id: "b34", chapter: 9, title: "Bài 34. Ba trường hợp đồng dạng của Δ", simType: "simTri",
    narration: "Bài 34: Ba trường hợp đồng dạng của hai tam giác. Trường hợp 1: Cạnh - Cạnh - Cạnh. Trường hợp 2: Cạnh - Góc - Cạnh. Trường hợp 3: Góc - Góc. Các em hãy thay đổi tỉ số đồng dạng k để quan sát hai tam giác giữ nguyên các góc và tỉ lệ các cạnh nhé.",
    theory: [
      { title: "Ba trường hợp đồng dạng", body: "1. <b>(c.c.c):</b> Ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia.<br>2. <b>(c.g.c):</b> Hai cạnh tỉ lệ và góc xen giữa bằng nhau.<br>3. <b>(g.g):</b> Hai góc của tam giác này lần lượt bằng hai góc của tam giác kia." }
    ],
    quizzes: [
      { q: "Hai tam giác có các cặp cạnh lần lượt tỉ lệ là $(3, 4, 5)$ và $(6, 8, 10)$. Chúng đồng dạng theo trường hợp:", opts: ["c.c.c", "c.g.c", "g.g", "Không đồng dạng"], ans: 0, exp: "$\\frac{3}{6} = \\frac{4}{8} = \\frac{5}{10} = \\frac{1}{2}$ (c.c.c)." },
      { q: "Điều kiện để hai tam giác đồng dạng theo trường hợp (g.g) là:", opts: ["2 cặp góc bằng nhau", "1 cặp góc bằng nhau", "2 cặp cạnh tỉ lệ", "Chu vi bằng nhau"], ans: 0, exp: "Chỉ cần 2 cặp góc tương ứng bằng nhau." },
      { q: "Mọi tam giác đều đều đồng dạng với nhau theo trường hợp:", opts: ["Cả 3 trường hợp đều đúng", "Chỉ g.g", "Chỉ c.c.c", "Không đồng dạng"], ans: 0, exp: "Mỗi góc đều bằng $60^\\circ$ và các cạnh bằng nhau từng tam giác nên thỏa cả 3." }
    ]
  },
  {
    id: "b35", chapter: 9, title: "Bài 35. Định lí Pythagore và ứng dụng", simType: "pythagore",
    narration: "Bài 35: Định lí Pythagore. Trong một tam giác vuông, bình phương độ dài cạnh huyền bằng tổng các bình phương độ dài hai cạnh góc vuông: c bình bằng a bình cộng b bình. Trên hình mô phỏng, diện tích hình vuông dựng trên cạnh huyền luôn bằng tổng diện tích hai hình vuông dựng trên hai cạnh góc vuông.",
    theory: [
      { title: "1. Định lí Pythagore thuận", body: "$\\triangle ABC$ vuông tại $A \\Rightarrow BC^2 = AB^2 + AC^2$." },
      { title: "2. Định lí Pythagore đảo", body: "Nếu một tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác đó là <b>tam giác vuông</b>." }
    ],
    quizzes: [
      { q: "Tam giác vuông có hai cạnh góc vuông $5\\text{ cm}$ và $12\\text{ cm}$. Cạnh huyền bằng:", opts: ["$13\\text{ cm}$", "$17\\text{ cm}$", "$10\\text{ cm}$", "$15\\text{ cm}$"], ans: 0, exp: "$\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ cm}$." },
      { q: "Bộ ba độ dài nào sau đây là 3 cạnh của một tam giác vuông?", opts: ["$6\\text{ cm}, 8\\text{ cm}, 10\\text{ cm}$", "$4\\text{ cm}, 5\\text{ cm}, 6\\text{ cm}$", "$2\\text{ cm}, 3\\text{ cm}, 4\\text{ cm}$", "$5\\text{ cm}, 6\\text{ cm}, 7\\text{ cm}$"], ans: 0, exp: "$6^2 + 8^2 = 36 + 64 = 100 = 10^2$." },
      { q: "Tam giác vuông cân có cạnh góc vuông bằng $a$ thì cạnh huyền bằng:", opts: ["$a\\sqrt{2}$", "$2a$", "$a\\sqrt{3}$", "$a$"], ans: 0, exp: "$\\sqrt{a^2 + a^2} = a\\sqrt{2}$." }
    ]
  },
  {
    id: "b36", chapter: 9, title: "Bài 36. Tam giác vuông đồng dạng", simType: "rightSim",
    narration: "Bài 36: Các trường hợp đồng dạng của hai tam giác vuông. Hai tam giác vuông đồng dạng nếu có một góc nhọn bằng nhau, hoặc hai cạnh góc vuông tỉ lệ, hoặc cạnh huyền và một cạnh góc vuông tỉ lệ. Đặc biệt, tỉ số diện tích của hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng.",
    theory: [
      { title: "1. Trường hợp đồng dạng tam giác vuông", body: "• Có một góc nhọn bằng nhau.<br>• Hai cạnh góc vuông tỉ lệ.<br>• <b>Cạnh huyền – cạnh góc vuông</b> tỉ lệ." },
      { title: "2. Tỉ số đường cao & Diện tích", body: "Nếu $\\triangle A'B'C' \\backsim \\triangle ABC$ theo tỉ số $k$ thì tỉ số đường cao $= k$, tỉ số diện tích $= k^2$." }
    ],
    quizzes: [
      { q: "Hai tam giác đồng dạng theo tỉ số $k = 3$ thì tỉ số diện tích của chúng là:", opts: ["$9$", "$3$", "$6$", "$27$"], ans: 0, exp: "Tỉ số diện tích bằng $k^2 = 3^2 = 9$." },
      { q: "Trong $\\triangle ABC$ vuông tại $A$, kẻ đường cao $AH$. Khẳng định nào đúng?", opts: ["$\\triangle HBA \\backsim \\triangle ABC$", "$\\triangle HBA \\backsim \\triangle ACB$", "$AB = BC$", "$AH = BC$"], ans: 0, exp: "Cùng vuông và chung góc nhọn $B$." },
      { q: "Tam giác vuông thứ nhất có cạnh $(3, 4, 5)$, tam giác vuông thứ hai có cạnh huyền $15$. Chu vi tam giác thứ hai là:", opts: ["$36$", "$12$", "$24$", "$45$"], ans: 0, exp: "Tỉ số $k = 15/5 = 3 \\Rightarrow$ Chu vi $= 3 \\cdot (3+4+5) = 36$." }
    ]
  },
  {
    id: "b37", chapter: 9, title: "Bài 37. Hình đồng dạng", simType: "simShapes",
    narration: "Bài 37: Hình đồng dạng. Hai hình đồng dạng phối cảnh (hay vị tự) có cùng hình dạng nhưng kích thước phóng to hoặc thu nhỏ theo tỉ số k. Trong thực tế, bản đồ, mô hình kiến trúc hay các bức ảnh phóng to đều là những hình đồng dạng.",
    theory: [
      { title: "Khái niệm Hình đồng dạng", body: "Hình $\\mathcal{H}'$ gọi là đồng dạng với hình $\\mathcal{H}$ nếu nó bằng hình phóng to hoặc thu nhỏ của $\\mathcal{H}$ theo tỉ số $k > 0$." }
    ],
    quizzes: [
      { q: "Cặp hình nào sau đây luôn đồng dạng với nhau?", opts: ["Hai hình vuông bất kì", "Hai hình chữ nhật bất kì", "Hai hình thoi bất kì", "Hai tam giác bất kì"], ans: 0, exp: "Mọi hình vuông đều có 4 góc $90^\\circ$ và 4 cạnh bằng nhau nên luôn đồng dạng." },
      { q: "Phóng to một bức ảnh kích thước $4\\text{ cm} \\times 6\\text{ cm}$ theo tỉ số $k = 2,5$ ta được ảnh mới:", opts: ["$10\\text{ cm} \\times 15\\text{ cm}$", "$8\\text{ cm} \\times 12\\text{ cm}$", "$6,5\\text{ cm} \\times 8,5\\text{ cm}$", "$12\\text{ cm} \\times 18\\text{ cm}$"], ans: 0, exp: "$4\\cdot 2,5 = 10\\text{ cm}$ và $6\\cdot 2,5 = 15\\text{ cm}$." },
      { q: "Nếu tỉ số đồng dạng $k = 1$ thì hai hình đó:", opts: ["Bằng nhau", "Chỉ đồng dạng", "Không liên quan", "Có diện tích gấp đôi"], ans: 0, exp: "Khi $k = 1$, kích thước giữ nguyên nên hai hình bằng nhau." }
    ]
  },
  {
    id: "b38", chapter: 10, title: "Bài 38. Hình chóp tam giác đều", simType: "pyramid3",
    narration: "Bài 38: Hình chóp tam giác đều. Đáy của hình chóp tam giác đều là một tam giác đều, các mặt bên là các tam giác cân bằng nhau chung đỉnh. Diện tích xung quanh bằng nửa chu vi đáy nhân với trung đoạn. Thể tích bằng một phần ba diện tích đáy nhân với chiều cao.",
    theory: [
      { title: "Công thức Hình chóp tam giác đều", body: "• Đáy là tam giác đều, mặt bên là các tam giác cân bằng nhau.<br>• $S_{xq} = p \\cdot d$ ($p$: nửa chu vi đáy, $d$: trung đoạn).<br>• $V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$." }
    ],
    quizzes: [
      { q: "Đáy của hình chóp tam giác đều là hình gì?", opts: ["Tam giác đều", "Tam giác vuông", "Tam giác cân", "Hình vuông"], ans: 0, exp: "Đáy là tam giác đều." },
      { q: "Hình chóp tam giác đều có diện tích đáy $12\\text{ cm}^2$, chiều cao $5\\text{ cm}$. Thể tích là:", opts: ["$20\\text{ cm}^3$", "$60\\text{ cm}^3$", "$30\\text{ cm}^3$", "$17\\text{ cm}^3$"], ans: 0, exp: "$V = \\frac{1}{3} \\cdot 12 \\cdot 5 = 20\\text{ cm}^3$." },
      { q: "Hình chóp tam giác đều có cạnh đáy $6\\text{ cm}$, trung đoạn $8\\text{ cm}$. Diện tích xung quanh là:", opts: ["$72\\text{ cm}^2$", "$144\\text{ cm}^2$", "$48\\text{ cm}^2$", "$24\\text{ cm}^2$"], ans: 0, exp: "$p = \\frac{6\\cdot 3}{2} = 9\\text{ cm} \\Rightarrow S_{xq} = 9 \\cdot 8 = 72\\text{ cm}^2$." }
    ]
  },
  {
    id: "b39", chapter: 10, title: "Bài 39. Hình chóp tứ giác đều", simType: "pyramid4",
    narration: "Bài 39: Hình chóp tứ giác đều. Đáy là một hình vuông, bốn mặt bên là bốn tam giác cân bằng nhau. Công thức diện tích xung quanh vẫn là nửa chu vi đáy nhân với trung đoạn, và thể tích bằng một phần ba diện tích đáy nhân với chiều cao. Hãy bấm nút Khai triển để xem 4 mặt bên bung ra quanh hình vuông đáy nhé.",
    theory: [
      { title: "Công thức Hình chóp tứ giác đều", body: "• Đáy là hình vuông cạnh $a$.<br>• $S_{xq} = p \\cdot d = 2a \\cdot d$.<br>• $V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h = \\dfrac{1}{3} a^2 h$." }
    ],
    quizzes: [
      { q: "Đáy của hình chóp tứ giác đều là hình gì?", opts: ["Hình vuông", "Hình chữ nhật", "Hình thoi", "Hình thang cân"], ans: 0, exp: "Đáy là hình vuông." },
      { q: "Hình chóp tứ giác đều có cạnh đáy $4\\text{ cm}$, chiều cao $6\\text{ cm}$. Thể tích là:", opts: ["$32\\text{ cm}^3$", "$96\\text{ cm}^3$", "$24\\text{ cm}^3$", "$48\\text{ cm}^3$"], ans: 0, exp: "$V = \\frac{1}{3} \\cdot 4^2 \\cdot 6 = 32\\text{ cm}^3$." },
      { q: "Một kim tự tháp hình chóp tứ giác đều có bao nhiêu mặt tất cả?", opts: ["$5$ mặt", "$4$ mặt", "$6$ mặt", "$3$ mặt"], ans: 0, exp: "Gồm 1 mặt đáy và 4 mặt bên, tổng cộng $5$ mặt." }
    ]
  }
];
