// Phần A · Vật lí (Năng lượng và sự biến đổi): Ô 1, Ô 2, Ô 3, Ô 4 (50 câu trắc nghiệm).
window.KHTN9_COMMON = window.KHTN9_COMMON || { meta: {}, figures: {}, units: [], exams: [] };

window.KHTN9_COMMON.units.push(
  {
    id: 'o1',
    num: 1,
    group: 'vatli',
    groupLabel: 'Năng lượng và sự biến đổi',
    subject: 'Vật lí',
    title: 'Công và công suất',
    level: 'B',
    levelLabel: 'BIẾT',
    sgk: 'SGK Bài 4, tr. 21–24',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Công \\(A = F \\cdot s\\) (\\(s\\): quãng đường dịch chuyển theo hướng của lực). \\(1\\ \\mathrm{J} = 1\\ \\mathrm{N\\cdot m}\\).',
      'Công suất \\(\\mathcal{P} = \\dfrac{A}{t}\\), đặc trưng cho tốc độ thực hiện công. \\(1\\ \\mathrm{W} = 1\\ \\mathrm{J/s}\\); \\(1\\ \\mathrm{HP} \\approx 746\\ \\mathrm{W}\\).',
      'Lực vuông góc với hướng dịch chuyển hoặc vật đứng yên: \\(A = 0\\).',
      'Đơn vị công: \\(\\mathrm{J}\\), \\(\\mathrm{kJ}\\), \\(\\mathrm{MJ}\\), calo (\\(1\\ \\mathrm{cal} = 4{,}186\\ \\mathrm{J}\\)), \\(\\mathrm{BTU}\\) (\\(1\\ \\mathrm{BTU} = 1055\\ \\mathrm{J}\\)). Đơn vị công suất: \\(\\mathrm{W}\\), \\(\\mathrm{kW}\\), \\(\\mathrm{MW}\\), \\(\\mathrm{GW}\\), \\(\\mathrm{HP}\\), \\(\\mathrm{BTU/h}\\) (\\(1\\ \\mathrm{BTU/h} = 0{,}293\\ \\mathrm{W}\\)).'
    ],
    questions: [
      {
        n: 1,
        p: 'Công cơ học của một lực phụ thuộc vào hai yếu tố nào?',
        options: [
          'độ lớn của lực và thời gian lực tác dụng lên vật',
          'quãng đường dịch chuyển và thời gian chuyển động của vật',
          'độ lớn của lực và quãng đường dịch chuyển theo hướng của lực',
          'khối lượng của vật và tốc độ chuyển động của vật'
        ],
        correct: 2,
        why: 'Theo công thức \\(A = F \\cdot s\\), công cơ học phụ thuộc vào hai yếu tố: độ lớn của lực \\(F\\) tác dụng vào vật và quãng đường \\(s\\) vật dịch chuyển theo hướng của lực (không phụ thuộc trực tiếp vào thời gian thực hiện).'
      },
      {
        n: 2,
        p: 'Một jun (\\(1\\ \\mathrm{J}\\)) là công của một lực có độ lớn',
        options: [
          '\\(1\\ \\mathrm{N}\\) tác dụng lên vật trong thời gian \\(1\\ \\mathrm{s}\\)',
          '\\(1\\ \\mathrm{N}\\) làm vật dịch chuyển \\(1\\ \\mathrm{m}\\) theo hướng của lực',
          '\\(1\\ \\mathrm{N}\\) làm vật dịch chuyển \\(1\\ \\mathrm{cm}\\) theo hướng của lực',
          '\\(10\\ \\mathrm{N}\\) làm vật dịch chuyển \\(1\\ \\mathrm{m}\\) theo hướng của lực'
        ],
        correct: 1,
        why: 'Từ \\(A = F \\cdot s\\), ta có \\(1\\ \\mathrm{J} = 1\\ \\mathrm{N} \\cdot 1\\ \\mathrm{m}\\). Vậy \\(1\\ \\mathrm{J}\\) là công của lực \\(1\\ \\mathrm{N}\\) làm vật dịch chuyển quãng đường \\(1\\ \\mathrm{m}\\) theo hướng của lực.'
      },
      {
        n: 3,
        p: 'Một oát (\\(1\\ \\mathrm{W}\\)) là công suất của một máy thực hiện được công',
        options: [
          '\\(1\\ \\mathrm{J}\\) trong \\(1\\) giờ',
          '\\(1\\ \\mathrm{J}\\) trong \\(1\\) phút',
          '\\(1000\\ \\mathrm{J}\\) trong \\(1\\) giây',
          '\\(1\\ \\mathrm{J}\\) trong \\(1\\) giây'
        ],
        correct: 3,
        why: 'Theo định nghĩa công suất \\(\\mathcal{P} = \\dfrac{A}{t}\\), đơn vị oát thỏa mãn \\(1\\ \\mathrm{W} = \\dfrac{1\\ \\mathrm{J}}{1\\ \\mathrm{s}} = 1\\ \\mathrm{J/s}\\), tức là thực hiện được công \\(1\\ \\mathrm{J}\\) trong \\(1\\) giây.'
      },
      {
        n: 4,
        p: 'Gọi \\(A\\) là công, \\(\\mathcal{P}\\) là công suất, \\(t\\) là thời gian thực hiện công. Hệ thức nào đúng?',
        options: [
          '\\(A = \\mathcal{P} \\cdot t\\)',
          '\\(A = \\dfrac{t}{\\mathcal{P}}\\)',
          '\\(A = \\dfrac{\\mathcal{P}}{t}\\)',
          '\\(\\mathcal{P} = A \\cdot t\\)'
        ],
        correct: 0,
        why: 'Từ công thức định nghĩa công suất \\(\\mathcal{P} = \\dfrac{A}{t}\\), nhân hai vế với \\(t\\) ta suy ra công thực hiện là \\(A = \\mathcal{P} \\cdot t\\).'
      },
      {
        n: 5,
        p: 'Muốn biết máy nào làm việc nhanh hơn (thực hiện công nhanh hơn), ta so sánh',
        options: [
          'lực kéo của các máy',
          'công của các máy',
          'khối lượng của các máy',
          'công suất của các máy'
        ],
        correct: 3,
        why: 'Công suất \\(\\mathcal{P} = \\dfrac{A}{t}\\) cho biết công thực hiện được trong một đơn vị thời gian, đặc trưng cho tốc độ thực hiện công. Máy có công suất lớn hơn thì làm việc nhanh hơn.'
      },
      {
        n: 6,
        p: 'Đơn vị nào sau đây không dùng để đo công suất?',
        options: [
          'calo (\\(\\mathrm{cal}\\))',
          'kilôoát (\\(\\mathrm{kW}\\))',
          'oát (\\(\\mathrm{W}\\))',
          'mã lực (\\(\\mathrm{HP}\\))'
        ],
        correct: 0,
        why: 'Calo (\\(\\mathrm{cal}\\)) là đơn vị đo công, nhiệt lượng và năng lượng (\\(1\\ \\mathrm{cal} = 4{,}186\\ \\mathrm{J}\\)), không phải đơn vị công suất. Các đơn vị \\(\\mathrm{W}\\), \\(\\mathrm{kW}\\), \\(\\mathrm{HP}\\) đều dùng để đo công suất.'
      },
      {
        n: 7,
        p: 'Trong công thức tính công \\(A = F \\cdot s\\), đại lượng \\(s\\) là',
        options: [
          'độ cao của vật so với mặt đất',
          'khoảng thời gian lực tác dụng lên vật',
          'quãng đường vật dịch chuyển theo hướng của lực',
          'diện tích mặt bị ép vuông góc với lực'
        ],
        correct: 2,
        why: 'Trong \\(A = F \\cdot s\\), \\(F\\) là độ lớn lực tác dụng và \\(s\\) là quãng đường vật dịch chuyển theo hướng của lực \\(F\\) (chỉ khi nâng vật thẳng đứng thì \\(s\\) mới trùng với độ cao nâng \\(h\\)).'
      },
      {
        n: 8,
        p: 'Nhà máy thủy điện có công suất ghi theo đơn vị mêgaoát (\\(\\mathrm{MW}\\)). \\(1\\ \\mathrm{MW}\\) bằng',
        options: [
          '\\(3\\,600\\,000\\ \\mathrm{W}\\)',
          '\\(1\\,000\\,000\\ \\mathrm{W}\\)',
          '\\(100\\,000\\ \\mathrm{W}\\)',
          '\\(1000\\ \\mathrm{W}\\)'
        ],
        correct: 1,
        why: 'Tiếp đầu ngữ mêga (\\(\\mathrm{M}\\)) biểu thị bội số \\(10^6\\), nên \\(1\\ \\mathrm{MW} = 10^6\\ \\mathrm{W} = 1\\,000\\,000\\ \\mathrm{W}\\). (Lưu ý \\(1000\\ \\mathrm{W} = 1\\ \\mathrm{kW}\\), còn \\(3\\,600\\,000\\ \\mathrm{J} = 1\\ \\mathrm{kWh}\\).)'
      },
      {
        n: 9,
        p: 'Ghép mỗi đại lượng với đơn vị đo của nó: (1) công; (2) công suất; (3) lực; — (a) \\(\\mathrm{N}\\); (b) \\(\\mathrm{W}\\); (c) \\(\\mathrm{J}\\).',
        options: [
          '1–b; 2–c; 3–a',
          '1–a; 2–b; 3–c',
          '1–c; 2–a; 3–b',
          '1–c; 2–b; 3–a'
        ],
        correct: 3,
        why: 'Trong hệ SI: (1) Công có đơn vị là jun (\\(\\mathrm{J}\\)) → 1–c; (2) Công suất có đơn vị là oát (\\(\\mathrm{W}\\)) → 2–b; (3) Lực có đơn vị là niutơn (\\(\\mathrm{N}\\)) → 3–a. Vậy ghép đúng là 1–c; 2–b; 3–a.'
      },
      {
        n: 10,
        p: 'Một người tác dụng lực đẩy vào bức tường nhưng tường đứng yên. Công của lực đẩy đó',
        options: [
          'bằng \\(0\\)',
          'tăng dần theo thời gian đẩy',
          'bằng trọng lượng của tường',
          'bằng độ lớn của lực đẩy'
        ],
        correct: 0,
        why: 'Chỉ có công cơ học khi lực làm vật dịch chuyển (\\(s \\neq 0\\)). Vì bức tường đứng yên (\\(s = 0\\)), nên công của lực đẩy \\(A = F \\cdot 0 = 0\\).'
      },
      {
        n: 11,
        p: 'Đơn vị nào sau đây dùng để đo công?',
        options: [
          '\\(\\mathrm{BTU/h}\\)',
          '\\(\\mathrm{kW}\\)',
          '\\(\\mathrm{BTU}\\)',
          '\\(\\mathrm{HP}\\)'
        ],
        correct: 2,
        why: '\\(\\mathrm{BTU}\\) (British Thermal Unit) là đơn vị đo công/năng lượng (\\(1\\ \\mathrm{BTU} = 1055\\ \\mathrm{J}\\)). Còn \\(\\mathrm{BTU/h}\\), \\(\\mathrm{kW}\\) và \\(\\mathrm{HP}\\) đều là đơn vị đo công suất.'
      }
    ]
  },
  {
    id: 'o2',
    num: 2,
    group: 'vatli',
    groupLabel: 'Năng lượng và sự biến đổi',
    subject: 'Vật lí',
    title: 'Công và công suất',
    level: 'H',
    levelLabel: 'HIỂU',
    sgk: 'SGK Bài 4, tr. 21–24',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Tính một bước: \\(A = F \\cdot s\\); nâng vật \\(A = P \\cdot h = 10m \\cdot h\\); \\(\\mathcal{P} = \\dfrac{A}{t}\\). Nhớ đổi phút, giờ ra giây trước khi thay số.',
      'So sánh: cùng công thì máy/người làm xong trong thời gian ngắn hơn có công suất lớn hơn; cùng thời gian thì ai thực hiện công lớn hơn có công suất lớn hơn.'
    ],
    questions: [
      {
        n: 1,
        p: 'Lực kéo vali có hướng trùng với hướng chuyển động. Nếu quãng đường kéo tăng gấp đôi còn lực kéo giảm một nửa thì công của lực kéo',
        options: [
          'tăng gấp bốn',
          'giảm một nửa',
          'không thay đổi',
          'tăng gấp đôi'
        ],
        correct: 2,
        why: 'Công mới là \\(A\' = F\' \\cdot s\' = \\dfrac{F}{2} \\cdot (2s) = F \\cdot s = A\\). Do đó công của lực kéo không thay đổi.'
      },
      {
        n: 2,
        p: 'Hai công nhân lần lượt nâng đều hai thùng hàng giống nhau lên cùng một sàn xe. Người thứ nhất làm trong \\(4\\ \\mathrm{s}\\), người thứ hai trong \\(8\\ \\mathrm{s}\\). So sánh hai người ta thấy',
        options: [
          'công người thứ nhất gấp đôi, công suất bằng nhau',
          'công người thứ hai gấp đôi, công suất bằng nhau',
          'công bằng nhau, công suất người thứ hai gấp đôi',
          'công bằng nhau, công suất người thứ nhất gấp đôi'
        ],
        correct: 3,
        why: 'Hai thùng hàng giống nhau (cùng trọng lượng \\(P\\)) được nâng lên cùng độ cao \\(h\\), nên công hai người thực hiện bằng nhau: \\(A_1 = A_2 = P \\cdot h\\). Vì \\(t_1 = 4\\ \\mathrm{s} = \\dfrac{1}{2}t_2\\), từ \\(\\mathcal{P} = \\dfrac{A}{t}\\) suy ra công suất người thứ nhất gấp đôi người thứ hai (\\(\\mathcal{P}_1 = 2\\mathcal{P}_2\\)).'
      },
      {
        n: 3,
        p: 'Trường hợp nào sau đây người thực hiện công lớn nhất?',
        options: [
          'Kéo xe bằng lực \\(60\\ \\mathrm{N}\\) đi được \\(5\\ \\mathrm{m}\\) theo hướng của lực',
          'Nâng vật nặng \\(100\\ \\mathrm{N}\\) lên cao \\(2\\ \\mathrm{m}\\)',
          'Nâng vật nặng \\(500\\ \\mathrm{N}\\) lên cao \\(0{,}5\\ \\mathrm{m}\\)',
          'Giữ yên vật nặng \\(1000\\ \\mathrm{N}\\) trên vai trong \\(1\\) phút'
        ],
        correct: 0,
        why: 'Tính công trong từng trường hợp: (A) \\(A = 60 \\cdot 5 = 300\\ \\mathrm{J}\\); (B) \\(A = 100 \\cdot 2 = 200\\ \\mathrm{J}\\); (C) \\(A = 500 \\cdot 0{,}5 = 250\\ \\mathrm{J}\\); (D) vật đứng yên (\\(s = 0\\)) nên \\(A = 0\\ \\mathrm{J}\\). Lớn nhất là A (\\(300\\ \\mathrm{J}\\)).'
      },
      {
        n: 4,
        p: 'Máy A có công suất \\(600\\ \\mathrm{W}\\), máy B có công suất \\(300\\ \\mathrm{W}\\). Để thực hiện cùng một công, thời gian máy B cần dùng',
        options: [
          'gấp \\(4\\) lần thời gian của máy A',
          'gấp \\(2\\) lần thời gian của máy A',
          'bằng một nửa thời gian của máy A',
          'bằng thời gian của máy A'
        ],
        correct: 1,
        why: 'Từ \\(\\mathcal{P} = \\dfrac{A}{t} \\Rightarrow t = \\dfrac{A}{\\mathcal{P}}\\). Với cùng công \\(A\\), thời gian tỉ lệ nghịch với công suất. Máy B có công suất nhỏ bằng một nửa máy A (\\(300\\ \\mathrm{W}\\) so với \\(600\\ \\mathrm{W}\\)) nên cần thời gian gấp \\(2\\) lần.'
      },
      {
        n: 5,
        p: 'Một quạt điện công suất \\(50\\ \\mathrm{W}\\) chạy liên tục trong \\(10\\) phút. Năng lượng quạt tiêu thụ là',
        options: [
          '\\(0{,}5\\ \\mathrm{kJ}\\)',
          '\\(5\\ \\mathrm{kJ}\\)',
          '\\(30\\ \\mathrm{kJ}\\)',
          '\\(300\\ \\mathrm{kJ}\\)'
        ],
        correct: 2,
        why: 'Đổi \\(t = 10\\ \\text{phút} = 10 \\cdot 60 = 600\\ \\mathrm{s}\\). Năng lượng (công) quạt tiêu thụ: \\(A = \\mathcal{P} \\cdot t = 50 \\cdot 600 = 30\\,000\\ \\mathrm{J} = 30\\ \\mathrm{kJ}\\). (Lỗi hay gặp là quên đổi phút ra giây: \\(50 \\cdot 10 = 500\\ \\mathrm{J} = 0{,}5\\ \\mathrm{kJ}\\).)'
      },
      {
        n: 6,
        p: 'Con ngựa kéo xe đi đều được \\(300\\ \\mathrm{m}\\) trong \\(5\\) phút với lực kéo \\(200\\ \\mathrm{N}\\) cùng hướng chuyển động. Công suất của ngựa là',
        options: [
          '\\(60\\ \\mathrm{W}\\)',
          '\\(200\\ \\mathrm{W}\\)',
          '\\(12\\,000\\ \\mathrm{W}\\)',
          '\\(60\\,000\\ \\mathrm{W}\\)'
        ],
        correct: 1,
        why: 'Công ngựa thực hiện: \\(A = F \\cdot s = 200 \\cdot 300 = 60\\,000\\ \\mathrm{J}\\). Thời gian: \\(t = 5\\ \\text{phút} = 300\\ \\mathrm{s}\\). Công suất của ngựa: \\(\\mathcal{P} = \\dfrac{A}{t} = \\dfrac{60\\,000}{300} = 200\\ \\mathrm{W}\\).'
      },
      {
        n: 7,
        p: 'Bốn bạn chạy từ tầng 1 lên tầng 2 của cùng một cầu thang: Lan (\\(40\\ \\mathrm{kg}\\)) hết \\(10\\ \\mathrm{s}\\); Hoa (\\(45\\ \\mathrm{kg}\\)) hết \\(15\\ \\mathrm{s}\\); Minh (\\(50\\ \\mathrm{kg}\\)) hết \\(10\\ \\mathrm{s}\\); Dũng (\\(60\\ \\mathrm{kg}\\)) hết \\(20\\ \\mathrm{s}\\). Bạn có công suất lớn nhất là',
        options: [
          'Minh',
          'Dũng',
          'Lan',
          'Hoa'
        ],
        correct: 0,
        why: 'Công suất khi leo cầu thang cao \\(h\\) là \\(\\mathcal{P} = \\dfrac{10m \\cdot h}{t}\\). Vì cả bốn bạn leo cùng độ cao \\(h\\), ta chỉ cần so sánh tỉ số \\(\\dfrac{m}{t}\\): Lan \\(\\dfrac{40}{10} = 4\\); Hoa \\(\\dfrac{45}{15} = 3\\); Minh \\(\\dfrac{50}{10} = 5\\); Dũng \\(\\dfrac{60}{20} = 3\\). Tỉ số lớn nhất là \\(5\\) của Minh.'
      },
      {
        n: 8,
        p: 'Trên cùng một thửa ruộng, dùng trâu cày mất \\(2\\) giờ, dùng máy cày mất \\(20\\) phút. Công suất của máy cày so với của trâu gấp',
        options: [
          '\\(3\\) lần',
          '\\(1{,}5\\) lần',
          '\\(10\\) lần',
          '\\(6\\) lần'
        ],
        correct: 3,
        why: 'Đổi thời gian trâu cày \\(t_1 = 2\\) giờ \\(= 120\\) phút, còn máy cày \\(t_2 = 20\\) phút. Cùng cày một thửa ruộng (cùng công \\(A\\)), nên \\(\\dfrac{\\mathcal{P}_2}{\\mathcal{P}_1} = \\dfrac{t_1}{t_2} = \\dfrac{120}{20} = 6\\) lần.'
      },
      {
        n: 9,
        p: 'Một bạn nâng thùng sách nặng \\(20\\ \\mathrm{N}\\) từ sàn lên cao \\(0{,}8\\ \\mathrm{m}\\), rồi bưng thùng đi đều theo phương ngang \\(3\\ \\mathrm{m}\\). Công của lực nâng (thẳng đứng) trong cả quá trình là',
        options: [
          '\\(0\\ \\mathrm{J}\\)',
          '\\(16\\ \\mathrm{J}\\)',
          '\\(60\\ \\mathrm{J}\\)',
          '\\(76\\ \\mathrm{J}\\)'
        ],
        correct: 1,
        why: 'Lúc nâng thẳng đứng lên cao \\(0{,}8\\ \\mathrm{m}\\), công của lực nâng là \\(A_1 = P \\cdot h = 20 \\cdot 0{,}8 = 16\\ \\mathrm{J}\\). Lúc bưng đi ngang \\(3\\ \\mathrm{m}\\), lực nâng có phương thẳng đứng vuông góc với hướng dịch chuyển nằm ngang nên \\(A_2 = 0\\). Tổng công là \\(16\\ \\mathrm{J}\\).'
      },
      {
        n: 10,
        p: 'Một thùng hàng trượt sang phải trên sàn ngang, các lực tác dụng được biểu diễn như hình. Những lực không thực hiện công là',
        fig: 'o2-c10',
        options: [
          '\\(\\vec{F}\\) và \\(\\vec{F}_{ms}\\)',
          '\\(\\vec{F}_{ms}\\) và \\(\\vec{N}\\)',
          '\\(\\vec{P}\\) và \\(\\vec{N}\\)',
          '\\(\\vec{F}\\) và \\(\\vec{P}\\)'
        ],
        correct: 2,
        why: 'Thùng hàng chuyển động theo phương ngang sang phải. Trọng lực \\(\\vec{P}\\) (hướng thẳng đứng xuống dưới) và phản lực \\(\\vec{N}\\) (hướng thẳng đứng lên trên) đều vuông góc với hướng chuyển động nên không thực hiện công (\\(A = 0\\)). Trong khi đó lực kéo \\(\\vec{F}\\) và lực ma sát \\(\\vec{F}_{ms}\\) nằm dọc theo phương chuyển động nên có thực hiện công.'
      },
      {
        n: 11,
        p: 'Một máy điều hòa có công suất \\(12\\,000\\ \\mathrm{BTU/h}\\). Biết \\(1\\ \\mathrm{BTU/h} = 0{,}293\\ \\mathrm{W}\\), công suất này bằng',
        options: [
          '\\(351{,}6\\ \\mathrm{W}\\)',
          '\\(3516\\ \\mathrm{W}\\)',
          '\\(12\\,000\\ \\mathrm{W}\\)',
          '\\(40\\,956\\ \\mathrm{W}\\)'
        ],
        correct: 1,
        why: 'Đổi đơn vị trực tiếp: \\(12\\,000\\ \\mathrm{BTU/h} = 12\\,000 \\times 0{,}293\\ \\mathrm{W} = 3516\\ \\mathrm{W}\\). (Lưu ý tránh chia nhầm \\(12\\,000 / 0{,}293 \\approx 40\\,956\\) hoặc lệch dấu phẩy thành \\(351{,}6\\).)'
      },
      {
        n: 12,
        p: 'Trường hợp nào sau đây có công cơ học?',
        options: [
          'Vận động viên đứng yên giữ tạ trên cao',
          'Học sinh ngồi yên đọc sách ở bàn học',
          'Cần cẩu nâng một thùng hàng lên cao',
          'Người đẩy ô tô nhưng ô tô không dịch chuyển'
        ],
        correct: 2,
        why: 'Công cơ học chỉ xuất hiện khi có lực tác dụng lên vật và làm vật dịch chuyển theo hướng không vuông góc với lực. Cần cẩu tác dụng lực nâng kéo thùng hàng đi lên (có lực và có dịch chuyển cùng hướng) nên có công cơ học; các trường hợp A, B, D vật đều đứng yên (\\(s = 0\\)).'
      }
    ]
  },
  {
    id: 'o3',
    num: 3,
    group: 'vatli',
    groupLabel: 'Năng lượng và sự biến đổi',
    subject: 'Vật lí',
    title: 'Khúc xạ ánh sáng',
    level: 'B',
    levelLabel: 'BIẾT',
    sgk: 'SGK Bài 5, tr. 25–29',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Khúc xạ ánh sáng: hiện tượng tia sáng bị lệch khỏi phương truyền ban đầu tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.',
      'Định luật khúc xạ: tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới; từ không khí vào môi trường chiết suất \\(n\\): \\(\\dfrac{\\sin i}{\\sin r} = n\\).',
      'Chiết suất tuyệt đối \\(n = \\dfrac{c}{v}\\), không có đơn vị; tốc độ ánh sáng trong chân không \\(c \\approx 3 \\cdot 10^8\\ \\mathrm{m/s}\\).',
      'Chiết suất tỉ đối: \\(n_{21} = \\dfrac{n_2}{n_1} = \\dfrac{\\sin i}{\\sin r}\\). Chiết suất của chân không là \\(1\\), của không khí xấp xỉ \\(1\\).'
    ],
    questions: [
      {
        n: 1,
        p: 'Hình vẽ mô tả một tia sáng truyền từ không khí tới mặt nước tại \\(I\\). Tia khúc xạ là',
        fig: 'o3-c1',
        options: [
          'tia \\(SI\\)',
          'tia \\(IR\\)',
          'tia \\(IK\\)',
          'tia \\(IN\\)'
        ],
        correct: 2,
        why: 'Trên hình vẽ: \\(SI\\) là tia tới (đi từ không khí tới điểm tới \\(I\\)), \\(IR\\) là tia phản xạ (hắt lại môi trường không khí), \\(NN\'\\) là pháp tuyến tại điểm tới \\(I\\), còn \\(IK\\) là tia truyền vào trong nước và bị gãy khúc so với phương cũ — đó là tia khúc xạ.'
      },
      {
        n: 2,
        p: 'Cũng với hình vẽ ở câu 1, góc tới là góc',
        fig: 'o3-c1',
        options: [
          '\\(\\widehat{SIN}\\)',
          '\\(\\widehat{SIK}\\)',
          '\\(\\widehat{N\'IK}\\)',
          '\\(\\widehat{NIR}\\)'
        ],
        correct: 0,
        why: 'Góc tới \\(i\\) là góc hợp bởi tia tới \\(SI\\) và pháp tuyến \\(IN\\) tại điểm tới \\(I\\), tức là góc \\(\\widehat{SIN}\\). (Còn \\(\\widehat{NIR}\\) là góc phản xạ và \\(\\widehat{N\'IK}\\) là góc khúc xạ \\(r\\).)'
      },
      {
        n: 3,
        p: 'Tia sáng truyền từ không khí vào môi trường trong suốt có chiết suất \\(n\\) với góc tới \\(i\\), góc khúc xạ \\(r\\). Biểu thức đúng là',
        options: [
          '\\(\\dfrac{\\cos i}{\\cos r} = n\\)',
          '\\(\\dfrac{\\sin r}{\\sin i} = n\\)',
          '\\(\\dfrac{i}{r} = n\\)',
          '\\(\\dfrac{\\sin i}{\\sin r} = n\\)'
        ],
        correct: 3,
        why: 'Theo định luật khúc xạ ánh sáng, khi tia sáng truyền từ không khí (\\(n_1 \\approx 1\\)) sang môi trường chiết suất \\(n\\), tỉ số giữa sin góc tới và sin góc khúc xạ bằng chiết suất \\(n\\): \\(\\dfrac{\\sin i}{\\sin r} = n\\).'
      },
      {
        n: 4,
        p: 'Gọi \\(c\\) là tốc độ ánh sáng trong chân không, \\(v\\) là tốc độ ánh sáng trong môi trường chiết suất \\(n\\). Hệ thức đúng là',
        options: [
          '\\(n = \\dfrac{v}{c}\\)',
          '\\(n = \\dfrac{c}{v}\\)',
          '\\(n = c - v\\)',
          '\\(n = c \\cdot v\\)'
        ],
        correct: 1,
        why: 'Chiết suất của một môi trường trong suốt bằng tỉ số giữa tốc độ ánh sáng trong chân không \\(c\\) và tốc độ ánh sáng trong môi trường đó \\(v\\): \\(n = \\dfrac{c}{v}\\). Vì \\(v < c\\) trong các môi trường vật chất nên luôn có \\(n > 1\\).'
      },
      {
        n: 5,
        p: 'Mặt phẳng tới là mặt phẳng chứa',
        options: [
          'tia tới và pháp tuyến tại điểm tới',
          'tia tới và mặt phân cách',
          'pháp tuyến và mặt phân cách',
          'tia phản xạ và mặt phân cách'
        ],
        correct: 0,
        why: 'Theo quy ước quang học, mặt phẳng tới là mặt phẳng được xác định bởi tia tới và đường pháp tuyến vuông góc với mặt phân cách tại điểm tới \\(I\\).'
      },
      {
        n: 6,
        p: 'Phát biểu nào về đơn vị của chiết suất là đúng?',
        options: [
          'Đơn vị của chiết suất là \\(\\mathrm{m/s}\\)',
          'Đơn vị của chiết suất là mét',
          'Chiết suất không có đơn vị',
          'Đơn vị của chiết suất là độ'
        ],
        correct: 2,
        why: 'Vì chiết suất \\(n = \\dfrac{c}{v}\\) (hoặc \\(\\dfrac{\\sin i}{\\sin r}\\)) là tỉ số của hai đại lượng cùng đơn vị (hai tốc độ \\(\\mathrm{m/s}\\)), nên đơn vị triệt tiêu — chiết suất là đại lượng không có đơn vị.'
      },
      {
        n: 7,
        p: 'Điểm tới là',
        options: [
          'điểm mà tia khúc xạ gặp đáy bể',
          'điểm mà tia tới gặp mặt phân cách',
          'điểm phát ra ánh sáng của nguồn',
          'điểm giữa của tia khúc xạ'
        ],
        correct: 1,
        why: 'Điểm tới \\(I\\) là giao điểm của tia sáng tới với mặt phân cách giữa hai môi trường trong suốt, tại đó xảy ra hiện tượng khúc xạ (và phản xạ).'
      },
      {
        n: 8,
        p: 'Tốc độ ánh sáng trong chân không xấp xỉ bằng',
        options: [
          '\\(3 \\cdot 10^8\\ \\mathrm{m/s}\\)',
          '\\(3 \\cdot 10^6\\ \\mathrm{m/s}\\)',
          '\\(340\\ \\mathrm{m/s}\\)',
          '\\(3 \\cdot 10^5\\ \\mathrm{m/s}\\)'
        ],
        correct: 0,
        why: 'Tốc độ ánh sáng trong chân không là \\(c \\approx 3 \\cdot 10^8\\ \\mathrm{m/s}\\) (tương đương \\(300\\,000\\ \\mathrm{km/s}\\)). Chú ý \\(340\\ \\mathrm{m/s}\\) là tốc độ âm thanh trong không khí, còn \\(3 \\cdot 10^5\\ \\mathrm{km/s}\\) mới bằng \\(3 \\cdot 10^8\\ \\mathrm{m/s}\\).'
      },
      {
        n: 9,
        p: 'Trong thí nghiệm tìm hiểu định luật khúc xạ, góc tới và góc khúc xạ được đọc trên',
        options: [
          'lực kế',
          'nhiệt kế',
          'vòng tròn chia độ',
          'đồng hồ bấm giây'
        ],
        correct: 2,
        why: 'Trong bộ thí nghiệm quang học khảo sát định luật khúc xạ (bảng chia độ gắn khối bán trụ thủy tinh/nhựa trong), người ta đọc trực tiếp giá trị góc tới \\(i\\) và góc khúc xạ \\(r\\) trên vòng tròn chia độ (bảng chia độ).'
      },
      {
        n: 10,
        p: 'Trong các chất sau, chất nào có chiết suất lớn nhất?',
        options: [
          'Thủy tinh',
          'Nước',
          'Không khí',
          'Kim cương'
        ],
        correct: 3,
        why: 'Chiết suất tham khảo của các chất: không khí \\(\\approx 1{,}0003\\); nước \\(\\approx 1{,}33\\); thủy tinh thông thường \\(\\approx 1{,}5\\); kim cương \\(\\approx 2{,}42\\). Vậy kim cương có chiết suất lớn nhất (chính vì thế kim cương lấp lánh rất mạnh).'
      },
      {
        n: 11,
        p: 'Khúc xạ ánh sáng là hiện tượng tia sáng',
        options: [
          'truyền theo đường thẳng trong một môi trường trong suốt, đồng nhất',
          'bị lệch khỏi phương truyền ban đầu tại mặt phân cách hai môi trường trong suốt',
          'bị hắt trở lại môi trường cũ khi gặp mặt phân cách hai môi trường',
          'bị giữ lại hoàn toàn khi gặp một vật chắn sáng'
        ],
        correct: 1,
        why: 'Hiện tượng khúc xạ ánh sáng xảy ra khi tia sáng truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác: tia sáng bị gãy khúc (lệch khỏi phương truyền ban đầu) ngay tại mặt phân cách. (A là truyền thẳng; C là phản xạ; D là hấp thụ/chắn sáng.)'
      },
      {
        n: 12,
        p: 'Ánh sáng truyền từ môi trường 1 (chiết suất \\(n_1\\)) sang môi trường 2 (chiết suất \\(n_2\\)). Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 là',
        options: [
          '\\(n_{21} = \\dfrac{n_1}{n_2}\\)',
          '\\(n_{21} = n_1 \\cdot n_2\\)',
          '\\(n_{21} = n_2 - n_1\\)',
          '\\(n_{21} = \\dfrac{n_2}{n_1}\\)'
        ],
        correct: 3,
        why: 'Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 được định nghĩa là \\(n_{21} = \\dfrac{n_2}{n_1}\\), và theo định luật khúc xạ ta cũng có \\(\\dfrac{\\sin i}{\\sin r} = n_{21} = \\dfrac{n_2}{n_1}\\).'
      }
    ]
  },
  {
    id: 'o4',
    num: 4,
    group: 'vatli',
    groupLabel: 'Năng lượng và sự biến đổi',
    subject: 'Vật lí',
    title: 'Khúc xạ ánh sáng',
    level: 'H',
    levelLabel: 'HIỂU',
    sgk: 'SGK Bài 5, tr. 25–29',
    points: '0,25 điểm',
    type: 'mc',
    notes: [
      'Truyền từ môi trường chiết suất nhỏ sang môi trường chiết suất lớn hơn (\\(n_2 > n_1\\)): \\(r < i\\), tia khúc xạ lệch lại gần pháp tuyến, ánh sáng truyền chậm lại. Ngược lại (\\(n_2 < n_1\\)) thì \\(r > i\\), tia lệch ra xa pháp tuyến.',
      'Tính một bước: \\(\\sin r = \\dfrac{\\sin i}{n}\\) (khi chiếu từ không khí vào môi trường chiết suất \\(n\\)); \\(v = \\dfrac{c}{n}\\). Tổng quát: \\(n_1 \\sin i = n_2 \\sin r\\).',
      'Khi góc tới \\(i\\) tăng thì góc khúc xạ \\(r\\) tăng theo, nhưng \\(r\\) không tỉ lệ thuận với \\(i\\) (mà \\(\\sin r\\) mới tỉ lệ thuận với \\(\\sin i\\)).'
    ],
    questions: [
      {
        n: 1,
        p: 'Hình nào sau đây vẽ đúng đường truyền của tia sáng từ không khí (phía trên) vào nước (phía dưới)?',
        fig: 'o4-c1',
        options: [
          'Hình A',
          'Hình B',
          'Hình C',
          'Hình D'
        ],
        correct: 3,
        why: 'Ánh sáng truyền từ không khí (\\(n_1 \\approx 1\\)) vào nước (\\(n_2 \\approx 1{,}33 > n_1\\)) nên theo định luật khúc xạ: tia khúc xạ phải nằm ở bên kia pháp tuyến so với tia tới (loại C) và lệch lại gần pháp tuyến hơn, tức \\(r < i\\) (loại A vì truyền thẳng \\(r = i\\), loại B vì lệch xa pháp tuyến \\(r > i\\)). Chỉ Hình D vẽ đúng.'
      },
      {
        n: 2,
        p: 'Chiếu tia sáng từ không khí vào thủy tinh (\\(n = 1{,}5\\)) với góc tới \\(30^\\circ\\). Góc khúc xạ xấp xỉ bằng',
        options: [
          '\\(15^\\circ\\)',
          '\\(19{,}5^\\circ\\)',
          '\\(20^\\circ\\)',
          '\\(48{,}6^\\circ\\)'
        ],
        correct: 1,
        why: 'Áp dụng \\(\\dfrac{\\sin i}{\\sin r} = n \\Rightarrow \\sin r = \\dfrac{\\sin 30^\\circ}{1{,}5} = \\dfrac{0{,}5}{1{,}5} = \\dfrac{1}{3} \\approx 0{,}3333 \\Rightarrow r \\approx 19{,}5^\\circ\\). Lưu ý: không được lấy góc chia trực tiếp \\(30^\\circ : 1{,}5 = 20^\\circ\\) vì tỉ số bằng \\(n\\) là tỉ số của hàm \\(\\sin\\), không phải tỉ số của góc.'
      },
      {
        n: 3,
        p: 'Chiếu tia sáng từ không khí vào một chất lỏng với góc tới \\(45^\\circ\\) thì góc khúc xạ là \\(32^\\circ\\). Chiết suất của chất lỏng xấp xỉ',
        options: [
          '\\(0{,}75\\)',
          '\\(1{,}20\\)',
          '\\(1{,}33\\)',
          '\\(1{,}41\\)'
        ],
        correct: 2,
        why: 'Áp dụng định luật khúc xạ: \\(n = \\dfrac{\\sin i}{\\sin r} = \\dfrac{\\sin 45^\\circ}{\\sin 32^\\circ} \\approx \\dfrac{0{,}7071}{0{,}5299} \\approx 1{,}33\\). (Bẫy thường gặp là chia thẳng \\(45 : 32 \\approx 1{,}41\\) — đây là cách tính sai.)'
      },
      {
        n: 4,
        p: 'Chiết suất của ethylic alcohol là \\(1{,}36\\). Tốc độ ánh sáng trong chất này xấp xỉ',
        options: [
          '\\(1{,}36 \\cdot 10^8\\ \\mathrm{m/s}\\)',
          '\\(2{,}21 \\cdot 10^8\\ \\mathrm{m/s}\\)',
          '\\(3{,}00 \\cdot 10^8\\ \\mathrm{m/s}\\)',
          '\\(4{,}08 \\cdot 10^8\\ \\mathrm{m/s}\\)'
        ],
        correct: 1,
        why: 'Từ công thức \\(n = \\dfrac{c}{v}\\), ta tính được tốc độ ánh sáng trong ethylic alcohol: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\cdot 10^8}{1{,}36} \\approx 2{,}21 \\cdot 10^8\\ \\mathrm{m/s}\\). (Luôn kiểm tra nhanh: tốc độ trong môi trường phải nhỏ hơn \\(c = 3 \\cdot 10^8\\ \\mathrm{m/s}\\), nên loại ngay C và D.)'
      },
      {
        n: 5,
        p: 'Một người đứng trên bờ nhìn thấy con cá dưới nước. Muốn phóng lao trúng cá, người đó phải nhắm vào',
        options: [
          'đúng vị trí nhìn thấy cá',
          'mặt nước ngay trên con cá',
          'phía trên vị trí nhìn thấy cá',
          'phía dưới vị trí nhìn thấy cá'
        ],
        correct: 3,
        why: 'Tia sáng từ con cá đi từ nước ra không khí bị khúc xạ lệch ra xa pháp tuyến. Mắt nhìn theo đường kéo dài của tia khúc xạ nên thấy ảnh ảo của cá nằm cao hơn (nông hơn) vị trí thật của con cá. Do đó muốn đâm trúng cá thật phải nhắm xuống phía dưới vị trí nhìn thấy cá.'
      },
      {
        n: 6,
        p: 'Cho chiết suất của một số chất: nước \\(1{,}33\\); dầu ăn \\(1{,}47\\); thủy tinh \\(1{,}52\\); kim cương \\(2{,}42\\). Ánh sáng truyền nhanh nhất trong',
        options: [
          'nước',
          'dầu ăn',
          'thủy tinh',
          'kim cương'
        ],
        correct: 0,
        why: 'Theo \\(v = \\dfrac{c}{n}\\), tốc độ ánh sáng \\(v\\) tỉ lệ nghịch với chiết suất \\(n\\). Trong bốn chất đã cho, nước có chiết suất nhỏ nhất (\\(1{,}33\\)) nên ánh sáng truyền trong nước nhanh nhất.'
      },
      {
        n: 7,
        p: 'Chiếu tia sáng từ không khí vào nước, đo được: \\(i = 20^\\circ, r = 14{,}9^\\circ\\); \\(i = 40^\\circ, r = 28{,}8^\\circ\\); \\(i = 60^\\circ, r = 40{,}5^\\circ\\). Khi \\(i = 50^\\circ\\) thì \\(r\\) có thể là',
        options: [
          '\\(20{,}0^\\circ\\)',
          '\\(35{,}1^\\circ\\)',
          '\\(45{,}0^\\circ\\)',
          '\\(50{,}0^\\circ\\)'
        ],
        correct: 1,
        why: 'Khi góc tới \\(i\\) tăng thì góc khúc xạ \\(r\\) cũng tăng đồng biến. Vì \\(40^\\circ < 50^\\circ < 60^\\circ\\) nên \\(r\\) phải nằm giữa \\(28{,}8^\\circ\\) và \\(40{,}5^\\circ\\). Trong bốn đáp án chỉ có \\(35{,}1^\\circ\\) nằm trong khoảng này (kiểm tra bằng công thức: \\(\\sin r = \\dfrac{\\sin 50^\\circ}{1{,}33} \\approx 0{,}576 \\Rightarrow r \\approx 35{,}2^\\circ\\)).'
      },
      {
        n: 8,
        p: 'Một tia sáng truyền xiên góc từ không khí tới mặt nước, vừa bị phản xạ vừa bị khúc xạ. Nhận xét nào đúng?',
        options: [
          'Góc phản xạ bằng góc tới, góc khúc xạ nhỏ hơn góc tới',
          'Góc phản xạ và góc khúc xạ đều nhỏ hơn góc tới',
          'Góc phản xạ và góc khúc xạ đều bằng góc tới',
          'Góc phản xạ nhỏ hơn góc tới, góc khúc xạ bằng góc tới'
        ],
        correct: 0,
        why: 'Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới (\\(i\' = i\\)). Đồng thời tia sáng đi từ không khí (\\(n_1 \\approx 1\\)) sang nước (\\(n_2 \\approx 1{,}33 > n_1\\)) nên tia khúc xạ lệch gần pháp tuyến: góc khúc xạ nhỏ hơn góc tới (\\(r < i\\)).'
      },
      {
        n: 9,
        p: 'Chiếu một tia sáng xiên góc qua tấm kính phẳng có hai mặt song song đặt trong không khí. Tia sáng ló ra khỏi tấm kính',
        options: [
          'vuông góc với tia tới',
          'lệch gần pháp tuyến hơn tia tới',
          'song song với tia tới',
          'trùng với pháp tuyến'
        ],
        correct: 2,
        why: 'Tia sáng bị khúc xạ hai lần ở hai mặt song song: lần 1 từ không khí vào kính (\\(\\sin i_1 = n \\sin r_1\\)); vì hai mặt song song nên góc tới mặt 2 là \\(i_2 = r_1\\); lần 2 từ kính ra không khí (\\(n \\sin i_2 = \\sin r_2\\)). Suy ra \\(\\sin r_2 = \\sin i_1 \\Rightarrow r_2 = i_1\\): tia ló ra song song với tia tới (chỉ bị dịch chuyển ngang một đoạn nhỏ).'
      },
      {
        n: 10,
        p: 'Chiếu tia sáng từ không khí với cùng góc tới \\(40^\\circ\\) vào hai chất \\(X\\) và \\(Y\\), góc khúc xạ lần lượt là \\(28^\\circ\\) và \\(25^\\circ\\). Kết luận đúng là',
        options: [
          'chiết suất của \\(X\\) lớn hơn của \\(Y\\)',
          'chiết suất của \\(X\\) và \\(Y\\) bằng nhau',
          'ánh sáng truyền trong \\(Y\\) nhanh hơn trong \\(X\\)',
          'chiết suất của \\(Y\\) lớn hơn của \\(X\\)'
        ],
        correct: 3,
        why: 'Từ \\(n = \\dfrac{\\sin i}{\\sin r}\\), với cùng góc tới \\(i = 40^\\circ\\), chất nào làm tia sáng lệch gần pháp tuyến hơn (góc khúc xạ \\(r\\) nhỏ hơn) thì \\(\\sin r\\) nhỏ hơn, suy ra chiết suất \\(n\\) lớn hơn. Vì \\(r_Y = 25^\\circ < r_X = 28^\\circ\\) nên \\(n_Y > n_X\\) (và tốc độ ánh sáng trong \\(Y\\) chậm hơn trong \\(X\\)).'
      },
      {
        n: 11,
        p: 'Hiện tượng nào sau đây được giải thích bằng sự khúc xạ ánh sáng?',
        options: [
          'Nhìn thấy ảnh của mình trong gương',
          'Bóng tối xuất hiện phía sau vật chắn sáng',
          'Đáy bể bơi trông nông hơn thực tế',
          'Bóng cây in trên sân khi trời nắng'
        ],
        correct: 2,
        why: 'Tia sáng từ đáy bể đi từ nước ra không khí bị khúc xạ lệch xa pháp tuyến trước khi tới mắt, làm mắt thấy ảnh của đáy bể nằm cao hơn vị trí thật nên bể trông nông hơn. (A là phản xạ ánh sáng; B và D là định luật truyền thẳng ánh sáng.)'
      },
      {
        n: 12,
        p: 'Cắm nghiêng một chiếc thìa vào cốc nước rồi nhìn từ phía trên. Phần thìa ngập trong nước trông',
        options: [
          'như bị gãy ở mặt nước và cao hơn vị trí thật',
          'như bị gãy ở mặt nước và sâu hơn vị trí thật',
          'biến mất vì ánh sáng không ra khỏi nước',
          'thẳng với phần ở trên và dài hơn thật'
        ],
        correct: 0,
        why: 'Ánh sáng từ phần thìa ngập trong nước truyền ra không khí bị khúc xạ lệch ra xa pháp tuyến. Mắt nhìn theo đường kéo dài của tia khúc xạ thấy ảnh ảo của phần thìa dưới nước bị nâng lên cao hơn vị trí thật, tạo cảm giác chiếc thìa bị gãy ngay tại mặt nước.'
      },
      {
        n: 13,
        p: 'Tia sáng truyền xiên góc từ nước (\\(n_1 = 1{,}33\\)) sang thủy tinh (\\(n_2 = 1{,}52\\)). Nhận xét nào đúng?',
        options: [
          '\\(n_{21} > 1\\), tia khúc xạ lệch ra xa pháp tuyến',
          '\\(n_{21} < 1\\), tia khúc xạ lệch lại gần pháp tuyến',
          '\\(n_{21} < 1\\), tia khúc xạ lệch ra xa pháp tuyến',
          '\\(n_{21} > 1\\), tia khúc xạ lệch lại gần pháp tuyến'
        ],
        correct: 3,
        why: 'Chiết suất tỉ đối \\(n_{21} = \\dfrac{n_2}{n_1} = \\dfrac{1{,}52}{1{,}33} \\approx 1{,}14 > 1\\). Từ \\(\\dfrac{\\sin i}{\\sin r} = n_{21} > 1 \\Rightarrow \\sin r < \\sin i \\Rightarrow r < i\\), nên tia khúc xạ lệch lại gần pháp tuyến.'
      },
      {
        n: 14,
        p: 'Đặt đồng xu ở đáy một cốc sứ sao cho mắt vừa không nhìn thấy đồng xu. Giữ yên mắt và cốc, rót nước vào thì lại nhìn thấy đồng xu, vì',
        options: [
          'mặt nước phản xạ ánh sáng tới mắt như một chiếc gương',
          'tia sáng từ đồng xu đổi phương khi ra khỏi mặt nước rồi đến mắt',
          'nước đẩy đồng xu nổi lên phía trên một đoạn',
          'nước tự phát ra ánh sáng và chiếu tới mắt'
        ],
        correct: 1,
        why: 'Khi chưa có nước, tia sáng từ đồng xu truyền thẳng bị thành cốc chắn nên không tới được mắt. Khi rót nước vào, tia sáng từ đồng xu đi lên tới mặt nước thì bị khúc xạ (đổi phương, lệch xa pháp tuyến), vượt qua mép cốc đi tới mắt, giúp mắt thấy ảnh đồng xu ở vị trí cao hơn vị trí thật.'
      },
      {
        n: 15,
        p: 'Chiếu tia sáng xiên góc từ nước ra không khí và thấy có tia khúc xạ trong không khí. So với góc tới, góc khúc xạ',
        options: [
          'lớn hơn, tia khúc xạ lệch gần pháp tuyến hơn',
          'bằng góc tới, tia sáng truyền thẳng',
          'nhỏ hơn, tia khúc xạ lệch gần pháp tuyến hơn',
          'lớn hơn, tia khúc xạ lệch xa pháp tuyến hơn'
        ],
        correct: 3,
        why: 'Ánh sáng truyền từ môi trường chiết suất lớn (nước, \\(n_1 \\approx 1{,}33\\)) sang môi trường chiết suất nhỏ (không khí, \\(n_2 \\approx 1\\)) nên \\(n_{21} = \\dfrac{n_2}{n_1} < 1\\). Do đó \\(\\sin r > \\sin i \\Rightarrow r > i\\): góc khúc xạ lớn hơn góc tới và tia khúc xạ lệch ra xa pháp tuyến hơn.'
      }
    ]
  }
);
