// Phần B: Năm đề phần chung hoàn chỉnh (Đề số 1–5).
// Mỗi đề 13 câu (12 câu TN × 0,25đ + Câu 13 Đúng/Sai 4 ý × 0,25đ = 4,0 điểm), 20 phút.
window.KHTN9_COMMON = window.KHTN9_COMMON || { meta: {}, figures: {}, units: [], exams: [] };

window.KHTN9_COMMON.exams = [
  {
    id: 'de1',
    num: 1,
    title: 'Đề phần chung số 1',
    time: 20,
    totalPoints: 4,
    mc: [
      {
        n: 1, unit: 1, level: 'B', topic: 'Công và công suất',
        p: 'Đại lượng nào được tính bằng tích của lực và quãng đường dịch chuyển theo hướng của lực?',
        options: ['Moment lực', 'Công suất', 'Áp suất', 'Công cơ học'],
        correct: 3,
        why: 'Công cơ học được tính theo công thức \\(A = F \\cdot s\\), bằng tích độ lớn của lực \\(F\\) và quãng đường \\(s\\) vật dịch chuyển theo hướng của lực. (Moment lực là \\(M = F \\cdot d\\) với \\(d\\) là cánh tay đòn; công suất là \\(\\mathcal{P} = A/t\\); áp suất là \\(p = F/S\\).)'
      },
      {
        n: 2, unit: 2, level: 'H', topic: 'Công và công suất',
        p: 'Nam kéo một thùng hàng bằng lực \\(120\\ \\mathrm{N}\\) đi được \\(10\\ \\mathrm{m}\\) trong \\(30\\ \\mathrm{s}\\); Việt kéo thùng khác bằng lực \\(100\\ \\mathrm{N}\\) đi được \\(15\\ \\mathrm{m}\\) trong \\(50\\ \\mathrm{s}\\) (lực cùng hướng chuyển động). So sánh công suất:',
        options: [
          'của Việt lớn hơn của Nam \\(10\\ \\mathrm{W}\\)',
          'của Nam gấp đôi của Việt',
          'của hai bạn bằng nhau',
          'của Nam lớn hơn của Việt \\(10\\ \\mathrm{W}\\)'
        ],
        correct: 3,
        why: 'Tính công và công suất của từng bạn: Nam thực hiện công \\(A_1 = 120 \\cdot 10 = 1200\\ \\mathrm{J}\\), công suất \\(\\mathcal{P}_1 = \\dfrac{1200}{30} = 40\\ \\mathrm{W}\\). Việt thực hiện công \\(A_2 = 100 \\cdot 15 = 1500\\ \\mathrm{J}\\), công suất \\(\\mathcal{P}_2 = \\dfrac{1500}{50} = 30\\ \\mathrm{W}\\). Vậy công suất của Nam lớn hơn của Việt \\(40 - 30 = 10\\ \\mathrm{W}\\).'
      },
      {
        n: 3, unit: 3, level: 'B', topic: 'Khúc xạ ánh sáng',
        p: 'Khi góc tới bằng \\(0^\\circ\\) thì góc khúc xạ bằng',
        options: ['\\(0^\\circ\\)', '\\(45^\\circ\\)', '\\(60^\\circ\\)', '\\(90^\\circ\\)'],
        correct: 0,
        why: 'Góc tới \\(i = 0^\\circ\\) nghĩa là tia sáng chiếu vuông góc với mặt phân cách (trùng pháp tuyến). Theo \\(n_1 \\sin 0^\\circ = n_2 \\sin r \\Rightarrow \\sin r = 0 \\Rightarrow r = 0^\\circ\\): tia sáng truyền thẳng không bị lệch phương.'
      },
      {
        n: 4, unit: 4, level: 'H', topic: 'Khúc xạ ánh sáng',
        p: 'Ánh sáng truyền trong một loại thủy tinh với tốc độ \\(1{,}9 \\cdot 10^8\\ \\mathrm{m/s}\\). Chiết suất của thủy tinh đó xấp xỉ',
        options: ['\\(0{,}63\\)', '\\(1{,}58\\)', '\\(1{,}90\\)', '\\(5{,}70\\)'],
        correct: 1,
        why: 'Áp dụng công thức chiết suất \\(n = \\dfrac{c}{v} = \\dfrac{3 \\cdot 10^8}{1{,}9 \\cdot 10^8} \\approx 1{,}58\\). (Luôn kiểm tra nhanh: chiết suất môi trường vật chất luôn lớn hơn \\(1\\), loại ngay A.)'
      },
      {
        n: 5, unit: 5, level: 'B', topic: 'Giới thiệu về hợp chất hữu cơ',
        p: 'Hợp chất hữu cơ được phân thành hai loại chính là',
        options: [
          'alkane và alkene',
          'acid hữu cơ và muối carbonate',
          'chất rắn và chất lỏng',
          'hydrocarbon và dẫn xuất của hydrocarbon'
        ],
        correct: 3,
        why: 'Dựa vào thành phần nguyên tố, hợp chất hữu cơ được chia thành hai loại chính: hydrocarbon (phân tử chỉ gồm \\(\\mathrm{C}\\) và \\(\\mathrm{H}\\)) và dẫn xuất của hydrocarbon (ngoài \\(\\mathrm{C, H}\\) còn có nguyên tố khác như \\(\\mathrm{O, N, Cl\\ldots}\\)).'
      },
      {
        n: 6, unit: 6, level: 'H', topic: 'Hydrocarbon',
        p: 'Công thức cấu tạo nào sau đây là của một alkene?',
        options: [
          '\\(\\mathrm{CH_3{-}CH_2{-}CH_3}\\)',
          '\\(\\mathrm{CH_3{-}CH_3}\\)',
          '\\(\\mathrm{CH_2=CH{-}CH_3}\\)',
          '\\(\\mathrm{CH_3{-}CH_2{-}OH}\\)'
        ],
        correct: 2,
        why: 'Alkene là hydrocarbon mạch hở có chứa một liên kết đôi \\(\\mathrm{C=C}\\) trong phân tử. Chỉ \\(\\mathrm{CH_2=CH{-}CH_3}\\) (propene, \\(\\mathrm{C_3H_6}\\)) là alkene. A và B chỉ có liên kết đơn (alkane); D có nhóm \\(\\mathrm{-OH}\\) (alcohol).'
      },
      {
        n: 7, unit: 7, level: 'H', topic: 'Ethylic alcohol',
        p: 'Để đốt cháy hoàn toàn \\(1\\ \\mathrm{mol}\\) ethylic alcohol cần số mol oxygen là',
        options: ['\\(1\\)', '\\(2\\)', '\\(3\\)', '\\(4\\)'],
        correct: 2,
        why: 'Phương trình đốt cháy hoàn toàn ethylic alcohol: \\(\\mathrm{C_2H_5OH + 3\\,O_2 \\xrightarrow{t^\\circ} 2\\,CO_2 + 3\\,H_2O}\\). Kiểm tra số nguyên tử \\(\\mathrm{O}\\): vế phải có \\(2\\cdot 2 + 3 = 7\\); vế trái có \\(1\\) nguyên tử \\(\\mathrm{O}\\) sẵn trong \\(\\mathrm{C_2H_5OH}\\) nên cần thêm \\(6\\) nguyên tử \\(\\mathrm{O}\\), tức \\(3\\ \\mathrm{mol}\\ \\mathrm{O_2}\\).'
      },
      {
        n: 8, unit: 8, level: 'B', topic: 'Acetic acid',
        p: 'Trong sản xuất giấm ăn theo phương pháp lên men, acetic acid được tạo ra trực tiếp từ',
        options: ['ethylene', 'ethylic alcohol', 'đá vôi', 'methane'],
        correct: 1,
        why: 'Giấm ăn được sản xuất bằng cách lên men giấm từ dung dịch ethylic alcohol loãng nhờ vi khuẩn men giấm và oxygen không khí: \\(\\mathrm{C_2H_5OH + O_2 \\xrightarrow{\\text{men giấm}} CH_3COOH + H_2O}\\).'
      },
      {
        n: 9, unit: 9, level: 'B', topic: 'Di truyền và Mendel',
        p: 'Cơ thể có hai allele giống nhau của cùng một gene được gọi là',
        options: ['thể đồng hợp', 'thể lưỡng bội', 'thể đột biến', 'thể dị hợp'],
        correct: 0,
        why: 'Thể đồng hợp là cơ thể mang hai allele giống nhau của cùng một gene (ví dụ \\(AA\\): đồng hợp trội, hoặc \\(aa\\): đồng hợp lặn). Còn mang hai allele khác nhau (\\(Aa\\)) gọi là thể dị hợp.'
      },
      {
        n: 10, unit: 10, level: 'H', topic: 'Di truyền và Mendel',
        p: 'Lai cà chua quả đỏ thuần chủng với quả vàng được \\(F_1\\) toàn quả đỏ. Cho \\(F_1\\) lai lại với cây quả đỏ thuần chủng ban đầu, đời con có kiểu hình',
        options: [
          '\\(100\\%\\) quả đỏ',
          '\\(3\\) quả đỏ : \\(1\\) quả vàng',
          '\\(1\\) quả đỏ : \\(1\\) quả vàng',
          '\\(100\\%\\) quả vàng'
        ],
        correct: 0,
        why: 'Quy ước \\(A\\): quả đỏ (trội), \\(a\\): quả vàng (lặn). \\(P: AA \\times aa \\to F_1: Aa\\) (quả đỏ). Khi cho \\(F_1\\) lai với cây quả đỏ thuần chủng (\\(Aa \\times AA\\)): giao tử là \\((1\\,A : 1\\,a) \\times A\\), đời con có kiểu gene \\(1\\,AA : 1\\,Aa\\), cả hai đều biểu hiện \\(100\\%\\) quả đỏ.'
      },
      {
        n: 11, unit: 11, level: 'B', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Chất nào không phải là sản phẩm của quá trình phiên mã?',
        options: ['rRNA', 'Protein', 'tRNA', 'mRNA'],
        correct: 1,
        why: 'Phiên mã là quá trình tổng hợp các loại phân tử RNA (mRNA, tRNA, rRNA) dựa trên mạch khuôn của gene. Protein là sản phẩm của quá trình DỊCH MÃ, không phải sản phẩm trực tiếp của phiên mã.'
      },
      {
        n: 12, unit: 12, level: 'H', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Một gene có \\(3000\\) nucleotide bị đột biến thay thế một cặp nucleotide. Số nucleotide của gene đột biến là',
        options: ['\\(2998\\)', '\\(2999\\)', '\\(3000\\)', '\\(3002\\)'],
        correct: 2,
        why: 'Đột biến thay thế một cặp nucleotide chỉ thay đổi thành phần cặp đó (ví dụ \\(\\mathrm{A{-}T}\\) thành \\(\\mathrm{G{-}C}\\)) mà không thêm hay bớt nucleotide nào, nên tổng số nucleotide của gene vẫn giữ nguyên là \\(3000\\). (Mất 1 cặp mới còn \\(2998\\); thêm 1 cặp mới thành \\(3002\\).)'
      }
    ],
    tf: {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Đơn vị của moment lực là \\(\\mathrm{N\\cdot m}\\).',
          why: 'ĐÚNG. Moment lực được xác định bởi \\(M = F \\cdot d\\) (lực tính bằng \\(\\mathrm{N}\\), cánh tay đòn tính bằng \\(\\mathrm{m}\\)), nên đơn vị đo là niutơn nhân mét (\\(\\mathrm{N\\cdot m}\\)).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Gỗ nổi trên mặt nước vì khối lượng riêng của gỗ lớn hơn khối lượng riêng của nước.',
          why: 'SAI. Một vật nổi trên mặt chất lỏng khi khối lượng riêng của vật NHỎ HƠN khối lượng riêng của chất lỏng (\\(D_1 < D_2\\)). Nếu lớn hơn thì vật sẽ chìm.'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Hồng cầu có chức năng vận chuyển oxygen.',
          why: 'ĐÚNG. Hồng cầu chứa sắc tố hemoglobin (Hb) có khả năng kết hợp lỏng lẻo với oxygen (và một phần \\(\\mathrm{CO_2}\\)), đảm nhiệm chức năng vận chuyển \\(\\mathrm{O_2}\\) từ phổi đến các tế bào khắp cơ thể.'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Khi trời nóng, mạch máu dưới da co lại để cơ thể tỏa nhiệt nhanh hơn.',
          why: 'SAI. Khi trời nóng, mạch máu dưới da DÃN RA (kèm tăng tiết mồ hôi) để đưa nhiều máu ra sát bề mặt da, giúp cơ thể tỏa nhiệt nhanh hơn. Mạch máu chỉ co lại khi trời lạnh để hạn chế mất nhiệt.'
        }
      ]
    }
  },
  {
    id: 'de2',
    num: 2,
    title: 'Đề phần chung số 2',
    time: 20,
    totalPoints: 4,
    mc: [
      {
        n: 1, unit: 1, level: 'B', topic: 'Công và công suất',
        p: 'Đơn vị \\(\\mathrm{N\\cdot m}\\) (dùng khi tính công) tương đương với đơn vị nào?',
        options: ['\\(\\mathrm{J}\\)', '\\(\\mathrm{Pa}\\)', '\\(\\mathrm{kg}\\)', '\\(\\mathrm{W}\\)'],
        correct: 0,
        why: 'Từ công thức \\(A = F \\cdot s\\), khi \\(F\\) đo bằng \\(\\mathrm{N}\\) và \\(s\\) đo bằng \\(\\mathrm{m}\\) thì \\(1\\ \\mathrm{J} = 1\\ \\mathrm{N\\cdot m}\\). (Lưu ý \\(\\mathrm{Pa} = \\mathrm{N/m^2}\\) là áp suất; \\(\\mathrm{W} = \\mathrm{J/s}\\) là công suất.)'
      },
      {
        n: 2, unit: 2, level: 'H', topic: 'Công và công suất',
        p: 'Một máy bơm có công suất có ích \\(400\\ \\mathrm{W}\\), bơm \\(500\\ \\mathrm{kg}\\) nước lên cao \\(4\\ \\mathrm{m}\\). Lấy \\(P = 10m\\). Thời gian bơm là',
        options: ['\\(5\\ \\mathrm{s}\\)', '\\(50\\ \\mathrm{s}\\)', '\\(80\\ \\mathrm{s}\\)', '\\(500\\ \\mathrm{s}\\)'],
        correct: 1,
        why: 'Trọng lượng nước cần bơm: \\(P = 10m = 10 \\cdot 500 = 5000\\ \\mathrm{N}\\). Công có ích: \\(A = P \\cdot h = 5000 \\cdot 4 = 20\\,000\\ \\mathrm{J}\\). Thời gian bơm: \\(t = \\dfrac{A}{\\mathcal{P}} = \\dfrac{20\\,000}{400} = 50\\ \\mathrm{s}\\).'
      },
      {
        n: 3, unit: 3, level: 'B', topic: 'Khúc xạ ánh sáng',
        p: 'Chiết suất của nước, của thủy tinh so với chân không đều có giá trị',
        options: ['bằng \\(1\\)', 'lớn hơn \\(1\\)', 'nhỏ hơn \\(1\\)', 'bằng \\(0\\)'],
        correct: 1,
        why: 'Ánh sáng truyền nhanh nhất trong chân không (\\(c \\approx 3 \\cdot 10^8\\ \\mathrm{m/s}\\)); trong mọi môi trường vật chất trong suốt như nước hay thủy tinh đều có \\(v < c\\), nên chiết suất tuyệt đối \\(n = \\dfrac{c}{v} > 1\\).'
      },
      {
        n: 4, unit: 4, level: 'H', topic: 'Khúc xạ ánh sáng',
        p: 'Tia sáng truyền từ nước (\\(n = \\dfrac{4}{3}\\)) ra không khí với góc tới \\(20^\\circ\\). Góc khúc xạ xấp xỉ',
        options: ['\\(14{,}9^\\circ\\)', '\\(20{,}0^\\circ\\)', '\\(27{,}1^\\circ\\)', '\\(40{,}0^\\circ\\)'],
        correct: 2,
        why: 'Áp dụng \\(n_1 \\sin i = n_2 \\sin r\\) với \\(n_1 = \\dfrac{4}{3},\\ n_2 \\approx 1\\): \\(\\sin r = \\dfrac{4}{3}\\sin 20^\\circ \\approx \\dfrac{4}{3} \\cdot 0{,}3420 \\approx 0{,}456 \\Rightarrow r \\approx 27{,}1^\\circ\\). (Kiểm tra nhanh: đi từ nước ra không khí nên \\(r > i = 20^\\circ\\), loại ngay A và B.)'
      },
      {
        n: 5, unit: 5, level: 'B', topic: 'Giới thiệu về hợp chất hữu cơ',
        p: 'Hợp chất có công thức phân tử \\(\\mathrm{C_2H_6O}\\) thuộc loại',
        options: [
          'hợp chất vô cơ',
          'hydrocarbon',
          'đơn chất',
          'dẫn xuất của hydrocarbon'
        ],
        correct: 3,
        why: 'Phân tử \\(\\mathrm{C_2H_6O}\\) là hợp chất hữu cơ mà ngoài hai nguyên tố \\(\\mathrm{C}\\) và \\(\\mathrm{H}\\) còn chứa thêm nguyên tố \\(\\mathrm{O}\\), nên thuộc loại dẫn xuất của hydrocarbon.'
      },
      {
        n: 6, unit: 6, level: 'H', topic: 'Hydrocarbon',
        p: 'Đốt cháy hoàn toàn \\(1\\ \\mathrm{mol}\\) ethane và \\(1\\ \\mathrm{mol}\\) ethylene. So sánh sản phẩm:',
        options: [
          'số mol \\(\\mathrm{CO_2}\\) bằng nhau, ethane cho nhiều \\(\\mathrm{H_2O}\\) hơn',
          'số mol \\(\\mathrm{CO_2}\\) bằng nhau, ethylene cho nhiều \\(\\mathrm{H_2O}\\) hơn',
          'ethane cho nhiều \\(\\mathrm{CO_2}\\) hơn, số mol \\(\\mathrm{H_2O}\\) bằng nhau',
          'số mol \\(\\mathrm{CO_2}\\) và số mol \\(\\mathrm{H_2O}\\) đều bằng nhau'
        ],
        correct: 0,
        why: 'Ethane là \\(\\mathrm{C_2H_6}\\) và ethylene là \\(\\mathrm{C_2H_4}\\). Cả hai đều có \\(2\\) nguyên tử \\(\\mathrm{C}\\) nên \\(1\\ \\mathrm{mol}\\) mỗi chất đều sinh \\(2\\ \\mathrm{mol}\\ \\mathrm{CO_2}\\). Tuy nhiên \\(\\mathrm{C_2H_6}\\) có \\(6\\ \\mathrm{H}\\) sinh \\(3\\ \\mathrm{mol}\\ \\mathrm{H_2O}\\), nhiều hơn \\(\\mathrm{C_2H_4}\\) (có \\(4\\ \\mathrm{H}\\), chỉ sinh \\(2\\ \\mathrm{mol}\\ \\mathrm{H_2O}\\)).'
      },
      {
        n: 7, unit: 7, level: 'H', topic: 'Ethylic alcohol',
        p: 'Tuyệt đối không uống rượu pha từ cồn công nghiệp, chủ yếu vì trong đó có thể lẫn',
        options: [
          'nhiều đường glucose gây béo phì',
          'nhiều nước nên làm loãng dạ dày',
          'methylic alcohol, chất độc gây mù mắt, tử vong',
          'acetic acid làm rượu có vị chua'
        ],
        correct: 2,
        why: 'Cồn công nghiệp thường chứa hoặc bị pha lẫn methylic alcohol (methanol, \\(\\mathrm{CH_3OH}\\)) — chất cực độc chuyển hóa trong cơ thể thành formic acid gây tổn thương thần kinh thị giác (mù mắt), nhiễm toan chuyển hóa và tử vong.'
      },
      {
        n: 8, unit: 8, level: 'B', topic: 'Acetic acid',
        p: 'Muối tạo thành khi acetic acid tác dụng với base có tên gọi chung là muối',
        options: ['acetate', 'chloride', 'sulfate', 'carbonate'],
        correct: 0,
        why: 'Acetic acid (\\(\\mathrm{CH_3COOH}\\)) tạo ra gốc acid \\(\\mathrm{CH_3COO-}\\) gọi là gốc acetate, nên muối sinh ra khi phản ứng với base (ví dụ \\(\\mathrm{CH_3COONa}\\), \\(\\mathrm{(CH_3COO)_2Ca}\\)) có tên chung là muối acetate.'
      },
      {
        n: 9, unit: 9, level: 'B', topic: 'Di truyền và Mendel',
        p: 'Cặp tính trạng tương phản là hai trạng thái biểu hiện',
        options: [
          'chỉ xuất hiện ở đời con lai',
          'trái ngược nhau của cùng một loại tính trạng',
          'giống nhau của cùng một loại tính trạng',
          'của hai loại tính trạng khác nhau'
        ],
        correct: 1,
        why: 'Cặp tính trạng tương phản là hai trạng thái biểu hiện trái ngược nhau của CÙNG MỘT loại tính trạng (ví dụ: ở tính trạng chiều cao thân có thân cao và thân thấp; ở tính trạng hình dạng hạt có hạt trơn và hạt nhăn).'
      },
      {
        n: 10, unit: 10, level: 'H', topic: 'Di truyền và Mendel',
        p: 'Ở người, tóc xoăn (\\(A\\)) trội hoàn toàn so với tóc thẳng (\\(a\\)). Bố tóc thẳng, mẹ tóc xoăn, sinh được một người con tóc thẳng. Kiểu gene của mẹ là',
        options: ['\\(aa\\)', '\\(AA\\) hoặc \\(Aa\\)', '\\(AA\\)', '\\(Aa\\)'],
        correct: 3,
        why: 'Con tóc thẳng mang tính trạng lặn nên có kiểu gene \\(aa\\), nhận một allele \\(a\\) từ bố (\\(aa\\)) và một allele \\(a\\) từ mẹ. Vì mẹ tóc xoăn (biểu hiện tính trạng trội, phải có allele \\(A\\)) và cũng mang allele \\(a\\), nên kiểu gene chắc chắn của mẹ là \\(Aa\\).'
      },
      {
        n: 11, unit: 11, level: 'B', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Dạng đột biến nào làm cho gene dài thêm?',
        options: [
          'Mất một cặp nucleotide',
          'Thay thế một cặp \\(\\mathrm{A{-}T}\\) bằng một cặp \\(\\mathrm{G{-}C}\\)',
          'Thêm một cặp nucleotide',
          'Thay thế một cặp \\(\\mathrm{A{-}T}\\) bằng một cặp \\(\\mathrm{T{-}A}\\)'
        ],
        correct: 2,
        why: 'Mỗi cặp nucleotide chiếm chiều dài \\(3{,}4\\ \\text{\\AA}\\) dọc theo phân tử DNA. Do đó đột biến thêm một cặp nucleotide làm tăng số cặp nucleotide khiến gene dài thêm; mất cặp làm ngắn đi; còn thay thế cặp giữ nguyên chiều dài.'
      },
      {
        n: 12, unit: 12, level: 'H', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Bộ nhiễm sắc thể \\(2n\\) của loài sinh sản hữu tính được giữ ổn định qua các thế hệ là nhờ',
        options: [
          'đột biến gene bù lại số nhiễm sắc thể bị mất',
          'giảm phân tạo giao tử \\(2n\\), thụ tinh tạo bộ \\(4n\\)',
          'phiên mã tạo ra các nhiễm sắc thể mới',
          'giảm phân tạo giao tử \\(n\\), thụ tinh khôi phục bộ \\(2n\\)'
        ],
        correct: 3,
        why: 'Nhờ quá trình giảm phân tạo giao tử mang bộ đơn bội (\\(n\\)) giảm đi một nửa, rồi quá trình thụ tinh kết hợp giao tử đực (\\(n\\)) và giao tử cái (\\(n\\)) khôi phục lại bộ lưỡng bội (\\(2n\\)) trong hợp tử, nên bộ NST đặc trưng của loài được duy trì ổn định qua các thế hệ (kết hợp nguyên phân duy trì \\(2n\\) trong cơ thể).'
      }
    ],
    tf: {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: true,
          text: 'Ô tô chạy với tốc độ \\(36\\ \\mathrm{km/h}\\) nhanh hơn vận động viên chạy với tốc độ \\(9\\ \\mathrm{m/s}\\).',
          why: 'ĐÚNG. Đổi về cùng đơn vị \\(\\mathrm{m/s}\\): \\(36\\ \\mathrm{km/h} = \\dfrac{36}{3{,}6}\\ \\mathrm{m/s} = 10\\ \\mathrm{m/s}\\). Vì \\(10\\ \\mathrm{m/s} > 9\\ \\mathrm{m/s}\\) nên ô tô chạy nhanh hơn vận động viên.'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Dung dịch có \\(\\mathrm{pH} = 7\\) là môi trường trung tính.',
          why: 'ĐÚNG. Trên thang pH (từ \\(1\\) đến \\(14\\)): \\(\\mathrm{pH} < 7\\) là môi trường acid, \\(\\mathrm{pH} = 7\\) là môi trường trung tính (như nước tinh khiết), \\(\\mathrm{pH} > 7\\) là môi trường base (kiềm).'
        },
        {
          key: 'c', level: 'H', answer: false,
          text: 'Đun đường đến khi cháy đen là biến đổi vật lí.',
          why: 'SAI. Đun nóng đường saccharose (\\(\\mathrm{C_{12}H_{22}O_{11}}\\)) đến khi cháy đen làm đường bị phân hủy tạo ra các chất mới là than (carbon màu đen) và hơi nước, nên đây là BIẾN ĐỔI HÓA HỌC.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Ở người, chất dinh dưỡng được hấp thụ chủ yếu ở ruột non.',
          why: 'ĐÚNG. Ruột non rất dài, lớp niêm mạc có nhiều nếp gấp với hàng triệu lông ruột và vi nhung mao cùng mạng lưới mao mạch máu/bạch huyết dày đặc, nên là nơi hấp thụ chủ yếu các chất dinh dưỡng.'
        }
      ]
    }
  },
  {
    id: 'de3',
    num: 3,
    title: 'Đề phần chung số 3',
    time: 20,
    totalPoints: 4,
    mc: [
      {
        n: 1, unit: 1, level: 'B', topic: 'Công và công suất',
        p: 'Một lực thực hiện công cơ học khi',
        options: [
          'lực có độ lớn đủ lớn, không cần vật dịch chuyển',
          'lực làm vật dịch chuyển theo hướng không vuông góc với lực',
          'vật chuyển động đều mà không chịu lực kéo nào',
          'lực tác dụng lên vật nhưng vật vẫn đứng yên'
        ],
        correct: 1,
        why: 'Điều kiện để có công cơ học là đồng thời có lực tác dụng lên vật và lực đó làm vật dịch chuyển theo hướng không vuông góc với phương của lực (vì nếu vuông góc hoặc vật đứng yên thì \\(A = 0\\)).'
      },
      {
        n: 2, unit: 2, level: 'H', topic: 'Công và công suất',
        p: 'Đồ thị bên dưới biểu diễn công \\(A\\) theo thời gian \\(t\\) của hai máy (1) và (2). Kết luận đúng là',
        fig: 'de3-c2',
        options: [
          'công suất của hai máy bằng nhau',
          'công suất của máy (1) lớn hơn',
          'công suất của máy (2) lớn hơn',
          'chưa đủ dữ kiện để so sánh'
        ],
        correct: 1,
        why: 'Công suất \\(\\mathcal{P} = \\dfrac{A}{t}\\) chính là độ dốc của đồ thị \\(A(t)\\). Chọn cùng một mốc thời gian \\(t\\) trên trục hoành rồi gióng thẳng đứng lên hai đường thẳng, ta thấy công \\(A_1\\) của máy (1) lớn hơn công \\(A_2\\) của máy (2). Vậy công suất của máy (1) lớn hơn.'
      },
      {
        n: 3, unit: 3, level: 'B', topic: 'Khúc xạ ánh sáng',
        p: 'Hiện tượng khúc xạ ánh sáng xảy ra tại',
        options: [
          'mọi điểm trong một môi trường đồng nhất',
          'mặt của một vật chắn sáng',
          'nơi đặt nguồn sáng',
          'mặt phân cách giữa hai môi trường trong suốt'
        ],
        correct: 3,
        why: 'Trong một môi trường trong suốt và đồng nhất, ánh sáng truyền thẳng. Sự gãy khúc (khúc xạ) chỉ xảy ra ngay tại mặt phân cách giữa hai môi trường trong suốt có chiết suất khác nhau.'
      },
      {
        n: 4, unit: 4, level: 'H', topic: 'Khúc xạ ánh sáng',
        p: 'Chiếu tia sáng từ không khí vào một chất lỏng với góc tới \\(53^\\circ\\) thì góc khúc xạ là \\(37^\\circ\\). Chất lỏng đó có thể là',
        options: [
          'nước (\\(n = 1{,}33\\))',
          'glycerol (\\(n = 1{,}47\\))',
          'benzene (\\(n = 1{,}50\\))',
          'carbon disulfide (\\(n = 1{,}63\\))'
        ],
        correct: 0,
        why: 'Áp dụng định luật khúc xạ ánh sáng: \\(n = \\dfrac{\\sin i}{\\sin r} = \\dfrac{\\sin 53^\\circ}{\\sin 37^\\circ} \\approx \\dfrac{0{,}7986}{0{,}6018} \\approx 1{,}33\\). Đối chiếu với bảng giá trị, chất lỏng đó là nước.'
      },
      {
        n: 5, unit: 5, level: 'B', topic: 'Giới thiệu về hợp chất hữu cơ',
        p: 'Trong phân tử \\(\\mathrm{CH_3{-}CH_2{-}OH}\\), nhóm \\(\\mathrm{-OH}\\) liên kết trực tiếp với nguyên tử',
        options: ['hydrogen', 'carbon', 'nitrogen', 'oxygen khác'],
        correct: 1,
        why: 'Quan sát công thức cấu tạo \\(\\mathrm{CH_3{-}CH_2{-}OH}\\): nhóm \\(\\mathrm{-OH}\\) (qua nguyên tử \\(\\mathrm{O}\\) hóa trị II) gắn trực tiếp với nguyên tử carbon của nhóm \\(\\mathrm{-CH_2-}\\).'
      },
      {
        n: 6, unit: 6, level: 'H', topic: 'Hydrocarbon',
        p: 'Có ba bình đựng riêng các khí \\(\\mathrm{CH_4}\\), \\(\\mathrm{C_2H_4}\\), \\(\\mathrm{CO_2}\\). Có thể nhận biết cả ba khí bằng',
        options: [
          'quỳ tím khô và nước cất',
          'dung dịch \\(\\mathrm{NaCl}\\) và nước cất',
          'nước vôi trong và nước bromine',
          'chỉ một mình nước bromine'
        ],
        correct: 2,
        why: 'Dẫn lần lượt 3 khí qua nước vôi trong \\(\\mathrm{Ca(OH)_2}\\): khí làm vẩn đục nước vôi trong là \\(\\mathrm{CO_2}\\). Dẫn hai khí còn lại qua nước bromine màu vàng cam: khí làm mất màu nước bromine là \\(\\mathrm{C_2H_4}\\) (có liên kết đôi); khí không có hiện tượng gì là \\(\\mathrm{CH_4}\\).'
      },
      {
        n: 7, unit: 7, level: 'H', topic: 'Ethylic alcohol',
        p: 'Thực hiện ba thí nghiệm với ethylic alcohol: (1) cho tác dụng với \\(\\mathrm{Na}\\); (2) cho tác dụng với \\(\\mathrm{CaCO_3}\\); (3) đốt trong không khí. Số thí nghiệm có phản ứng hóa học là',
        options: ['\\(0\\)', '\\(1\\)', '\\(2\\)', '\\(3\\)'],
        correct: 2,
        why: 'Xét từng thí nghiệm: (1) tác dụng với \\(\\mathrm{Na}\\) tạo \\(\\mathrm{C_2H_5ONa}\\) và khí \\(\\mathrm{H_2}\\) (có phản ứng); (2) ethylic alcohol không có tính acid nên không phản ứng với \\(\\mathrm{CaCO_3}\\) (chỉ acetic acid mới phản ứng); (3) cháy trong không khí tạo \\(\\mathrm{CO_2}\\) và \\(\\mathrm{H_2O}\\) (có phản ứng). Vậy có \\(2\\) thí nghiệm xảy ra phản ứng.'
      },
      {
        n: 8, unit: 8, level: 'B', topic: 'Acetic acid',
        p: 'Phản ứng giữa acetic acid và \\(\\mathrm{NaOH}\\) thuộc loại phản ứng',
        options: ['cháy', 'trùng hợp', 'lên men', 'trung hòa'],
        correct: 3,
        why: 'Phản ứng \\(\\mathrm{CH_3COOH + NaOH \\longrightarrow CH_3COONa + H_2O}\\) xảy ra giữa acid và base tạo ra muối và nước, thuộc loại phản ứng trung hòa.'
      },
      {
        n: 9, unit: 9, level: 'B', topic: 'Di truyền và Mendel',
        p: 'Trong thí nghiệm lai một cặp tính trạng, để thu được \\(F_2\\), Mendel đã cho',
        options: [
          'các cây \\(F_1\\) tự thụ phấn',
          'hai cây \\(P\\) lai với nhau thêm một lần',
          'cây \\(F_1\\) lai với cây \\(P\\) mang tính trạng lặn',
          'cây \\(F_1\\) lai với một loài khác'
        ],
        correct: 0,
        why: 'Sau khi lai \\(P\\) thuần chủng tương phản (\\(AA \\times aa\\)) thu được \\(F_1\\) đồng nhất (\\(Aa\\)), Mendel cho các cây \\(F_1\\) tự thụ phấn (\\(Aa \\times Aa\\)) để thu được thế hệ \\(F_2\\) phân li tỉ lệ xấp xỉ \\(3\\) trội : \\(1\\) lặn.'
      },
      {
        n: 10, unit: 10, level: 'H', topic: 'Di truyền và Mendel',
        p: 'Phép lai nào cho đời con có tỉ lệ kiểu gene \\(1 : 1\\) nhưng kiểu hình \\(100\\%\\) trội (\\(A\\) trội hoàn toàn)?',
        options: [
          '\\(Aa \\times Aa\\)',
          '\\(AA \\times aa\\)',
          '\\(Aa \\times aa\\)',
          '\\(AA \\times Aa\\)'
        ],
        correct: 3,
        why: 'Kiểm tra từng phép lai: A cho \\(1\\,AA:2\\,Aa:1\\,aa\\) (\\(3:1\\)); B cho \\(100\\%\\,Aa\\) (1 kiểu gene); C cho \\(1\\,Aa:1\\,aa\\) (kiểu hình \\(1:1\\)); D (\\(AA \\times Aa\\)) cho kiểu gene \\(1\\,AA : 1\\,Aa\\) (tỉ lệ \\(1:1\\)) và cả hai đều biểu hiện tính trạng trội nên kiểu hình \\(100\\%\\) trội.'
      },
      {
        n: 11, unit: 11, level: 'B', topic: 'Phiên mã; đột biến gene; NST',
        p: 'mRNA là kí hiệu của',
        options: [
          'RNA vận chuyển',
          'RNA ribosome',
          'RNA thông tin',
          'RNA đột biến'
        ],
        correct: 2,
        why: 'Ba loại RNA chính là: mRNA (messenger RNA — RNA thông tin, truyền đạt thông tin di truyền làm khuôn dịch mã); tRNA (transfer RNA — RNA vận chuyển amino acid); rRNA (ribosomal RNA — RNA ribosome cấu tạo nên ribosome).'
      },
      {
        n: 12, unit: 12, level: 'H', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Khi hai chromatid của một nhiễm sắc thể kép tách nhau ở tâm động, tạo thành',
        options: [
          'hai nhiễm sắc thể đơn',
          'một nhiễm sắc thể đơn',
          'hai nhiễm sắc thể kép',
          'bốn nhiễm sắc thể đơn'
        ],
        correct: 0,
        why: 'Ở kì sau của nguyên phân (hoặc kì sau giảm phân II), hai chromatid chị em của một nhiễm sắc thể kép tách nhau ra tại tâm động và di chuyển về hai cực tế bào; mỗi chromatid lúc này trở thành một nhiễm sắc thể đơn độc lập, nên tạo thành \\(2\\) nhiễm sắc thể đơn.'
      }
    ],
    tf: {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Dòng điện trong kim loại là dòng các electron tự do dịch chuyển có hướng.',
          why: 'ĐÚNG. Trong vật dẫn kim loại có rất nhiều electron tự do (mang điện tích âm); khi có nguồn điện đặt vào hai đầu dây dẫn, chúng dịch chuyển có hướng tạo thành dòng điện trong kim loại.'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Nhỏ phenolphthalein vào dung dịch \\(\\mathrm{NaOH}\\), dung dịch vẫn không màu.',
          why: 'SAI. \\(\\mathrm{NaOH}\\) là dung dịch base (kiềm) mạnh; chất chỉ thị phenolphthalein không màu khi gặp dung dịch base sẽ chuyển sang màu HỒNG (đỏ sen).'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Càng lặn sâu, tai người thợ lặn càng thấy tức do áp suất của nước tăng.',
          why: 'ĐÚNG. Áp suất chất lỏng tăng tỉ lệ thuận với độ sâu (\\(p = d \\cdot h\\)). Càng lặn sâu, áp suất nước tác dụng lên màng nhĩ càng lớn khiến thợ lặn cảm thấy tức tai.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Insulin là hormone do tuyến tụy tiết ra.',
          why: 'ĐÚNG. Các tế bào đảo tụy của tuyến tụy tiết ra hormone insulin (giúp giảm đường huyết khi tăng cao) và glucagon (giúp tăng đường huyết khi giảm thấp) để giữ ổn định nồng độ glucose trong máu.'
        }
      ]
    }
  },
  {
    id: 'de4',
    num: 4,
    title: 'Đề phần chung số 4',
    time: 20,
    totalPoints: 4,
    mc: [
      {
        n: 1, unit: 1, level: 'B', topic: 'Công và công suất',
        p: 'Trên máy điều hòa thường ghi thông số theo đơn vị \\(\\mathrm{BTU/h}\\). Đây là đơn vị của',
        options: ['áp suất', 'công suất', 'khối lượng', 'nhiệt độ'],
        correct: 1,
        why: '\\(\\mathrm{BTU}\\) là đơn vị đo năng lượng/công (\\(1\\ \\mathrm{BTU} = 1055\\ \\mathrm{J}\\)), nên \\(\\mathrm{BTU/h}\\) (năng lượng trên một giờ) là đơn vị đo CÔNG SUẤT (công suất làm lạnh của điều hòa, \\(1\\ \\mathrm{BTU/h} = 0{,}293\\ \\mathrm{W}\\)).'
      },
      {
        n: 2, unit: 2, level: 'H', topic: 'Công và công suất',
        p: 'Mẹ đẩy xe nôi bằng lực \\(20\\ \\mathrm{N}\\) theo hướng chuyển động, xe đi đều với tốc độ \\(1\\ \\mathrm{m/s}\\) trong \\(2\\) phút. Công của lực đẩy là',
        options: ['\\(20\\ \\mathrm{J}\\)', '\\(40\\ \\mathrm{J}\\)', '\\(1200\\ \\mathrm{J}\\)', '\\(2400\\ \\mathrm{J}\\)'],
        correct: 3,
        why: 'Đổi thời gian \\(t = 2\\ \\text{phút} = 120\\ \\mathrm{s}\\). Quãng đường xe đi được: \\(s = v \\cdot t = 1 \\cdot 120 = 120\\ \\mathrm{m}\\). Công của lực đẩy: \\(A = F \\cdot s = 20 \\cdot 120 = 2400\\ \\mathrm{J}\\).'
      },
      {
        n: 3, unit: 3, level: 'B', topic: 'Khúc xạ ánh sáng',
        p: 'Đại lượng đặc trưng cho khả năng làm lệch tia sáng của một môi trường trong suốt là',
        options: ['chiết suất', 'nhiệt dung riêng', 'khối lượng riêng', 'thể tích'],
        correct: 0,
        why: 'Chiết suất \\(n\\) đặc trưng cho khả năng làm gãy khúc (lệch phương) tia sáng và làm giảm tốc độ truyền ánh sáng của một môi trường trong suốt; \\(n\\) càng lớn thì tia sáng từ không khí đi vào bị lệch gần pháp tuyến càng mạnh.'
      },
      {
        n: 4, unit: 4, level: 'H', topic: 'Khúc xạ ánh sáng',
        p: 'Chiếu ba tia sáng từ không khí với cùng góc tới vào ba chất (1), (2), (3), góc khúc xạ lần lượt là \\(20^\\circ, 25^\\circ, 30^\\circ\\). Ánh sáng truyền nhanh nhất trong',
        options: ['chất (1)', 'chất (2)', 'chất (3)', 'cả ba chất như nhau'],
        correct: 2,
        why: 'Với cùng góc tới \\(i\\), từ \\(n = \\dfrac{\\sin i}{\\sin r}\\) và \\(v = \\dfrac{c}{n} = c \\cdot \\dfrac{\\sin r}{\\sin i}\\), ta thấy góc khúc xạ \\(r\\) càng lớn thì chiết suất \\(n\\) càng nhỏ và tốc độ ánh sáng \\(v\\) càng lớn. Vì \\(r_3 = 30^\\circ\\) lớn nhất nên ánh sáng truyền nhanh nhất trong chất (3).'
      },
      {
        n: 5, unit: 5, level: 'B', topic: 'Giới thiệu về hợp chất hữu cơ',
        p: 'Ngoài carbon, các nguyên tố thường gặp trong hợp chất hữu cơ là',
        options: [
          '\\(\\mathrm{Fe, Cu, Zn}\\)',
          '\\(\\mathrm{He, Ne, Ar}\\)',
          '\\(\\mathrm{Na, K, Ca}\\)',
          '\\(\\mathrm{H, O, N}\\)'
        ],
        correct: 3,
        why: 'Thành phần của hợp chất hữu cơ luôn có \\(\\mathrm{C}\\), thường có \\(\\mathrm{H}\\), tiếp đến rất phổ biến là \\(\\mathrm{O, N}\\) (và một số nguyên tố phi kim khác như \\(\\mathrm{Cl, S, P}\\)). Các khí hiếm \\(\\mathrm{He, Ne, Ar}\\) trơ hóa học; các kim loại chỉ xuất hiện trong một số ít hợp chất như muối hữu cơ.'
      },
      {
        n: 6, unit: 6, level: 'H', topic: 'Hydrocarbon',
        p: 'Đốt cháy hoàn toàn \\(0{,}1\\ \\mathrm{mol}\\) một hydrocarbon thu được \\(0{,}3\\ \\mathrm{mol}\\ \\mathrm{CO_2}\\). Số nguyên tử carbon trong một phân tử hydrocarbon đó là',
        options: ['\\(1\\)', '\\(2\\)', '\\(3\\)', '\\(4\\)'],
        correct: 2,
        why: 'Toàn bộ nguyên tử carbon trong hydrocarbon sau khi cháy hoàn toàn đều chuyển thành \\(\\mathrm{CO_2}\\). Do đó số nguyên tử \\(\\mathrm{C}\\) trong một phân tử hydrocarbon bằng \\(\\dfrac{n_{\\mathrm{CO_2}}}{n_{\\text{hydrocarbon}}} = \\dfrac{0{,}3}{0{,}1} = 3\\).'
      },
      {
        n: 7, unit: 7, level: 'H', topic: 'Ethylic alcohol',
        p: 'Thứ tự đúng của quá trình sản xuất ethylic alcohol từ gạo là',
        options: [
          'tinh bột \\(\\to\\) acetic acid \\(\\to\\) ethylic alcohol',
          'glucose \\(\\to\\) tinh bột \\(\\to\\) ethylic alcohol',
          'tinh bột \\(\\to\\) ethylene \\(\\to\\) glucose',
          'tinh bột \\(\\to\\) glucose \\(\\to\\) ethylic alcohol'
        ],
        correct: 3,
        why: 'Gạo chứa nhiều tinh bột. Khi nấu rượu gạo, enzyme của men rượu trước hết thủy phân tinh bột thành đường glucose (\\(\\mathrm{C_6H_{12}O_6}\\)), sau đó tiếp tục lên men glucose tạo ra ethylic alcohol (\\(\\mathrm{C_2H_5OH}\\)) và khí \\(\\mathrm{CO_2}\\): tinh bột \\(\\to\\) glucose \\(\\to\\) ethylic alcohol.'
      },
      {
        n: 8, unit: 8, level: 'B', topic: 'Acetic acid',
        p: 'Acetic acid tác dụng với \\(\\mathrm{MgO}\\) tạo thành muối và',
        options: ['\\(\\mathrm{O_2}\\)', '\\(\\mathrm{H_2O}\\)', '\\(\\mathrm{CO_2}\\)', '\\(\\mathrm{H_2}\\)'],
        correct: 1,
        why: 'Phản ứng giữa acid và oxide base (\\(\\mathrm{MgO}\\)) tạo thành muối và nước: \\(\\mathrm{2\\,CH_3COOH + MgO \\longrightarrow (CH_3COO)_2Mg + H_2O}\\).'
      },
      {
        n: 9, unit: 9, level: 'B', topic: 'Di truyền và Mendel',
        p: 'Trong thí nghiệm của Mendel, lai hai cây \\(P\\) thuần chủng khác nhau về một cặp tính trạng tương phản thì các cây \\(F_1\\) đều có kiểu gene',
        options: ['dị hợp', 'đồng hợp lặn', 'đồng hợp trội', 'khác nhau ở từng cây'],
        correct: 0,
        why: 'Hai cây \\(P\\) thuần chủng tương phản có kiểu gene là \\(AA\\) (chỉ cho giao tử \\(A\\)) và \\(aa\\) (chỉ cho giao tử \\(a\\)). Khi thụ tinh kết hợp lại, \\(100\\%\\) các cây \\(F_1\\) đều đồng nhất có kiểu gene dị hợp \\(Aa\\).'
      },
      {
        n: 10, unit: 10, level: 'H', topic: 'Di truyền và Mendel',
        p: 'Bố có kiểu gene \\(AA\\) (mắt đen), mẹ có kiểu gene \\(aa\\) (mắt xanh), \\(A\\) trội hoàn toàn. Các con của họ',
        options: [
          'đều có kiểu gene \\(AA\\) và mắt đen',
          'một nửa mắt đen, một nửa mắt xanh',
          'đều có kiểu gene \\(Aa\\) và mắt đen',
          'đều có kiểu gene \\(aa\\) và mắt xanh'
        ],
        correct: 2,
        why: 'Bố (\\(AA\\)) chỉ tạo một loại giao tử mang allele \\(A\\); mẹ (\\(aa\\)) chỉ tạo một loại giao tử mang allele \\(a\\). Khi kết hợp, tất cả các con đều có kiểu gene dị hợp \\(Aa\\) và vì \\(A\\) trội hoàn toàn nên đều biểu hiện mắt đen.'
      },
      {
        n: 11, unit: 11, level: 'B', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Ở tế bào nhân thực, quá trình phiên mã diễn ra chủ yếu ở',
        options: ['màng tế bào', 'nhân tế bào', 'không bào', 'thành tế bào'],
        correct: 1,
        why: 'Vì hầu hết các gene (nằm trên nhiễm sắc thể/DNA) tập trung trong nhân tế bào nhân thực nên quá trình phiên mã tổng hợp RNA từ khuôn DNA diễn ra chủ yếu trong nhân tế bào (sau đó mRNA mới đi ra tế bào chất để dịch mã).'
      },
      {
        n: 12, unit: 12, level: 'H', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Đột biến gene xảy ra ở loại tế bào nào có thể truyền cho đời con qua sinh sản hữu tính?',
        options: ['Tế bào sinh giao tử', 'Tế bào gan', 'Tế bào cơ', 'Tế bào da'],
        correct: 0,
        why: 'Trong sinh sản hữu tính, thế hệ con được hình thành từ sự kết hợp giao tử (tinh trùng và trứng). Do đó chỉ đột biến xảy ra ở tế bào sinh giao tử (tạo ra giao tử mang allele đột biến) mới truyền được cho đời con; đột biến ở tế bào sinh dưỡng (gan, cơ, da) chỉ biểu hiện cục bộ trên cơ thể đó chứ không truyền qua giao tử.'
      }
    ],
    tf: {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Sulfuric acid có công thức hóa học là \\(\\mathrm{HCl}\\).',
          why: 'SAI. Công thức hóa học của sulfuric acid là \\(\\mathrm{H_2SO_4}\\). Còn \\(\\mathrm{HCl}\\) là công thức của hydrochloric acid.'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Mắt nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt.',
          why: 'ĐÚNG. Điều kiện để mắt nhìn thấy bất kì vật nào (vật tự phát sáng hoặc vật được chiếu sáng hắt ánh sáng ra) là phải có ánh sáng từ vật đó truyền vào mắt ta.'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Hai bóng đèn mắc song song, nếu một bóng bị cháy thì bóng còn lại vẫn sáng.',
          why: 'ĐÚNG. Trong mạch mắc song song, hai bóng đèn nằm trên hai nhánh độc lập cùng nối trực tiếp vào nguồn điện; khi một bóng đứt dây tóc, nhánh còn lại vẫn là mạch kín nên bóng kia vẫn sáng bình thường.'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Phá rừng đầu nguồn làm tăng nguy cơ lũ quét và xói mòn đất.',
          why: 'ĐÚNG. Tán cây rừng giúp cản lực rơi của hạt mưa, còn hệ rễ dày đặc giữ chặt đất và giúp nước thấm dần xuống đất. Khi phá rừng đầu nguồn, nước mưa đổ dồn rất nhanh trên bề mặt sườn dốc, cuốn trôi lớp đất mặt (xói mòn) và gây lũ quét, sạt lở đất.'
        }
      ]
    }
  },
  {
    id: 'de5',
    num: 5,
    title: 'Đề phần chung số 5',
    time: 20,
    totalPoints: 4,
    mc: [
      {
        n: 1, unit: 1, level: 'B', topic: 'Công và công suất',
        p: 'Trên một động cơ có ghi \\(5\\ \\mathrm{HP}\\). Con số này cho biết',
        options: [
          'công suất của động cơ',
          'lực kéo của động cơ',
          'hiệu suất của động cơ',
          'khối lượng của động cơ'
        ],
        correct: 0,
        why: '\\(\\mathrm{HP}\\) (Horsepower — mã lực) là một đơn vị đo công suất thường dùng cho động cơ ô tô, máy bơm, máy nông nghiệp (\\(1\\ \\mathrm{HP} \\approx 746\\ \\mathrm{W}\\), nên \\(5\\ \\mathrm{HP} \\approx 3730\\ \\mathrm{W}\\)).'
      },
      {
        n: 2, unit: 2, level: 'H', topic: 'Công và công suất',
        p: 'Một xe chuyển động với lực kéo không đổi. Khi tốc độ của xe tăng gấp đôi thì công suất của lực kéo',
        options: ['không đổi', 'giảm một nửa', 'tăng gấp bốn', 'tăng gấp đôi'],
        correct: 3,
        why: 'Ta có \\(\\mathcal{P} = \\dfrac{A}{t} = \\dfrac{F \\cdot s}{t} = F \\cdot v\\). Khi lực kéo \\(F\\) không đổi, công suất \\(\\mathcal{P}\\) tỉ lệ thuận với tốc độ \\(v\\). Vì vậy tốc độ tăng gấp đôi thì công suất của lực kéo cũng tăng gấp đôi.'
      },
      {
        n: 3, unit: 3, level: 'B', topic: 'Khúc xạ ánh sáng',
        p: 'Để xác định chiết suất của một khối thủy tinh bằng định luật khúc xạ, cần đo',
        options: [
          'góc tới và góc phản xạ',
          'nhiệt độ và áp suất',
          'góc tới và góc khúc xạ',
          'khối lượng và thể tích'
        ],
        correct: 2,
        why: 'Theo định luật khúc xạ từ không khí vào thủy tinh, \\(n = \\dfrac{\\sin i}{\\sin r}\\). Do đó để xác định chiết suất \\(n\\) cần đo cặp giá trị góc tới \\(i\\) và góc khúc xạ \\(r\\) tương ứng.'
      },
      {
        n: 4, unit: 4, level: 'H', topic: 'Khúc xạ ánh sáng',
        p: 'Hình bên dưới vẽ một tia sáng truyền từ môi trường (1) sang môi trường (2). So sánh hai môi trường ta có',
        fig: 'de5-c4',
        options: [
          '(1) có chiết suất nhỏ hơn (2)',
          '(1) có chiết suất lớn hơn (2)',
          'ánh sáng truyền trong (1) nhanh hơn trong (2)',
          '(1) và (2) có chiết suất bằng nhau'
        ],
        correct: 1,
        why: 'Quan sát hình vẽ: tia sáng truyền từ môi trường (1) sang môi trường (2) bị lệch ra xa pháp tuyến nên góc khúc xạ lớn hơn góc tới (\\(r > i\\)). Từ \\(n_1 \\sin i = n_2 \\sin r\\), vì \\(\\sin r > \\sin i\\) nên suy ra \\(n_1 > n_2\\): môi trường (1) có chiết suất lớn hơn môi trường (2) (và tốc độ ánh sáng trong (1) chậm hơn trong (2)).'
      },
      {
        n: 5, unit: 5, level: 'B', topic: 'Giới thiệu về hợp chất hữu cơ',
        p: 'Công thức nào sau đây là công thức phân tử?',
        options: [
          '\\(\\mathrm{CH_3{-}CH_2{-}CH_3}\\)',
          '\\(\\mathrm{CH_3{-}OH}\\)',
          '\\(\\mathrm{CH_2=CH_2}\\)',
          '\\(\\mathrm{C_3H_8}\\)'
        ],
        correct: 3,
        why: 'Công thức phân tử chỉ ghi kí hiệu các nguyên tố kèm chỉ số số lượng nguyên tử mỗi nguyên tố, không biểu diễn các liên kết hóa học: đó là \\(\\mathrm{C_3H_8}\\). Ba công thức A, B, C đều biểu diễn liên kết giữa các nhóm nguyên tử nên là công thức cấu tạo thu gọn.'
      },
      {
        n: 6, unit: 6, level: 'H', topic: 'Hydrocarbon',
        p: 'Khí thiên nhiên (thành phần chính là methane) được coi là nhiên liệu sạch hơn than đá vì khi cháy',
        options: [
          'sinh ra ít bụi và khí độc hơn',
          'không tỏa nhiệt ra môi trường',
          'không cần đến oxygen',
          'không sinh ra khí \\(\\mathrm{CO_2}\\)'
        ],
        correct: 0,
        why: 'Methane (\\(\\mathrm{CH_4}\\)) có hàm lượng hydrogen cao và ít tạp chất lưu huỳnh, tro bụi hơn than đá; khi đốt cháy dễ hòa trộn đều với không khí nên cháy hoàn toàn, sinh ra ít bụi mịn, muội than và các khí độc (\\(\\mathrm{SO_2, NO_x, CO}\\)) hơn hẳn than đá. (Lưu ý cháy \\(\\mathrm{CH_4}\\) vẫn tỏa nhiều nhiệt, cần \\(\\mathrm{O_2}\\) và vẫn sinh \\(\\mathrm{CO_2}\\).)'
      },
      {
        n: 7, unit: 7, level: 'H', topic: 'Ethylic alcohol',
        p: 'Cho \\(0{,}1\\ \\mathrm{mol}\\ \\mathrm{Na}\\) tác dụng vừa đủ với ethylic alcohol khan. Số mol ethylic alcohol đã phản ứng là',
        options: ['\\(0{,}05\\ \\mathrm{mol}\\)', '\\(0{,}10\\ \\mathrm{mol}\\)', '\\(0{,}20\\ \\mathrm{mol}\\)', '\\(0{,}30\\ \\mathrm{mol}\\)'],
        correct: 1,
        why: 'Phương trình phản ứng: \\(\\mathrm{2\\,C_2H_5OH + 2\\,Na \\longrightarrow 2\\,C_2H_5ONa + H_2\\uparrow}\\). Tỉ lệ mol \\(\\mathrm{C_2H_5OH : Na = 2 : 2 = 1 : 1}\\), nên \\(0{,}1\\ \\mathrm{mol}\\ \\mathrm{Na}\\) tác dụng vừa đủ với \\(0{,}10\\ \\mathrm{mol}\\ \\mathrm{C_2H_5OH}\\) (và tạo ra \\(0{,}05\\ \\mathrm{mol}\\ \\mathrm{H_2}\\)).'
      },
      {
        n: 8, unit: 8, level: 'B', topic: 'Acetic acid',
        p: 'Dung dịch acetic acid làm chất nào sau đây chuyển sang màu đỏ?',
        options: [
          'Giấy lọc trắng',
          'Dung dịch phenolphthalein',
          'Dung dịch \\(\\mathrm{NaCl}\\)',
          'Giấy quỳ tím'
        ],
        correct: 3,
        why: 'Acetic acid là một acid hữu cơ yếu nên dung dịch của nó làm giấy quỳ tím chuyển sang màu đỏ (hoặc hồng đỏ). Phenolphthalein không đổi màu trong môi trường acid.'
      },
      {
        n: 9, unit: 9, level: 'B', topic: 'Di truyền và Mendel',
        p: 'Trong di truyền học, allele lặn thường được kí hiệu bằng',
        options: ['chữ cái in thường', 'dấu cộng', 'chữ cái in hoa', 'chữ số'],
        correct: 0,
        why: 'Theo quy ước phổ biến trong di truyền học Mendel, allele trội được kí hiệu bằng chữ cái in hoa (\\(A, B, D\\ldots\\)) và allele lặn tương ứng được kí hiệu bằng chữ cái in thường (\\(a, b, d\\ldots\\)).'
      },
      {
        n: 10, unit: 10, level: 'H', topic: 'Di truyền và Mendel',
        p: 'Một cây hoa tím tự thụ phấn, đời con có cả cây hoa tím và cây hoa trắng (hoa tím trội hoàn toàn). Kết luận đúng là cây hoa tím ban đầu',
        options: [
          'là cây thuần chủng',
          'có kiểu gene đồng hợp lặn',
          'có kiểu gene dị hợp',
          'không mang allele hoa trắng'
        ],
        correct: 2,
        why: 'Đời con xuất hiện cây hoa trắng (\\(aa\\)) chứng tỏ cây hoa tím ban đầu phải có allele lặn \\(a\\) để tạo giao tử \\(a\\). Vì bản thân cây ban đầu biểu hiện hoa tím (trội, mang \\(A\\)) nên kiểu gene chắc chắn là dị hợp \\(Aa\\) (nếu thuần chủng \\(AA\\) tự thụ phấn thì \\(100\\%\\) đời con hoa tím).'
      },
      {
        n: 11, unit: 11, level: 'B', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Tế bào sinh dưỡng bình thường của người có bao nhiêu cặp nhiễm sắc thể?',
        options: ['\\(22\\)', '\\(23\\)', '\\(46\\)', '\\(92\\)'],
        correct: 1,
        why: 'Đọc thật kĩ câu hỏi: đề hỏi bao nhiêu CẶP (không phải bao nhiêu chiếc!). Tế bào sinh dưỡng của người có bộ lưỡng bội \\(2n = 46\\) chiếc nhiễm sắc thể, xếp thành \\(23\\) cặp (gồm \\(22\\) cặp NST thường và \\(1\\) cặp NST giới tính).'
      },
      {
        n: 12, unit: 12, level: 'H', topic: 'Phiên mã; đột biến gene; NST',
        p: 'Một phân tử RNA có \\(150\\) nucleotide được phiên mã từ một đoạn gene. Số nucleotide của đoạn gene đó (tính cả hai mạch) là',
        options: ['\\(75\\)', '\\(150\\)', '\\(300\\)', '\\(450\\)'],
        correct: 2,
        why: 'Phân tử RNA (mạch đơn) được tổng hợp bổ sung trên đúng \\(1\\) mạch khuôn của gene, nên mạch khuôn đó cũng có \\(150\\) nucleotide. Vì đoạn gene là phân tử DNA gồm \\(2\\) mạch đối diện bằng nhau, tổng số nucleotide của đoạn gene (cả hai mạch) là \\(150 \\times 2 = 300\\) nucleotide.'
      }
    ],
    tf: {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: false,
          text: 'Đường tan trong nước nóng chậm hơn trong nước lạnh.',
          why: 'SAI. Ở nhiệt độ cao, các phân tử nước và phân tử đường chuyển động nhiệt hỗn loạn nhanh hơn, va chạm và khuếch tán mạnh hơn nên đường tan trong nước nóng NHANH HƠN nhiều so với nước lạnh.'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: '\\(1\\ \\mathrm{m^3}\\) nước có khối lượng \\(1\\) tấn.',
          why: 'ĐÚNG. Khối lượng riêng của nước tinh khiết là \\(D = 1000\\ \\mathrm{kg/m^3}\\). Do đó \\(1\\ \\mathrm{m^3}\\) nước có khối lượng \\(m = D \\cdot V = 1000\\ \\mathrm{kg} = 1\\ \\text{tấn}\\).'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Tiểu cầu tham gia vào quá trình đông máu.',
          why: 'ĐÚNG. Khi mạch máu bị vỡ, tiểu cầu tập trung bám vào vết thương và giải phóng các enzyme kích hoạt phản ứng tạo mạng lưới sợi tơ máu (fibrin) giữ tế bào máu lại tạo cục máu đông, giúp cầm máu bảo vệ cơ thể.'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Khi ta tiến lại gần gương phẳng thì ảnh của ta cũng tiến lại gần gương.',
          why: 'ĐÚNG. Ảnh ảo tạo bởi gương phẳng luôn đối xứng với vật qua mặt gương nên khoảng cách từ ảnh đến gương luôn bằng khoảng cách từ vật đến gương. Do đó khi ta tiến lại gần gương, ảnh của ta cũng tiến lại gần gương một khoảng tương ứng.'
        }
      ]
    }
  }
];
