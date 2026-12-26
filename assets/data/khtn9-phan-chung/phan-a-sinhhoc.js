// Phần A · Sinh học (Vật sống): Ô 9, Ô 10, Ô 11, Ô 12 (70 câu trắc nghiệm).
window.KHTN9_COMMON = window.KHTN9_COMMON || { meta: {}, figures: {}, units: [], exams: [] };

window.KHTN9_COMMON.units.push(
  {
    id: 'o9',
    num: 9,
    group: 'sinhhoc',
    groupLabel: 'Vật sống',
    subject: 'Sinh học',
    title: 'Hiện tượng di truyền; Mendel và khái niệm nhân tố di truyền',
    level: 'B',
    levelLabel: 'BIẾT',
    sgk: 'SGK Bài 36–38, tr. 159–169',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Di truyền: con sinh ra giống bố mẹ, tổ tiên. Biến dị: con sinh ra khác bố mẹ và khác nhau ở nhiều chi tiết. Gene quy định di truyền và biến dị nên là trung tâm của di truyền học.',
      'Kí hiệu: \\(P\\) (bố mẹ xuất phát), \\(G\\) (giao tử), \\(F_1\\) (thế hệ con của \\(P\\)), \\(F_2\\) (thế hệ con của \\(F_1\\)). \\(A\\): allele trội; \\(a\\): allele lặn.',
      'Quy luật phân li: mỗi tính trạng do một cặp nhân tố di truyền quy định; khi hình thành giao tử, các nhân tố trong cặp phân li đồng đều về các giao tử.',
      'Phương pháp nghiên cứu của Mendel: phân tích các thế hệ lai. Allele: các trạng thái khác nhau của cùng một gene. Dòng thuần: đặc tính di truyền đồng nhất, đời sau giống đời trước.',
      'Gene là một đoạn của phân tử DNA có chức năng di truyền xác định; mỗi phân tử DNA chứa rất nhiều gene.'
    ],
    questions: [
      {
        n: 1,
        p: 'Trong nghiên cứu di truyền, kí hiệu \\(F_1\\) dùng để chỉ',
        options: [
          'cặp bố mẹ xuất phát',
          'thế hệ con của \\(P\\)',
          'giao tử của \\(P\\)',
          'thế hệ con do \\(F_2\\) sinh ra'
        ],
        correct: 1,
        why: 'Theo quy ước kí hiệu sơ đồ lai: \\(P\\) là cặp bố mẹ xuất phát, \\(G\\) là giao tử, \\(F_1\\) là thế hệ con thứ nhất (con trực tiếp của \\(P\\)), còn \\(F_2\\) là thế hệ con của \\(F_1\\).'
      },
      {
        n: 2,
        p: 'Trong sơ đồ lai, kí hiệu \\(G\\) dùng để chỉ',
        options: [
          'thế hệ con',
          'phép lai',
          'gene trội',
          'giao tử'
        ],
        correct: 3,
        why: 'Trong sơ đồ lai di truyền học, chữ \\(G\\) (viết tắt của Gamete) được dùng để kí hiệu giao tử (ví dụ \\(G_P\\) là giao tử của bố mẹ \\(P\\), \\(G_{F_1}\\) là giao tử của \\(F_1\\)).'
      },
      {
        n: 3,
        p: 'Kiểu gene là',
        options: [
          'tổ hợp các gene trong tế bào của cơ thể',
          'một loại nucleotide của phân tử DNA',
          'các đặc điểm bên ngoài của cơ thể',
          'tổ hợp các tính trạng của cơ thể'
        ],
        correct: 0,
        why: 'Kiểu gene là tổ hợp toàn bộ các gene trong tế bào của cơ thể sinh vật (thường xét một hoặc vài cặp allele đang nghiên cứu, như \\(AA, Aa, aa\\)). Còn tổ hợp các tính trạng biểu hiện ra ngoài gọi là kiểu hình.'
      },
      {
        n: 4,
        p: 'Lai hai cơ thể thuần chủng khác nhau về một cặp tính trạng tương phản, tính trạng biểu hiện ở \\(F_1\\) được gọi là',
        options: [
          'tính trạng trung gian',
          'tính trạng lặn',
          'tính trạng trội',
          'tính trạng đột biến'
        ],
        correct: 2,
        why: 'Trong thí nghiệm lai một cặp tính trạng của Mendel, khi lai hai dòng thuần tương phản (\\(AA \\times aa\\)), tính trạng biểu hiện ở \\(F_1\\) (\\(Aa\\)) là tính trạng trội, còn tính trạng chưa biểu hiện ở \\(F_1\\) (đến \\(F_2\\) mới xuất hiện lại) là tính trạng lặn.'
      },
      {
        n: 5,
        p: 'Kiểu gene nào sau đây là đồng hợp lặn?',
        options: [
          '\\(AA\\)',
          '\\(Aa\\)',
          '\\(Bb\\)',
          '\\(aa\\)'
        ],
        correct: 3,
        why: 'Kiểu gene đồng hợp chứa hai allele giống nhau; đồng hợp lặn gồm hai allele lặn viết bằng chữ cái in thường giống nhau là \\(aa\\). (\\(AA\\) là đồng hợp trội; \\(Aa\\) và \\(Bb\\) là dị hợp.)'
      },
      {
        n: 6,
        p: 'Theo quy luật phân li, khi hình thành giao tử, hai nhân tố di truyền trong một cặp',
        options: [
          'hòa trộn vào nhau',
          'bị tiêu biến một nhân tố',
          'phân li đồng đều về các giao tử',
          'cùng đi về một giao tử'
        ],
        correct: 2,
        why: 'Nội dung cốt lõi của quy luật phân li (Mendel): mỗi tính trạng do một cặp nhân tố di truyền quy định, chúng tồn tại riêng rẽ (không hòa trộn vào nhau) và phân li đồng đều về các giao tử trong quá trình phát sinh giao tử (\\(50\\%\\) giao tử mang nhân tố này, \\(50\\%\\) mang nhân tố kia).'
      },
      {
        n: 7,
        p: 'Người đặt nền móng cho di truyền học bằng các thí nghiệm lai trên đậu Hà Lan là',
        options: [
          'Newton',
          'Mendel',
          'Pasteur',
          'Darwin'
        ],
        correct: 1,
        why: 'Gregor Mendel (1822–1884) đã tiến hành các thí nghiệm lai công phu trên cây đậu Hà Lan, phát hiện ra quy luật phân li và phân li độc lập, đặt nền móng cho di truyền học hiện đại.'
      },
      {
        n: 8,
        p: 'Gene được xem là trung tâm của di truyền học vì gene',
        options: [
          'chiếm phần lớn khối lượng của tế bào',
          'cung cấp năng lượng cho mọi hoạt động sống',
          'quy định sự di truyền và biến dị ở sinh vật',
          'chỉ có ở những sinh vật bậc cao'
        ],
        correct: 2,
        why: 'Gene là đơn vị chức năng cơ bản mang thông tin di truyền, quy định các tính trạng của cơ thể; sự truyền đạt gene tạo nên tính di truyền còn sự thay đổi/tổ hợp lại gene tạo nên biến dị. Vì vậy gene là trung tâm của di truyền học.'
      },
      {
        n: 9,
        p: 'Đặc điểm nào sau đây là một tính trạng của cây đậu Hà Lan?',
        options: [
          'Phân tử DNA',
          'Hình dạng hạt',
          'Giao tử',
          'Nhiễm sắc thể'
        ],
        correct: 1,
        why: 'Tính trạng là những đặc điểm về hình thái, cấu tạo, sinh lí của cơ thể sinh vật (ví dụ ở đậu Hà Lan: hình dạng hạt trơn/nhăn, màu sắc hoa tím/trắng, chiều cao thân cao/thấp). DNA, giao tử và nhiễm sắc thể là cấu trúc/tế bào, không phải tính trạng.'
      },
      {
        n: 10,
        p: 'Trong thí nghiệm lai một cặp tính trạng của Mendel, tỉ lệ kiểu hình ở \\(F_2\\) xấp xỉ',
        options: [
          '\\(3\\) trội : \\(1\\) lặn',
          '\\(1\\) trội : \\(1\\) lặn',
          '\\(100\\%\\) trội',
          '\\(1\\) trội : \\(3\\) lặn'
        ],
        correct: 0,
        why: 'Khi cho \\(F_1\\) dị hợp (\\(Aa\\)) tự thụ phấn (\\(Aa \\times Aa\\)), đời \\(F_2\\) có tỉ lệ kiểu gene \\(1\\,AA : 2\\,Aa : 1\\,aa\\), dẫn đến tỉ lệ kiểu hình xấp xỉ \\(3\\) trội : \\(1\\) lặn.'
      },
      {
        n: 11,
        p: 'Hiện tượng di truyền là',
        options: [
          'hiện tượng con sinh ra khác bố mẹ ở nhiều chi tiết',
          'quá trình lớn lên của cơ thể từ khi sinh ra',
          'sự truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu',
          'sự thay đổi hình dạng của cơ thể theo mùa trong năm'
        ],
        correct: 2,
        why: 'Theo định nghĩa SGK, di truyền là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu (còn A là định nghĩa của biến dị).'
      },
      {
        n: 12,
        p: 'Hiện tượng biến dị là hiện tượng',
        options: [
          'tế bào phân chia để cơ thể lớn lên',
          'bố mẹ truyền các tính trạng cho con cháu',
          'con sinh ra giống hệt bố mẹ ở mọi chi tiết',
          'con sinh ra khác bố mẹ và khác nhau ở nhiều chi tiết'
        ],
        correct: 3,
        why: 'Biến dị là hiện tượng con sinh ra có những đặc điểm khác với bố mẹ và khác nhau giữa các cá thể cùng lứa ở nhiều chi tiết. Biến dị và di truyền là hai hiện tượng song song gắn liền với sinh sản.'
      },
      {
        n: 13,
        p: '“Nhân tố di truyền” mà Mendel đề cập ngày nay được gọi là',
        options: [
          'giao tử',
          'nhiễm sắc thể',
          'gene',
          'protein'
        ],
        correct: 2,
        why: 'Thời Mendel chưa biết đến DNA hay cấu trúc phân tử, ông gọi đơn vị quy định tính trạng là “nhân tố di truyền”. Ngày nay di truyền học phân tử xác định nhân tố di truyền chính là gene (và các trạng thái khác nhau của nó là allele).'
      },
      {
        n: 14,
        p: 'Phương pháp nghiên cứu di truyền của Mendel là phương pháp',
        options: [
          'phân tích các thế hệ lai',
          'nuôi cấy mô thực vật',
          'gây đột biến bằng tia phóng xạ',
          'quan sát tế bào dưới kính hiển vi'
        ],
        correct: 0,
        why: 'Phương pháp độc đáo làm nên thành công của Mendel là phương pháp phân tích các thế hệ lai: tạo dòng thuần, lai các cặp bố mẹ thuần chủng khác nhau về cặp tính trạng tương phản, theo dõi riêng từng cặp tính trạng qua các thế hệ con lai và dùng toán thống kê phân tích số liệu để rút ra quy luật.'
      },
      {
        n: 15,
        p: 'Ghép thuật ngữ với nội dung: (1) allele; (2) kiểu hình; (3) dòng thuần; — (a) tổ hợp các tính trạng của cơ thể; (b) các trạng thái khác nhau của cùng một gene; (c) dòng có đặc tính di truyền đồng nhất, thế hệ sau giống thế hệ trước.',
        options: [
          '1–c; 2–a; 3–b',
          '1–b; 2–c; 3–a',
          '1–a; 2–b; 3–c',
          '1–b; 2–a; 3–c'
        ],
        correct: 3,
        why: '(1) Allele là các trạng thái khác nhau của cùng một gene → 1–b; (2) Kiểu hình là tổ hợp các tính trạng của cơ thể → 2–a; (3) Dòng thuần là dòng có đặc tính di truyền đồng nhất, các thế hệ sau giống thế hệ trước → 3–c.'
      },
      {
        n: 16,
        p: 'Lai phân tích là phép lai giữa cơ thể mang tính trạng trội chưa biết kiểu gene với cơ thể',
        options: [
          'thuộc một loài khác',
          'mang tính trạng lặn',
          'mang kiểu gene dị hợp',
          'mang tính trạng trội thuần chủng'
        ],
        correct: 1,
        why: 'Lai phân tích là phép lai giữa cá thể mang tính trạng trội cần xác định kiểu gene (\\(AA\\) hay \\(Aa\\)) với cá thể mang tính trạng lặn (có kiểu gene chắc chắn là \\(aa\\), chỉ cho một loại giao tử \\(a\\)).'
      },
      {
        n: 17,
        p: 'Gene là',
        options: [
          'toàn bộ các phân tử DNA có trong một tế bào',
          'một cặp nhiễm sắc thể tương đồng trong tế bào',
          'một loại protein quy định các tính trạng của cơ thể sinh vật',
          'một đoạn của phân tử DNA có chức năng di truyền xác định'
        ],
        correct: 3,
        why: 'Theo định nghĩa hiện đại trong SGK KHTN 9, gene là một đoạn của phân tử DNA có chức năng di truyền xác định (thường mã hóa một sản phẩm xác định là chuỗi polypeptide hoặc phân tử RNA).'
      },
      {
        n: 18,
        p: 'Các việc trong cách nghiên cứu của Mendel: (1) tạo các dòng thuần; (2) thống kê, phân tích kết quả ở đời con; (3) lai các dòng thuần khác nhau về tính trạng tương phản; (4) giải thích, rút ra quy luật. Thứ tự đúng là',
        options: [
          '(1), (3), (2), (4)',
          '(3), (1), (4), (2)',
          '(4), (3), (1), (2)',
          '(1), (2), (3), (4)'
        ],
        correct: 0,
        why: 'Quy trình thực nghiệm khoa học của Mendel gồm 4 bước theo đúng trình tự: (1) tạo các dòng thuần chủng → (3) lai các dòng thuần khác nhau về một hay nhiều cặp tính trạng tương phản → (2) thống kê, phân tích số liệu đời con \\(F_1, F_2\\) → (4) đề xuất giả thuyết, giải thích và rút ra quy luật di truyền.'
      }
    ]
  },
  {
    id: 'o10',
    num: 10,
    group: 'sinhhoc',
    groupLabel: 'Vật sống',
    subject: 'Sinh học',
    title: 'Hiện tượng di truyền; Mendel và khái niệm nhân tố di truyền',
    level: 'H',
    levelLabel: 'HIỂU',
    sgk: 'SGK Bài 36–38, tr. 159–169',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Bốn phép lai cơ bản (\\(A\\) trội hoàn toàn so với \\(a\\)): \\(AA \\times aa \\to 100\\%\\) trội (\\(Aa\\)); \\(Aa \\times Aa \\to 3\\) trội : \\(1\\) lặn (\\(1\\,AA : 2\\,Aa : 1\\,aa\\)); \\(Aa \\times aa \\to 1\\) trội : \\(1\\) lặn (\\(1\\,Aa : 1\\,aa\\)); \\(AA \\times Aa \\to 100\\%\\) trội (\\(1\\,AA : 1\\,Aa\\)).',
      'Con mang tính trạng lặn (\\(aa\\)) thì chắc chắn cả bố và mẹ đều phải có allele \\(a\\).',
      'Cơ thể đồng hợp \\(AA\\) cho 1 loại giao tử (\\(A\\)); cơ thể dị hợp \\(Aa\\) cho 2 loại giao tử với tỉ lệ \\(1\\,A : 1\\,a\\).',
      'Lai phân tích: nếu đời con đồng tính (\\(100\\%\\) trội) thì cơ thể cần kiểm tra là thuần chủng (\\(AA\\)); nếu đời con phân tính (\\(1\\) trội : \\(1\\) lặn) thì là dị hợp (\\(Aa\\)).'
    ],
    questions: [
      {
        n: 1,
        p: 'Bảng sau mô tả sự kết hợp giao tử trong phép lai \\(Aa \\times Aa\\). Kiểu gene ở ô có dấu “?” là',
        fig: 'o10-c1',
        options: [
          '\\(Aa\\)',
          '\\(A\\)',
          '\\(aa\\)',
          '\\(AA\\)'
        ],
        correct: 0,
        why: 'Ô “?” nằm ở hàng giao tử \\(a\\) và cột giao tử \\(A\\). Khi giao tử \\(a\\) kết hợp với giao tử \\(A\\) sẽ tạo hợp tử có kiểu gene dị hợp \\(Aa\\) (viết allele trội trước allele lặn).'
      },
      {
        n: 2,
        p: 'Lai phân tích một cây thân cao (tính trạng trội) thu được toàn cây thân cao. Kiểu gene của cây thân cao đem lai là',
        options: [
          '\\(AA\\) hoặc \\(Aa\\) đều được',
          '\\(Aa\\)',
          '\\(AA\\)',
          '\\(aa\\)'
        ],
        correct: 2,
        why: 'Lai phân tích là lai với cây thân thấp (\\(aa\\), chỉ cho giao tử \\(a\\)). Đời con thu được \\(100\\%\\) cây thân cao (đồng tính) chứng tỏ cây thân cao đem lai chỉ cho 1 loại giao tử duy nhất là \\(A\\), nên kiểu gene của nó là \\(AA\\) (\\(AA \\times aa \\to 100\\%\\,Aa\\)).'
      },
      {
        n: 3,
        p: 'Cơ thể có kiểu gene \\(Aa\\) giảm phân bình thường tạo ra các giao tử với tỉ lệ',
        options: [
          '\\(1\\,A : 1\\,a\\)',
          '\\(100\\%\\,A\\)',
          '\\(3\\,A : 1\\,a\\)',
          '\\(100\\%\\,Aa\\)'
        ],
        correct: 0,
        why: 'Theo quy luật phân li, khi giảm phân bình thường, hai allele \\(A\\) và \\(a\\) trong cặp phân li đồng đều về các giao tử; mỗi giao tử chỉ nhận một allele nên tạo 2 loại giao tử \\(A\\) và \\(a\\) với tỉ lệ bằng nhau \\(1\\,A : 1\\,a\\) (\\(50\\%\\,A : 50\\%\\,a\\)).'
      },
      {
        n: 4,
        p: 'Ở người, mắt nâu là trội so với mắt xanh. Bố mẹ đều mắt nâu nhưng sinh con mắt xanh. Giải thích đúng là',
        options: [
          'chỉ bố mang allele quy định mắt xanh',
          'cả bố và mẹ đều mang allele quy định mắt xanh',
          'con không nhận được allele nào từ bố mẹ',
          'chỉ mẹ mang allele quy định mắt xanh'
        ],
        correct: 1,
        why: 'Con mắt xanh mang tính trạng lặn nên có kiểu gene đồng hợp lặn \\(aa\\). Vì con nhận một allele từ bố và một allele từ mẹ nên cả bố và mẹ đều phải có allele \\(a\\). Do cả hai đều mắt nâu (trội) nên bố và mẹ đều có kiểu gene dị hợp \\(Aa\\).'
      },
      {
        n: 5,
        p: 'Lai đậu hoa tím thuần chủng với hoa trắng, \\(F_1\\) toàn hoa tím, \\(F_2\\) lại có cây hoa trắng. Điều này chứng tỏ ở \\(F_1\\)',
        options: [
          'nhân tố hoa tím và hoa trắng đã hòa trộn vào nhau',
          'nhân tố hoa tím đã biến đổi thành nhân tố hoa trắng',
          'nhân tố quy định hoa trắng đã bị mất hoàn toàn',
          'nhân tố quy định hoa trắng vẫn tồn tại nhưng không biểu hiện'
        ],
        correct: 3,
        why: 'Nếu nhân tố hoa trắng bị mất đi hay hòa trộn ở \\(F_1\\) thì \\(F_2\\) sẽ không thể xuất hiện lại cây hoa trắng thuần khiết. Sự xuất hiện hoa trắng ở \\(F_2\\) chứng tỏ ở \\(F_1\\) (\\(Aa\\)) nhân tố lặn \\(a\\) vẫn tồn tại nguyên vẹn bên cạnh nhân tố trội \\(A\\), chỉ bị \\(A\\) lấn át nên không biểu hiện ra kiểu hình.'
      },
      {
        n: 6,
        p: 'Kết quả hai phép lai: (1) hoa đỏ \\(\\times\\) hoa trắng \\(\\to 100\\%\\) hoa đỏ; (2) hoa đỏ \\(\\times\\) hoa trắng \\(\\to 50\\%\\) hoa đỏ : \\(50\\%\\) hoa trắng. Kiểu gene của cây hoa đỏ (\\(A\\)) ở phép lai (1) và (2) lần lượt là',
        options: [
          '\\(AA\\) và \\(AA\\)',
          '\\(Aa\\) và \\(AA\\)',
          '\\(AA\\) và \\(Aa\\)',
          '\\(Aa\\) và \\(Aa\\)'
        ],
        correct: 2,
        why: 'Cả hai đều là phép lai phân tích (lai với cây hoa trắng \\(aa\\)). Phép lai (1) cho \\(100\\%\\) hoa đỏ (đồng tính) nên cây hoa đỏ có kiểu gene đồng hợp trội \\(AA\\). Phép lai (2) cho tỉ lệ \\(1\\) hoa đỏ : \\(1\\) hoa trắng (phân tính) nên cây hoa đỏ có kiểu gene dị hợp \\(Aa\\).'
      },
      {
        n: 7,
        p: 'Ví dụ nào sau đây minh họa cho hiện tượng di truyền?',
        options: [
          'Cây hoa đỏ có đời con xuất hiện hoa trắng',
          'Bố mẹ da bình thường sinh con bị bạch tạng',
          'Hai chị em ruột có chiều cao khác nhau',
          'Bố mẹ mắt đen sinh con mắt đen'
        ],
        correct: 3,
        why: 'Di truyền là sự truyền đạt tính trạng giống bố mẹ cho đời con — “bố mẹ mắt đen sinh con mắt đen” là ví dụ điển hình của di truyền. Ba phương án A, B, C đều cho thấy con khác bố mẹ hoặc các con khác nhau, đó là các ví dụ về hiện tượng biến dị.'
      },
      {
        n: 8,
        p: 'Cho cây đậu hạt vàng \\(F_1\\) (\\(Aa\\)) tự thụ phấn, thu được \\(400\\) hạt. Số hạt có kiểu gene dị hợp vào khoảng',
        options: [
          '\\(100\\)',
          '\\(200\\)',
          '\\(300\\)',
          '\\(400\\)'
        ],
        correct: 1,
        why: 'Phép lai \\(Aa \\times Aa\\) cho đời con có tỉ lệ kiểu gene \\(1\\,AA : 2\\,Aa : 1\\,aa\\). Tỉ lệ kiểu gene dị hợp (\\(Aa\\)) là \\(\\dfrac{2}{4} = \\dfrac{1}{2}\\). Với \\(400\\) hạt thu được, số hạt có kiểu gene dị hợp vào khoảng \\(400 \\times \\dfrac{1}{2} = 200\\) hạt. (Lưu ý \\(300\\) là tổng số hạt vàng gồm cả \\(AA\\) và \\(Aa\\).)'
      },
      {
        n: 9,
        p: 'Trước khi lai, Mendel cho đậu tự thụ phấn qua nhiều thế hệ để tạo dòng thuần. Việc này nhằm',
        options: [
          'làm xuất hiện nhiều tính trạng mới ở đời con',
          'làm cho cây mang cả hai loại nhân tố di truyền',
          'bảo đảm mỗi cây bố mẹ chỉ cho một loại giao tử',
          'làm cho cây ra hoa sớm và nhiều hạt hơn'
        ],
        correct: 2,
        why: 'Cây thuần chủng có kiểu gene đồng hợp (\\(AA\\) hoặc \\(aa\\)), do đó mỗi cây bố mẹ chỉ tạo ra duy nhất một loại giao tử. Nhờ vậy đời con \\(F_1\\) đồng nhất hoàn toàn (\\(100\\%\\,Aa\\)), giúp Mendel dễ dàng theo dõi chính xác sự di truyền của từng cặp tính trạng.'
      },
      {
        n: 10,
        p: 'Lai phân tích một cây hoa tím thu được \\(48\\) cây hoa tím : \\(52\\) cây hoa trắng. Cây hoa tím đem lai đã tạo ra',
        options: [
          'hai loại giao tử với tỉ lệ xấp xỉ bằng nhau',
          'hai loại giao tử với tỉ lệ \\(3 : 1\\)',
          'một loại giao tử mang allele trội',
          'một loại giao tử mang allele lặn'
        ],
        correct: 0,
        why: 'Tỉ lệ đời con là \\(48 : 52 \\approx 1 : 1\\). Trong phép lai phân tích, cây hoa trắng (\\(aa\\)) chỉ cho 1 loại giao tử \\(a\\), nên tỉ lệ kiểu hình đời con phản ánh trực tiếp tỉ lệ giao tử của cây hoa tím đem lai: cây hoa tím có kiểu gene \\(Aa\\) và đã tạo ra 2 loại giao tử (\\(A\\) và \\(a\\)) với tỉ lệ xấp xỉ bằng nhau \\(1 : 1\\).'
      },
      {
        n: 11,
        p: 'Một người có cây cà chua quả đỏ (tính trạng trội) và muốn biết cây đó có thuần chủng không. Người đó dùng phép lai phân tích vì phép lai này',
        options: [
          'tạo ra tính trạng mới chưa có ở bố mẹ',
          'làm cho đời con luôn có quả đỏ',
          'làm cho cây đó trở thành cây thuần chủng',
          'cho biết cây đó có kiểu gene \\(AA\\) hay \\(Aa\\) qua kiểu hình đời con'
        ],
        correct: 3,
        why: 'Vai trò của phép lai phân tích là xác định kiểu gene của cá thể mang tính trạng trội (đồng hợp \\(AA\\) hay dị hợp \\(Aa\\)) thông qua kiểu hình đời con: nếu đời con đồng tính (toàn quả đỏ) thì cây đó thuần chủng \\(AA\\); nếu đời con phân tính \\(1\\) đỏ : \\(1\\) vàng thì cây đó dị hợp \\(Aa\\).'
      },
      {
        n: 12,
        p: 'Nhận định nào về di truyền và biến dị là đúng?',
        options: [
          'Là hai hiện tượng song song, gắn liền với quá trình sinh sản',
          'Di truyền chỉ có ở động vật, biến dị chỉ có ở thực vật',
          'Là hai hiện tượng loại trừ nhau, có di truyền thì không có biến dị',
          'Biến dị luôn có hại, di truyền luôn có lợi cho sinh vật'
        ],
        correct: 0,
        why: 'Di truyền và biến dị luôn diễn ra song song trong quá trình sinh sản ở mọi sinh vật (cả động vật, thực vật, vi sinh vật): con cái vừa giữ được những đặc điểm đặc trưng của loài/bố mẹ (di truyền) vừa có những sai khác tạo nên sự đa dạng (biến dị — có thể có lợi, có hại hoặc trung tính).'
      },
      {
        n: 13,
        p: 'Trong một thí nghiệm lai của Mendel, \\(F_2\\) có \\(787\\) cây thân cao và \\(277\\) cây thân thấp. Kết quả này cho thấy \\(F_1\\) có kiểu gene',
        options: [
          '\\(AA\\), vì tỉ lệ ở \\(F_2\\) xấp xỉ \\(3 : 1\\)',
          '\\(aa\\), vì \\(F_2\\) có cây thân thấp',
          '\\(Aa\\), vì tỉ lệ ở \\(F_2\\) xấp xỉ \\(1 : 1\\)',
          '\\(Aa\\), vì tỉ lệ ở \\(F_2\\) xấp xỉ \\(3 : 1\\)'
        ],
        correct: 3,
        why: 'Tính tỉ lệ kiểu hình ở \\(F_2\\): \\(\\dfrac{787}{277} \\approx 2{,}84 : 1 \\approx 3\\text{ cao} : 1\\text{ thấp}\\). Theo quy luật phân li, khi \\(F_1\\) tự thụ phấn mà \\(F_2\\) phân li theo tỉ lệ xấp xỉ \\(3 : 1\\) thì \\(F_1\\) có kiểu gene dị hợp \\(Aa\\).'
      },
      {
        n: 14,
        p: 'Cây đậu Hà Lan thuận lợi cho các thí nghiệm lai của Mendel chủ yếu vì',
        options: [
          'chỉ sinh sản vô tính nên đời con luôn giống hệt cây mẹ',
          'có nhiễm sắc thể rất lớn, quan sát được bằng mắt thường',
          'tự thụ phấn, dễ tạo dòng thuần, có nhiều tính trạng tương phản',
          'sống nhiều năm nên theo dõi được một cây trong thời gian dài'
        ],
        correct: 2,
        why: 'Đậu Hà Lan là đối tượng lí tưởng cho thí nghiệm di truyền vì: hoa lưỡng tính tự thụ phấn nghiêm ngặt nên dễ tạo dòng thuần (và cũng dễ thụ phấn nhân tạo), có nhiều cặp tính trạng tương phản rõ rệt, thời gian sinh trưởng ngắn và cho nhiều hạt.'
      },
      {
        n: 15,
        p: 'Nhận định nào về mối quan hệ giữa DNA và gene là đúng?',
        options: [
          'Một phân tử DNA chỉ chứa đúng một gene',
          'DNA và gene là hai loại phân tử khác nhau, không liên quan',
          'Một gene chứa rất nhiều phân tử DNA',
          'Một phân tử DNA có thể chứa rất nhiều gene'
        ],
        correct: 3,
        why: 'Vì mỗi gene chỉ là một đoạn ngắn có chức năng di truyền xác định nằm trên phân tử DNA rất dài, nên một phân tử DNA chứa hàng trăm đến hàng nghìn gene xếp dọc theo chiều dài của nó.'
      }
    ]
  },
  {
    id: 'o11',
    num: 11,
    group: 'sinhhoc',
    groupLabel: 'Vật sống',
    subject: 'Sinh học',
    title: 'Phiên mã; đột biến gene; nhiễm sắc thể',
    level: 'B',
    levelLabel: 'BIẾT',
    sgk: 'SGK Bài 39–42, tr. 170–185',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Phiên mã: tổng hợp phân tử RNA (mạch đơn) dựa trên một mạch khuôn của gene; nguyên liệu là các nucleotide \\(\\mathrm{A, U, G, C}\\); ở tế bào nhân thực diễn ra chủ yếu trong nhân tế bào qua 3 giai đoạn: khởi đầu → kéo dài → kết thúc.',
      'Mối quan hệ gene và tính trạng: Gene (DNA) \\(\\to\\) mRNA \\(\\to\\) protein \\(\\to\\) tính trạng.',
      'Đột biến gene: biến đổi cấu trúc của gene liên quan đến một hoặc một số cặp nucleotide (mất, thêm, thay thế). Nguyên nhân: sai sót tái bản DNA hoặc tác nhân vật lí (tia UV, tia X, tia phóng xạ), hóa học, sinh học.',
      'Nhiễm sắc thể (NST) cấu tạo chủ yếu từ DNA và protein histone, nằm trong nhân, bắt màu thuốc nhuộm kiềm tính, quan sát rõ nhất ở kì giữa nguyên phân; bộ lưỡng bội \\(2n\\) ở tế bào sinh dưỡng, bộ đơn bội \\(n\\) ở giao tử.',
      'NST kép gồm hai chromatid chị em gắn nhau ở tâm động (tâm cân: giữa; tâm lệch; tâm mút: đầu mút). Ví dụ \\(2n\\): người \\(46\\), gà \\(78\\), đậu Hà Lan \\(14\\), ruồi giấm \\(8\\).'
    ],
    questions: [
      {
        n: 1,
        p: 'Nguyên liệu để tổng hợp phân tử RNA trong phiên mã là các nucleotide loại',
        options: [
          '\\(\\mathrm{A, U, T, G}\\)',
          '\\(\\mathrm{A, T, G, C}\\)',
          '\\(\\mathrm{U, T, G, C}\\)',
          '\\(\\mathrm{A, U, G, C}\\)'
        ],
        correct: 3,
        why: 'Phân tử RNA được cấu tạo từ 4 loại đơn phân nucleotide là \\(\\mathrm{A, U, G, C}\\) (RNA có uracil \\(\\mathrm{U}\\) thay cho thymine \\(\\mathrm{T}\\) của DNA). Vì vậy nguyên liệu cho phiên mã là \\(\\mathrm{A, U, G, C}\\).'
      },
      {
        n: 2,
        p: 'Phân tử RNA được tạo ra trong phiên mã có cấu trúc gồm',
        options: [
          'hai chuỗi amino acid',
          'một mạch nucleotide',
          'một chuỗi amino acid',
          'hai mạch nucleotide xoắn kép'
        ],
        correct: 1,
        why: 'Khác với DNA gồm hai mạch xoắn kép, phân tử RNA được tổng hợp từ một mạch khuôn của gene có cấu trúc chỉ gồm một mạch đơn nucleotide. (Chuỗi amino acid là cấu tạo của protein.)'
      },
      {
        n: 3,
        p: 'Tác nhân nào sau đây là tác nhân vật lí có thể gây đột biến gene?',
        options: [
          'Virus',
          'Chất độc trong khói thuốc lá',
          'Thuốc diệt cỏ',
          'Tia phóng xạ'
        ],
        correct: 3,
        why: 'Tia phóng xạ (tia gamma, tia X) và tia tử ngoại (UV) là các tác nhân vật lí gây đột biến gene. Trong khi đó chất độc trong khói thuốc lá và thuốc diệt cỏ là tác nhân hóa học, còn virus là tác nhân sinh học.'
      },
      {
        n: 4,
        p: 'Bệnh nào sau đây ở người do đột biến gene gây ra?',
        options: [
          'Bệnh cúm',
          'Bệnh sốt rét',
          'Bệnh bạch tạng',
          'Bệnh còi xương do thiếu vitamin D'
        ],
        correct: 2,
        why: 'Bệnh bạch tạng là bệnh di truyền ở người do đột biến gene lặn làm mất khả năng tổng hợp sắc tố melanin. Bệnh cúm do virus, sốt rét do kí sinh trùng truyền qua muỗi, còi xương do thiếu dinh dưỡng/vitamin D (không phải đột biến gene).'
      },
      {
        n: 5,
        p: 'Ở tế bào nhân thực, nhiễm sắc thể nằm chủ yếu ở',
        options: [
          'nhân tế bào',
          'màng tế bào',
          'không bào',
          'thành tế bào'
        ],
        correct: 0,
        why: 'Ở tế bào nhân thực, vật chất di truyền tập trung chủ yếu trong nhân tế bào dưới dạng các nhiễm sắc thể (cấu tạo từ DNA và protein histone).'
      },
      {
        n: 6,
        p: 'Hình dạng đặc trưng của nhiễm sắc thể được quan sát rõ nhất ở',
        options: [
          'kì cuối của nguyên phân',
          'kì trung gian',
          'kì giữa của nguyên phân',
          'kì đầu của nguyên phân'
        ],
        correct: 2,
        why: 'Ở kì giữa của nguyên phân, các nhiễm sắc thể kép co xoắn cực đại (ngắn và dày nhất) và xếp thành một hàng trên mặt phẳng xích đạo nên hình dạng đặc trưng của chúng được quan sát rõ nhất dưới kính hiển vi.'
      },
      {
        n: 7,
        p: 'Hình bên dưới vẽ một nhiễm sắc thể ở kì giữa. Vị trí (2) và (3) lần lượt là',
        fig: 'o11-c7',
        options: [
          'cánh dài và cánh ngắn',
          'tâm động và cánh dài',
          'tâm động và cánh ngắn',
          'cánh ngắn và tâm động'
        ],
        correct: 1,
        why: 'Quan sát hình nhiễm sắc thể kép ở kì giữa: vị trí (1) là phần phía trên ngắn hơn → cánh ngắn; vị trí (2) là chỗ thắt màu đỏ gắn hai chromatid chị em → tâm động; vị trí (3) là phần phía dưới dài hơn → cánh dài. Đề hỏi (2) và (3) nên đáp án là tâm động và cánh dài.'
      },
      {
        n: 8,
        p: 'Bộ nhiễm sắc thể trong tế bào sinh dưỡng của loài sinh sản hữu tính thường được kí hiệu là',
        options: [
          '\\(n\\)',
          '\\(4n\\)',
          '\\(2n\\)',
          '\\(3n\\)'
        ],
        correct: 2,
        why: 'Trong tế bào sinh dưỡng (tế bào soma) của loài sinh sản hữu tính, các nhiễm sắc thể tồn tại thành từng cặp tương đồng nên gọi là bộ nhiễm sắc thể lưỡng bội, kí hiệu là \\(2n\\) (còn giao tử mang bộ đơn bội \\(n\\)).'
      },
      {
        n: 9,
        p: 'Bộ nhiễm sắc thể của mỗi loài đặc trưng bởi',
        options: [
          'số lượng, hình dạng và cấu trúc',
          'tốc độ phân chia của tế bào',
          'màu sắc và mùi vị',
          'kích thước của cơ thể'
        ],
        correct: 0,
        why: 'Mỗi loài sinh vật có một bộ nhiễm sắc thể đặc trưng bởi ba yếu tố: số lượng, hình dạng và cấu trúc (trình tự phân bố các gene) của các nhiễm sắc thể.'
      },
      {
        n: 10,
        p: 'Trên mỗi nhiễm sắc thể, các gene',
        options: [
          'chỉ có duy nhất một gene',
          'di chuyển tự do từ vị trí này sang vị trí khác',
          'nằm chồng lên nhau tại tâm động',
          'sắp xếp theo chiều dọc, mỗi gene ở một vị trí xác định'
        ],
        correct: 3,
        why: 'Mỗi nhiễm sắc thể chứa phân tử DNA rất dài gồm nhiều gene; các gene được sắp xếp nối tiếp theo chiều dọc của nhiễm sắc thể và mỗi gene chiếm một vị trí xác định (gọi là locus).'
      },
      {
        n: 11,
        p: 'Phiên mã là quá trình',
        options: [
          'tổng hợp phân tử RNA dựa trên mạch khuôn của gene',
          'phân chia nhiễm sắc thể về hai tế bào con',
          'tổng hợp phân tử DNA mới giống DNA ban đầu',
          'tổng hợp chuỗi amino acid dựa trên mRNA'
        ],
        correct: 0,
        why: 'Phiên mã là quá trình tổng hợp phân tử RNA (mRNA, tRNA, rRNA) dựa trên một mạch khuôn của gene theo nguyên tắc bổ sung. (C là tái bản DNA; D là dịch mã; B là phân bào.)'
      },
      {
        n: 12,
        p: 'Đột biến gene là những biến đổi',
        options: [
          'về thứ tự các amino acid nhưng gene không thay đổi',
          'trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide',
          'về kiểu hình do ảnh hưởng trực tiếp của môi trường sống',
          'về số lượng nhiễm sắc thể trong tế bào sinh dưỡng'
        ],
        correct: 1,
        why: 'Đột biến gene là những biến đổi trong cấu trúc của gene (cấp độ phân tử), liên quan đến một cặp nucleotide (đột biến điểm) hoặc một số cặp nucleotide (mất, thêm, thay thế). (D là đột biến số lượng NST; C là thường biến.)'
      },
      {
        n: 13,
        p: 'Nhiễm sắc thể được cấu tạo chủ yếu từ',
        options: [
          'protein và tinh bột',
          'chỉ có phân tử DNA',
          'RNA và lipid',
          'DNA và protein histone'
        ],
        correct: 3,
        why: 'Ở sinh vật nhân thực, nhiễm sắc thể được cấu tạo chủ yếu từ phân tử DNA xoắn quanh các phân tử protein đặc trưng gọi là protein histone tạo nên sợi nhiễm sắc.'
      },
      {
        n: 14,
        p: 'Bộ nhiễm sắc thể đơn bội là bộ nhiễm sắc thể',
        options: [
          'chỉ gồm một nhiễm sắc thể duy nhất',
          'chứa đủ hai chiếc của mỗi cặp tương đồng',
          'chỉ chứa một chiếc của mỗi cặp tương đồng',
          'chỉ gồm các nhiễm sắc thể giới tính'
        ],
        correct: 2,
        why: 'Bộ nhiễm sắc thể đơn bội (kí hiệu \\(n\\), có trong giao tử) là bộ nhiễm sắc thể chỉ chứa một chiếc của mỗi cặp nhiễm sắc thể tương đồng (còn chứa đủ hai chiếc của mỗi cặp tương đồng là bộ lưỡng bội \\(2n\\)).'
      },
      {
        n: 15,
        p: 'Ở nhiễm sắc thể kép, hai chromatid chị em gắn với nhau tại',
        options: [
          'thoi phân bào',
          'tâm động',
          'màng nhân',
          'hai đầu mút'
        ],
        correct: 1,
        why: 'Sau khi nhân đôi DNA, mỗi nhiễm sắc thể kép gồm hai chromatid chị em giống hệt nhau dính với nhau tại tâm động (đồng thời tâm động là nơi nhiễm sắc thể gắn vào dây tơ của thoi phân bào khi phân chia tế bào).'
      },
      {
        n: 16,
        p: 'Nhiễm sắc thể có tâm động nằm ở vị trí giữa được gọi là nhiễm sắc thể',
        options: [
          'tâm cân',
          'tương đồng',
          'tâm mút',
          'tâm lệch'
        ],
        correct: 0,
        why: 'Căn cứ vào vị trí tâm động, nhiễm sắc thể có ba dạng chính: tâm động ở chính giữa (hai cánh dài bằng nhau) là tâm cân; tâm động lệch về một phía (một cánh ngắn, một cánh dài) là tâm lệch; tâm động ở đầu mút là tâm mút.'
      },
      {
        n: 17,
        p: 'Số nhiễm sắc thể trong bộ lưỡng bội của người và của đậu Hà Lan lần lượt là',
        options: [
          '\\(46\\) và \\(8\\)',
          '\\(23\\) và \\(7\\)',
          '\\(46\\) và \\(14\\)',
          '\\(48\\) và \\(14\\)'
        ],
        correct: 2,
        why: 'Bộ nhiễm sắc thể lưỡng bội \\(2n\\) của người là \\(46\\) (23 cặp) và của đậu Hà Lan là \\(14\\) (7 cặp). (Lưu ý \\(23\\) và \\(7\\) là bộ đơn bội \\(n\\); \\(8\\) là của ruồi giấm; \\(48\\) là của tinh tinh hoặc khoai tây.)'
      },
      {
        n: 18,
        p: 'Nhiễm sắc thể là cấu trúc nằm trong nhân tế bào, bắt màu đậm khi nhuộm bằng',
        options: [
          'dung dịch muối ăn',
          'thuốc nhuộm kiềm tính',
          'dung dịch iodine',
          'cồn \\(70^\\circ\\)'
        ],
        correct: 1,
        why: 'Tên gọi “nhiễm sắc thể” (chromosome = thể bắt màu) bắt nguồn từ đặc tính nằm trong nhân tế bào và bắt màu rất đậm khi nhuộm bằng dung dịch thuốc nhuộm kiềm tính (do phân tử DNA mang tính acid yếu).'
      },
      {
        n: 19,
        p: 'Sơ đồ nào thể hiện đúng mối quan hệ giữa gene và tính trạng?',
        options: [
          'Protein \\(\\to\\) mRNA \\(\\to\\) gene (DNA) \\(\\to\\) tính trạng',
          'Gene (DNA) \\(\\to\\) protein \\(\\to\\) mRNA \\(\\to\\) tính trạng',
          'mRNA \\(\\to\\) gene (DNA) \\(\\to\\) protein \\(\\to\\) tính trạng',
          'Gene (DNA) \\(\\to\\) mRNA \\(\\to\\) protein \\(\\to\\) tính trạng'
        ],
        correct: 3,
        why: 'Thông tin di truyền trên gene (DNA) được phiên mã tạo phân tử mRNA, sau đó mRNA làm khuôn cho quá trình dịch mã tổng hợp chuỗi amino acid tạo thành protein, và protein trực tiếp tham gia cấu trúc/hoạt động biểu hiện thành tính trạng: Gene (DNA) \\(\\to\\) mRNA \\(\\to\\) protein \\(\\to\\) tính trạng.'
      },
      {
        n: 20,
        p: 'Ba giai đoạn của quá trình phiên mã diễn ra theo thứ tự',
        options: [
          'khởi đầu, kéo dài, kết thúc',
          'kéo dài, khởi đầu, kết thúc',
          'kết thúc, kéo dài, khởi đầu',
          'khởi đầu, kết thúc, kéo dài'
        ],
        correct: 0,
        why: 'Quá trình phiên mã tổng hợp RNA diễn ra theo 3 giai đoạn liên tiếp: (1) Khởi đầu (enzyme RNA polymerase bám vào vùng khởi đầu và tháo xoắn cục bộ DNA) → (2) Kéo dài (trượt dọc mạch khuôn, lắp ghép các nucleotide tự do theo nguyên tắc bổ sung) → (3) Kết thúc (gặp tín hiệu kết thúc, giải phóng phân tử RNA).'
      }
    ]
  },
  {
    id: 'o12',
    num: 12,
    group: 'sinhhoc',
    groupLabel: 'Vật sống',
    subject: 'Sinh học',
    title: 'Phiên mã; đột biến gene; nhiễm sắc thể',
    level: 'H',
    levelLabel: 'HIỂU',
    sgk: 'SGK Bài 39–42, tr. 170–185',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Nguyên tắc bổ sung trong phiên mã (mạch khuôn DNA \\(\\to\\) RNA): \\(\\mathrm{A \\to U}\\); \\(\\mathrm{T \\to A}\\); \\(\\mathrm{G \\to C}\\); \\(\\mathrm{C \\to G}\\). Mạch không làm khuôn của DNA có trình tự giống mRNA (chỉ thay \\(\\mathrm{U}\\) bằng \\(\\mathrm{T}\\)).',
      'Mất hoặc thêm \\(1\\) cặp nucleotide làm gene giảm hoặc tăng \\(2\\) nucleotide (và thay đổi chiều dài). Thay thế \\(1\\) cặp nucleotide giữ nguyên tổng số nucleotide và chiều dài gene.',
      'Tế bào sinh dưỡng và hợp tử có bộ \\(2n\\) (từng cặp tương đồng); giao tử (tinh trùng, trứng) có bộ \\(n\\) (từng chiếc). Số lượng NST không phản ánh mức độ tiến hóa của loài.',
      'Đột biến gene tạo ra các allele mới, là nguồn nguyên liệu sơ cấp cho tiến hóa và chọn giống; nhiều đột biến gây hại (bệnh, tật di truyền), nhưng một số có lợi hoặc trung tính.',
      'Đột biến điểm chỉ liên quan đến \\(1\\) cặp nucleotide (ví dụ đột biến thay thế \\(1\\) cặp gây bệnh hồng cầu hình liềm).'
    ],
    questions: [
      {
        n: 1,
        p: 'Mạch khuôn của một đoạn gene có \\(20\\ \\mathrm{A}\\), \\(30\\ \\mathrm{T}\\), \\(25\\ \\mathrm{G}\\), \\(25\\ \\mathrm{C}\\). Số nucleotide loại \\(\\mathrm{U}\\) trên đoạn RNA được phiên mã từ mạch này là',
        options: [
          '\\(20\\)',
          '\\(25\\)',
          '\\(30\\)',
          '\\(50\\)'
        ],
        correct: 0,
        why: 'Theo nguyên tắc bổ sung trong phiên mã: \\(\\mathrm{A_{\\text{khuôn}} \\to U_{\\text{RNA}}}\\), \\(\\mathrm{T_{\\text{khuôn}} \\to A_{\\text{RNA}}}\\), \\(\\mathrm{G_{\\text{khuôn}} \\to C_{\\text{RNA}}}\\), \\(\\mathrm{C_{\\text{khuôn}} \\to G_{\\text{RNA}}}\\). Mạch khuôn có \\(20\\ \\mathrm{A}\\) nên trên đoạn RNA tạo thành có đúng \\(20\\ \\mathrm{U}\\).'
      },
      {
        n: 2,
        p: 'Một đoạn mRNA có trình tự \\(5\'\\text{–GAC UUC–}3\'\\). Trình tự đoạn tương ứng trên mạch không làm khuôn (mạch bổ sung với mạch khuôn) của gene là',
        options: [
          '\\(5\'\\text{–CTG AAG–}3\'\\)',
          '\\(5\'\\text{–CAG TTC–}3\'\\)',
          '\\(5\'\\text{–GAC TTC–}3\'\\)',
          '\\(5\'\\text{–GAC UUC–}3\'\\)'
        ],
        correct: 2,
        why: 'Cả mRNA và mạch không làm khuôn của gene đều bổ sung với cùng một mạch khuôn (\\(3\'\\text{–CTG AAG–}5\'\\)). Do đó mạch không làm khuôn có cùng chiều \\(5\'\\to 3\'\\) và trình tự giống hệt mRNA, chỉ khác là DNA dùng \\(\\mathrm{T}\\) thay cho \\(\\mathrm{U}\\): \\(5\'\\text{–GAC TTC–}3\'\\).'
      },
      {
        n: 3,
        p: 'Hình bên dưới là một đoạn gene trước và sau đột biến. Đây là dạng đột biến',
        fig: 'o12-c3',
        options: [
          'mất một cặp nucleotide',
          'mất hai cặp nucleotide',
          'thay thế một cặp nucleotide',
          'thêm một cặp nucleotide'
        ],
        correct: 3,
        why: 'So sánh hai hình vẽ: gene ban đầu có \\(5\\) cặp nucleotide (\\(\\mathrm{A{-}T,\\ T{-}A,\\ G{-}C,\\ C{-}G,\\ A{-}T}\\)); gene đột biến có \\(6\\) cặp nucleotide (\\(\\mathrm{A{-}T,\\ T{-}A,\\ G{-}C,\\ G{-}C,\\ C{-}G,\\ A{-}T}\\)), tăng thêm đúng \\(1\\) cặp \\(\\mathrm{G{-}C}\\). Vậy đây là đột biến thêm một cặp nucleotide.'
      },
      {
        n: 4,
        p: 'Một gene bị đột biến thay thế một cặp \\(\\mathrm{A{-}T}\\) bằng một cặp \\(\\mathrm{G{-}C}\\). So với gene ban đầu, gene đột biến có',
        options: [
          'tổng số nucleotide không đổi, số cặp \\(\\mathrm{G{-}C}\\) tăng \\(1\\)',
          'tổng số nucleotide giảm \\(2\\), số cặp \\(\\mathrm{A{-}T}\\) giảm \\(1\\)',
          'tổng số nucleotide tăng \\(2\\), số cặp \\(\\mathrm{G{-}C}\\) tăng \\(1\\)',
          'tổng số nucleotide không đổi, số cặp \\(\\mathrm{A{-}T}\\) tăng \\(1\\)'
        ],
        correct: 0,
        why: 'Đột biến thay thế \\(1\\) cặp \\(\\mathrm{A{-}T}\\) bằng \\(1\\) cặp \\(\\mathrm{G{-}C}\\) chỉ đổi loại cặp chứ không thêm hay bớt cặp nào, nên tổng số nucleotide của gene không đổi; số cặp \\(\\mathrm{A{-}T}\\) giảm \\(1\\) và số cặp \\(\\mathrm{G{-}C}\\) tăng \\(1\\).'
      },
      {
        n: 5,
        p: 'Đột biến gene có thể dẫn đến thay đổi tính trạng vì',
        options: [
          'đột biến luôn làm tăng số lượng nhiễm sắc thể của tế bào',
          'đột biến làm thay đổi trực tiếp môi trường sống của cơ thể',
          'đột biến làm cho tế bào ngừng phiên mã tất cả các gene',
          'trình tự nucleotide thay đổi có thể làm thay đổi mRNA và protein'
        ],
        correct: 3,
        why: 'Theo sơ đồ Gene (DNA) \\(\\to\\) mRNA \\(\\to\\) protein \\(\\to\\) tính trạng, khi trình tự nucleotide trên gene bị biến đổi, phân tử mRNA phiên mã ra có thể thay đổi bộ ba mã hóa, kéo theo thay đổi chuỗi amino acid của protein và làm biến đổi tính trạng của cơ thể.'
      },
      {
        n: 6,
        p: 'Tinh trùng của lợn có \\(19\\) nhiễm sắc thể. Số nhiễm sắc thể trong một tế bào cơ của lợn là',
        options: [
          '\\(19\\)',
          '\\(38\\)',
          '\\(57\\)',
          '\\(76\\)'
        ],
        correct: 1,
        why: 'Tinh trùng là giao tử mang bộ nhiễm sắc thể đơn bội \\(n = 19\\). Tế bào cơ là tế bào sinh dưỡng mang bộ nhiễm sắc thể lưỡng bội \\(2n = 2 \\times 19 = 38\\) nhiễm sắc thể.'
      },
      {
        n: 7,
        p: 'Hai loại tế bào nào sau đây của cùng một loài đều có bộ nhiễm sắc thể lưỡng bội?',
        options: [
          'Trứng và tinh trùng',
          'Tinh trùng và tế bào da',
          'Tế bào da và hợp tử',
          'Trứng và hợp tử'
        ],
        correct: 2,
        why: 'Tế bào da là tế bào sinh dưỡng (\\(2n\\)) và hợp tử được tạo thành do sự kết hợp giữa tinh trùng (\\(n\\)) và trứng (\\(n\\)) nên cũng có bộ lưỡng bội (\\(2n\\)). Còn trứng và tinh trùng đều là giao tử mang bộ đơn bội (\\(n\\)).'
      },
      {
        n: 8,
        p: 'Tinh tinh và khoai tây đều có \\(2n = 48\\) nhưng là hai loài rất khác nhau, vì bộ nhiễm sắc thể của chúng khác nhau về',
        options: [
          'thành phần: một loài chỉ có DNA, một loài chỉ có protein',
          'hình dạng, cấu trúc và các gene trên nhiễm sắc thể',
          'số lượng nhiễm sắc thể trong tế bào sinh dưỡng',
          'số lượng nhiễm sắc thể trong giao tử'
        ],
        correct: 1,
        why: 'Tuy có cùng số lượng \\(2n = 48\\) (nên số NST trong tế bào sinh dưỡng là \\(48\\) và giao tử là \\(24\\) giống nhau), nhưng bộ NST của mỗi loài còn đặc trưng bởi hình dạng, cấu trúc và quan trọng nhất là hệ thống thông tin di truyền (các gene) phân bố trên nhiễm sắc thể.'
      },
      {
        n: 9,
        p: 'Hình bên dưới vẽ bộ nhiễm sắc thể của hai tế bào thuộc cùng một loài. Nhận xét đúng là',
        fig: 'o12-c9',
        options: [
          'cả (a) và (b) đều là tế bào lưỡng bội',
          '(a) là tế bào đơn bội \\(n = 6\\), (b) là tế bào lưỡng bội \\(2n = 3\\)',
          '(a) là tế bào lưỡng bội \\(2n = 3\\), (b) là tế bào đơn bội \\(n = 6\\)',
          '(a) là tế bào lưỡng bội \\(2n = 6\\), (b) là tế bào đơn bội \\(n = 3\\)'
        ],
        correct: 3,
        why: 'Ở tế bào (a), có tổng cộng \\(6\\) nhiễm sắc thể xếp thành \\(3\\) cặp tương đồng (mỗi cặp gồm 2 chiếc cùng kích thước: dài, trung bình, ngắn) → đây là tế bào lưỡng bội \\(2n = 6\\). Ở tế bào (b), mỗi kích thước chỉ có \\(1\\) chiếc đơn lẻ (tổng cộng \\(3\\) chiếc) → đây là tế bào đơn bội \\(n = 3\\).'
      },
      {
        n: 10,
        p: 'Phát biểu nào về đột biến gene là sai?',
        options: [
          'Đột biến gene có thể tạo ra allele mới',
          'Đột biến gene có thể xảy ra tự nhiên hoặc do con người gây ra',
          'Mọi đột biến gene đều biểu hiện ngay thành kiểu hình',
          'Đột biến gene có thể có hại, có lợi hoặc trung tính'
        ],
        correct: 2,
        why: 'Phát biểu C SAI: không phải mọi đột biến gene đều biểu hiện ngay thành kiểu hình. Ví dụ, đột biến tạo ra allele lặn ở trạng thái dị hợp (\\(Aa\\)) sẽ bị allele trội lấn át nên chưa biểu hiện ra kiểu hình; hoặc đột biến ở vùng không mã hóa/thay đổi bộ ba cùng mã hóa một amino acid cũng không làm đổi kiểu hình.'
      },
      {
        n: 11,
        p: 'Đột biến gene có ý nghĩa đối với tiến hóa và chọn giống vì đột biến gene',
        options: [
          'tạo ra các allele mới, làm tăng sự đa dạng di truyền',
          'luôn làm sinh vật khỏe mạnh hơn bố mẹ',
          'làm cho mọi cá thể trong loài giống hệt nhau',
          'làm tăng số lượng cá thể của loài một cách nhanh chóng'
        ],
        correct: 0,
        why: 'Đột biến gene tạo ra các allele mới và tổ hợp kiểu hình mới, làm phong phú vốn gene (tăng đa dạng di truyền). Qua chọn lọc tự nhiên (trong tiến hóa) và chọn lọc nhân tạo (trong chọn giống), các đột biến có lợi được giữ lại để hình thành đặc điểm thích nghi hoặc giống cây trồng, vật nuôi mới.'
      },
      {
        n: 12,
        p: 'Phân biệt cặp nhiễm sắc thể tương đồng và nhiễm sắc thể kép:',
        options: [
          'cặp tương đồng gồm hai chromatid giống nhau; NST kép gồm hai chiếc, một từ bố, một từ mẹ',
          'cặp tương đồng và NST kép chỉ là hai tên gọi của cùng một cấu trúc',
          'cặp tương đồng gồm hai chiếc, một từ bố, một từ mẹ; NST kép gồm hai chromatid giống nhau',
          'cặp tương đồng chỉ có ở giao tử; NST kép chỉ có ở tế bào sinh dưỡng'
        ],
        correct: 2,
        why: 'Cặp nhiễm sắc thể tương đồng gồm 2 chiếc giống nhau về hình dạng và kích thước nhưng khác nguồn gốc (1 chiếc từ bố, 1 chiếc từ mẹ). Còn nhiễm sắc thể kép được tạo ra do một NST đơn tự nhân đôi, gồm 2 chromatid chị em giống hệt nhau dính nhau ở tâm động.'
      },
      {
        n: 13,
        p: 'Gà có \\(2n = 78\\), người có \\(2n = 46\\). Từ hai số liệu này có thể rút ra kết luận nào?',
        options: [
          'Số lượng nhiễm sắc thể không phản ánh mức độ tiến hóa của loài',
          'Mỗi tế bào của gà đều lớn hơn tế bào của người',
          'Gà là loài tiến hóa hơn người vì có nhiều nhiễm sắc thể hơn',
          'Giao tử của gà và của người có số nhiễm sắc thể bằng nhau'
        ],
        correct: 0,
        why: 'Người có trình độ tổ chức và tiến hóa cao hơn gà nhưng lại có số lượng NST ít hơn (\\(46 < 78\\)). Điều này chứng tỏ số lượng nhiễm sắc thể trong bộ \\(2n\\) chỉ đặc trưng cho loài chứ không phản ánh mức độ tiến hóa cao hay thấp. (Giao tử của gà có \\(n = 39\\), của người có \\(n = 23\\).)'
      },
      {
        n: 14,
        p: 'Bệnh hồng cầu hình liềm phát sinh do trong một gene, một cặp \\(\\mathrm{T{-}A}\\) bị thay bằng một cặp \\(\\mathrm{A{-}T}\\). Nhận định nào đúng?',
        options: [
          'Đây là đột biến làm mất một nhiễm sắc thể',
          'Đây là đột biến điểm, gene tăng thêm \\(2\\) nucleotide',
          'Gene không bị đột biến vì vẫn gồm \\(\\mathrm{A}\\) và \\(\\mathrm{T}\\)',
          'Đây là đột biến điểm, số nucleotide của gene không đổi'
        ],
        correct: 3,
        why: 'Biến đổi chỉ xảy ra ở đúng \\(1\\) cặp nucleotide nên gọi là đột biến điểm. Dù vẫn là \\(\\mathrm{A}\\) và \\(\\mathrm{T}\\) nhưng đảo trật tự trên hai mạch làm thay đổi trình tự mạch khuôn → đổi bộ ba trên mRNA → đổi amino acid trên hemoglobin gây bệnh hồng cầu hình liềm; tổng số nucleotide của gene không đổi.'
      },
      {
        n: 15,
        p: 'Một đoạn mạch khuôn của gene có trình tự \\(3\'\\text{–TAC GGA CTT–}5\'\\). Đoạn RNA được phiên mã từ mạch này là',
        options: [
          '\\(5\'\\text{–AUG CCU GAA–}3\'\\)',
          '\\(5\'\\text{–ATG CCT GAA–}3\'\\)',
          '\\(5\'\\text{–UAC GGA CUU–}3\'\\)',
          '\\(5\'\\text{–AUG CCU GUU–}3\'\\)'
        ],
        correct: 0,
        why: 'Áp dụng nguyên tắc bổ sung từng cặp (\\(\\mathrm{A \\to U,\\ T \\to A,\\ G \\to C,\\ C \\to G}\\)) từ mạch khuôn \\(3\'\\text{–TAC GGA CTT–}5\'\\): \\(\\mathrm{TAC \\to AUG}\\), \\(\\mathrm{GGA \\to CCU}\\), \\(\\mathrm{CTT \\to GAA}\\). Đoạn RNA có chiều ngược lại \\(5\' \\to 3\'\\): \\(5\'\\text{–AUG CCU GAA–}3\'\\). (Loại B vì RNA không có \\(\\mathrm{T}\\).)'
      },
      {
        n: 16,
        p: 'Mỗi chromatid chứa một phân tử DNA. Số phân tử DNA có trong một nhiễm sắc thể kép là',
        options: [
          '\\(1\\)',
          '\\(2\\)',
          '\\(4\\)',
          '\\(46\\)'
        ],
        correct: 1,
        why: 'Một nhiễm sắc thể kép gồm \\(2\\) chromatid chị em giống hệt nhau dính nhau ở tâm động. Vì mỗi chromatid chứa \\(1\\) phân tử DNA nên một nhiễm sắc thể kép chứa đúng \\(2\\) phân tử DNA.'
      },
      {
        n: 17,
        p: 'Dựa vào bảng dưới đây, số nhiễm sắc thể trong một giao tử của ngô, lúa nước, bắp cải lần lượt là',
        fig: 'o12-c17',
        options: [
          '\\(40;\\ 48;\\ 36\\)',
          '\\(10;\\ 24;\\ 9\\)',
          '\\(20;\\ 24;\\ 18\\)',
          '\\(10;\\ 12;\\ 9\\)'
        ],
        correct: 3,
        why: 'Tế bào sinh dưỡng chứa bộ nhiễm sắc thể lưỡng bội \\(2n\\), còn giao tử chứa bộ đơn bội \\(n = \\dfrac{2n}{2}\\). Chia đôi các số liệu trong bảng: ngô \\(20 : 2 = 10\\); lúa nước \\(24 : 2 = 12\\); bắp cải \\(18 : 2 = 9\\). Kết quả lần lượt là \\(10;\\ 12;\\ 9\\).'
      }
    ]
  }
);
