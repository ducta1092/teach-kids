// Phần A · Ô 13: Kiến thức tổng hợp KHTN (Đúng/Sai) – 23 câu × 4 ý = 92 ý.
// Mọi ý (cả Đúng lẫn Sai) đều có giải thích chi tiết.
window.KHTN9_COMMON = window.KHTN9_COMMON || { meta: {}, figures: {}, units: [], exams: [] };

window.KHTN9_COMMON.units.push({
  id: 'o13',
  num: 13,
  group: 'tonghop',
  groupLabel: 'Kiến thức tổng hợp KHTN',
  subject: 'Tổng hợp',
  title: 'Kiến thức tổng hợp KHTN (Đúng/Sai)',
  level: 'BH',
  levelLabel: 'BIẾT + HIỂU',
  sgk: 'Tổng hợp KHTN lớp 6–9 (trọng tâm lớp 8–9)',
  points: '1,00 điểm (4 ý × 0,25đ)',
  type: 'tf',
  notes: [
    'Mỗi câu có \\(4\\) ý (a, b, c, d), mỗi ý đúng được \\(0{,}25\\) điểm: gồm \\(2\\) ý mức Biết [B] và \\(2\\) ý mức Hiểu [H]. Cần xét độc lập từng ý.',
    'Khi gặp các từ khẳng định tuyệt đối như “luôn”, “mọi”, “tất cả”, “chỉ”: hãy tìm một trường hợp ngoại lệ để kiểm chứng.',
    'Khi gặp các từ chỉ quan hệ nhân quả như “vì”, “do”, “nên”: phải kiểm tra cả phần nguyên nhân lẫn phần kết quả, không chỉ thấy kết quả đúng mà vội chọn Đúng.'
  ],
  questions: [
    {
      n: 1,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Đơn vị đo áp suất là pascal (\\(\\mathrm{Pa}\\)).',
          why: 'ĐÚNG. Trong hệ đo lường SI, đơn vị của áp suất là pascal, kí hiệu \\(\\mathrm{Pa}\\) (\\(1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^2}\\)).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Pha loãng dung dịch acid bằng nước thì pH của dung dịch giảm xuống.',
          why: 'SAI. Dung dịch acid có \\(\\mathrm{pH} < 7\\), độ acid càng lớn thì pH càng nhỏ. Khi pha loãng bằng nước, nồng độ acid giảm (độ acid yếu đi) nên pH TĂNG lên, tiến dần về \\(7\\).'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Khối lượng phân tử của nước là \\(18\\ \\mathrm{amu}\\).',
          why: 'ĐÚNG. Nước có công thức hóa học \\(\\mathrm{H_2O}\\), khối lượng phân tử là \\(2 \\times 1 + 16 = 18\\ \\mathrm{amu}\\).'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Ban đêm, cây xanh trong phòng kín chỉ quang hợp, không hô hấp.',
          why: 'SAI. Ngược lại: cây xanh hô hấp suốt cả ngày lẫn đêm (lấy \\(\\mathrm{O_2}\\), thải \\(\\mathrm{CO_2}\\)); ban đêm không có ánh sáng nên cây KHÔNG quang hợp được (vì vậy không nên để nhiều chậu cây xanh trong phòng ngủ đóng kín ban đêm).'
        }
      ]
    },
    {
      n: 2,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: true,
          text: 'Treo một vật vào lực kế rồi nhúng vật vào nước thì số chỉ của lực kế giảm.',
          why: 'ĐÚNG. Khi nhúng vật vào nước, vật chịu thêm lực đẩy Archimedes hướng thẳng đứng từ dưới lên trên ngược chiều với trọng lực, nên số chỉ của lực kế giảm đi (\\(F = P - F_A < P\\)).'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Nguyên tử gồm hạt nhân và vỏ electron.',
          why: 'ĐÚNG. Cấu tạo nguyên tử gồm hạt nhân ở tâm (mang điện tích dương, gồm proton và neutron) và lớp vỏ gồm các electron mang điện tích âm chuyển động xung quanh hạt nhân.'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Tim người bình thường có \\(4\\) ngăn.',
          why: 'ĐÚNG. Tim người có \\(4\\) ngăn rõ rệt gồm \\(2\\) tâm nhĩ ở trên (tâm nhĩ trái, tâm nhĩ phải) và \\(2\\) tâm thất ở dưới (tâm thất trái, tâm thất phải), giúp máu giàu \\(\\mathrm{O_2}\\) và máu giàu \\(\\mathrm{CO_2}\\) không pha trộn.'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Đinh sắt để trong không khí khô gỉ nhanh hơn để trong không khí ẩm.',
          why: 'SAI. Quá trình ăn mòn (gỉ) sắt xảy ra mạnh khi sắt tiếp xúc đồng thời với oxygen và nước (hơi ẩm). Vì vậy đinh sắt để trong không khí ẩm gỉ nhanh hơn nhiều so với trong không khí khô.'
        }
      ]
    },
    {
      n: 3,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Cường độ dòng điện được đo bằng vôn kế.',
          why: 'SAI. Cường độ dòng điện (đơn vị ampe, \\(\\mathrm{A}\\)) được đo bằng AMPE KẾ (mắc nối tiếp); còn vôn kế (mắc song song) dùng để đo hiệu điện thế (đơn vị vôn, \\(\\mathrm{V}\\)).'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Khí chiếm thể tích lớn nhất trong không khí là nitrogen.',
          why: 'ĐÚNG. Thành phần theo thể tích của không khí khô gồm khoảng \\(78\\%\\) khí nitrogen (\\(\\mathrm{N_2}\\)), \\(21\\%\\) khí oxygen (\\(\\mathrm{O_2}\\)) và khoảng \\(1\\%\\) các khí khác (argon, \\(\\mathrm{CO_2}\\), hơi nước…).'
        },
        {
          key: 'c', level: 'H', answer: false,
          text: 'Có giọt nước bám bên ngoài cốc nước đá là do nước thấm qua thành cốc.',
          why: 'SAI. Thủy tinh không cho nước thấm qua; các giọt nước bên ngoài cốc là do hơi nước sẵn có trong không khí xung quanh gặp thành cốc lạnh bị NGƯNG TỤ thành giọt lỏng.'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Nên dùng muối iodine khi nấu ăn vì thiếu iodine thì tuyến giáp có thể to ra, gây bệnh bướu cổ.',
          why: 'ĐÚNG. Iodine là nguyên liệu thiết yếu để tuyến giáp tổng hợp hormone thyroxine. Khi thiếu iodine kéo dài, tuyến giáp phải hoạt động mạnh và phì đại để cố thu nhận thêm iodine, gây bệnh bướu cổ.'
        }
      ]
    },
    {
      n: 4,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: false,
          text: 'Sục khí \\(\\mathrm{CO_2}\\) vào nước vôi trong thì nước vôi vẩn đục do tạo thành \\(\\mathrm{CaCl_2}\\).',
          why: 'SAI. Nước vôi trong là dung dịch \\(\\mathrm{Ca(OH)_2}\\). Phản ứng \\(\\mathrm{CO_2 + Ca(OH)_2 \\longrightarrow CaCO_3\\downarrow + H_2O}\\) tạo kết tủa trắng là \\(\\mathrm{CaCO_3}\\) (calcium carbonate), không phải \\(\\mathrm{CaCl_2}\\) (hơn nữa \\(\\mathrm{CaCl_2}\\) tan tốt và phản ứng không hề có nguyên tố \\(\\mathrm{Cl}\\)).'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Phân tử DNA có cấu trúc xoắn kép gồm hai mạch.',
          why: 'ĐÚNG. Phân tử DNA là chuỗi xoắn kép gồm hai mạch polynucleotide song song, ngược chiều, xoắn đều quanh một trục tưởng tượng và liên kết với nhau bằng liên kết hydrogen theo nguyên tắc bổ sung.'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Hai xe cùng khối lượng, xe nào có tốc độ gấp \\(3\\) lần thì động năng gấp \\(9\\) lần.',
          why: 'ĐÚNG. Theo công thức động năng \\(W_\\text{đ} = \\dfrac{1}{2}mv^2\\), động năng tỉ lệ thuận với bình phương tốc độ. Cùng khối lượng \\(m\\), khi \\(v\\) tăng \\(3\\) lần thì \\(v^2\\) tăng \\(3^2 = 9\\) lần, nên động năng tăng \\(9\\) lần.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Thành phần chính của muối ăn là \\(\\mathrm{NaCl}\\).',
          why: 'ĐÚNG. Thành phần chính của muối ăn là sodium chloride, công thức hóa học là \\(\\mathrm{NaCl}\\).'
        }
      ]
    },
    {
      n: 5,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Âm truyền trong chân không với tốc độ khoảng \\(340\\ \\mathrm{m/s}\\).',
          why: 'SAI. Sóng âm là sóng cơ học cần môi trường vật chất đàn hồi (rắn, lỏng, khí) để lan truyền nên KHÔNG truyền được trong chân không. \\(340\\ \\mathrm{m/s}\\) là tốc độ truyền âm trong không khí ở khoảng \\(20^\\circ\\mathrm{C}\\).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Trong chuỗi thức ăn cỏ \\(\\to\\) thỏ \\(\\to\\) cáo, cáo là sinh vật tiêu thụ bậc \\(1\\).',
          why: 'SAI. Trong chuỗi thức ăn này: cỏ là sinh vật sản xuất; thỏ ăn cỏ là sinh vật tiêu thụ bậc \\(1\\); cáo ăn thỏ là sinh vật tiêu thụ bậc \\(2\\).'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Bón vôi có thể làm giảm độ chua của đất.',
          why: 'ĐÚNG. Đất chua chứa nhiều acid (\\(\\mathrm{pH} < 7\\)). Vôi sống (\\(\\mathrm{CaO}\\)) hoặc vôi tôi (\\(\\mathrm{Ca(OH)_2}\\)) có tính base sẽ trung hòa lượng acid dư trong đất, làm tăng pH và giảm độ chua của đất.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Trong hệ sinh thái, thực vật là sinh vật sản xuất.',
          why: 'ĐÚNG. Thực vật có khả năng quang hợp, sử dụng năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ từ \\(\\mathrm{CO_2}\\) và nước, đóng vai trò là sinh vật sản xuất cung cấp nguồn thức ăn đầu tiên cho hệ sinh thái.'
        }
      ]
    },
    {
      n: 6,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Chất xúc tác làm tăng tốc độ phản ứng nhưng vẫn giữ nguyên về khối lượng và tính chất hóa học sau phản ứng.',
          why: 'ĐÚNG. Đây chính là định nghĩa chuẩn của chất xúc tác trong hóa học lớp 8: làm tăng tốc độ phản ứng hóa học nhưng không bị tiêu hao và còn nguyên về khối lượng cũng như tính chất hóa học sau khi phản ứng kết thúc.'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Dây dẫn nóng lên khi có dòng điện chạy qua là do tác dụng hóa học của dòng điện.',
          why: 'SAI. Dây dẫn nóng lên khi có dòng điện chạy qua là biểu hiện của TÁC DỤNG NHIỆT của dòng điện (tác dụng hóa học là điện phân dung dịch muối/mạ điện).'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Hệ nhóm máu ABO ở người gồm các nhóm \\(\\mathrm{A, B, AB}\\) và \\(\\mathrm{O}\\).',
          why: 'ĐÚNG. Căn cứ vào sự có mặt của kháng nguyên \\(\\mathrm{A, B}\\) trên bề mặt hồng cầu, hệ nhóm máu ABO ở người chia thành \\(4\\) nhóm: \\(\\mathrm{A, B, AB}\\) và \\(\\mathrm{O}\\).'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Trong nồi áp suất, nước sôi ở nhiệt độ cao hơn \\(100^\\circ\\mathrm{C}\\).',
          why: 'ĐÚNG. Nhiệt độ sôi của chất lỏng tăng khi áp suất trên mặt thoáng tăng. Nồi áp suất đậy kín giữ hơi nước làm áp suất bên trong lớn hơn áp suất khí quyển (\\(1\\ \\mathrm{atm}\\)), nên nước sôi ở khoảng \\(115\\text{–}120^\\circ\\mathrm{C}\\), giúp thức ăn nhanh chín.'
        }
      ]
    },
    {
      n: 7,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: true,
          text: 'Đốt than để sưởi trong phòng kín có thể gây ngộ độc khí \\(\\mathrm{CO}\\).',
          why: 'ĐÚNG. Khi đốt than trong phòng kín thiếu oxygen, carbon cháy không hoàn toàn sinh ra khí \\(\\mathrm{CO}\\) (carbon monoxide) không màu, không mùi nhưng cực độc vì gắn chặt với hemoglobin ngăn hồng cầu vận chuyển oxygen.'
        },
        {
          key: 'b', level: 'B', answer: false,
          text: '\\(\\mathrm{Fe}\\) là kí hiệu hóa học của kẽm.',
          why: 'SAI. \\(\\mathrm{Fe}\\) (Ferrum) là kí hiệu hóa học của SẮT (iron); kí hiệu hóa học của kẽm (zinc) là \\(\\mathrm{Zn}\\).'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Cùng một quyển sách, đặt ở tầng \\(5\\) thì thế năng trọng trường (mốc ở mặt đất) lớn hơn khi đặt ở tầng \\(2\\).',
          why: 'ĐÚNG. Thế năng trọng trường \\(W_t = P \\cdot h = 10m \\cdot h\\) tỉ lệ thuận với độ cao \\(h\\) so với mốc. Tầng \\(5\\) cao hơn tầng \\(2\\) nên cùng quyển sách đặt ở tầng \\(5\\) có thế năng trọng trường lớn hơn.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Trao đổi khí giữa cơ thể người với không khí diễn ra ở phổi.',
          why: 'ĐÚNG. Phổi (cụ thể là hàng trăm triệu phế nang có mạng lưới mao mạch dày đặc bao quanh) là cơ quan chính thực hiện trao đổi khí \\(\\mathrm{O_2}\\) và \\(\\mathrm{CO_2}\\) giữa cơ thể với môi trường ngoài.'
        }
      ]
    },
    {
      n: 8,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Khi cân bằng, kim nam châm tự do chỉ hướng Đông – Tây.',
          why: 'SAI. Do chịu tác dụng của từ trường Trái Đất, khi nằm cân bằng tự do, kim nam châm luôn định hướng BẮC – NAM (cực Bắc của kim chỉ về hướng Bắc địa lí, cực Nam chỉ về hướng Nam địa lí).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Trên đồng ruộng, khi số lượng rắn giảm mạnh thì số lượng chuột thường giảm theo.',
          why: 'SAI. Rắn là thiên địch ăn chuột. Khi số lượng rắn giảm mạnh, chuột mất kẻ thù săn mồi nên số lượng chuột thường TĂNG mạnh, gây hại mùa màng.'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Thả đá vôi vào cốc đựng dung dịch \\(\\mathrm{HCl}\\) đặt trên cân, số chỉ của cân giảm dần.',
          why: 'ĐÚNG. Phản ứng \\(\\mathrm{CaCO_3 + 2\\,HCl \\longrightarrow CaCl_2 + H_2O + CO_2\\uparrow}\\) sinh ra khí \\(\\mathrm{CO_2}\\) bay ra khỏi cốc hở vào không khí. Do lượng chất trong cốc giảm đi bằng khối lượng khí \\(\\mathrm{CO_2}\\) thoát ra nên số chỉ của cân giảm dần.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Vitamin C có nhiều trong cam, chanh, ổi.',
          why: 'ĐÚNG. Các loại trái cây tươi có vị chua nhẹ hoặc giàu dưỡng chất như cam, chanh, bưởi, ổi, rau xanh chứa rất nhiều vitamin C giúp tăng sức đề kháng và chống oxi hóa.'
        }
      ]
    },
    {
      n: 9,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: false,
          text: 'Dùng đòn bẩy, cánh tay đòn của lực càng dài thì lực cần dùng càng lớn.',
          why: 'SAI. Theo điều kiện cân bằng đòn bẩy (moment lực \\(M = F \\cdot d\\)), muốn tạo cùng một moment lực để nâng vật, cánh tay đòn \\(d\\) càng DÀI thì độ lớn lực \\(F\\) cần dùng càng NHỎ (được lợi về lực).'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Nhiệt độ cơ thể người khỏe mạnh khoảng \\(37^\\circ\\mathrm{C}\\).',
          why: 'ĐÚNG. Thân nhiệt bình thường của người khỏe mạnh được duy trì ổn định quanh mức \\(36{,}5^\\circ\\mathrm{C}\\text{–}37^\\circ\\mathrm{C}\\).'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Tất cả các oxide đều tan được trong nước.',
          why: 'SAI. Chú ý từ tuyệt đối “tất cả”: có rất nhiều oxide KHÔNG tan trong nước, ví dụ các oxide kim loại như \\(\\mathrm{CuO}\\), \\(\\mathrm{Fe_2O_3}\\), \\(\\mathrm{Al_2O_3}\\), \\(\\mathrm{MgO}\\) hay oxide phi kim như \\(\\mathrm{SiO_2}\\) (cát), \\(\\mathrm{CO}\\).'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Trồng xen cây họ Đậu giúp đất giàu đạm hơn nhờ vi khuẩn sống ở nốt sần của rễ.',
          why: 'ĐÚNG. Vi khuẩn cố định đạm (Rhizobium) sống cộng sinh trong các nốt sần ở rễ cây họ Đậu có khả năng chuyển hóa khí \\(\\mathrm{N_2}\\) tự do trong không khí thành các hợp chất đạm (\\(\\mathrm{NH_4^+}\\)) cung cấp cho cây và làm giàu đạm cho đất.'
        }
      ]
    },
    {
      n: 10,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Dải màu biến thiên liên tục từ đỏ đến tím thu được khi ánh sáng trắng qua lăng kính là quang phổ của ánh sáng trắng.',
          why: 'ĐÚNG. Khi chiếu chùm ánh sáng trắng qua lăng kính, ánh sáng bị tán sắc thành dải màu liên tục đỏ–cam–vàng–lục–lam–chàm–tím gọi là quang phổ của ánh sáng trắng.'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Khi đứng một chân, áp suất người tác dụng lên sàn nhỏ hơn khi đứng hai chân.',
          why: 'SAI. Áp suất \\(p = \\dfrac{F}{S}\\). Khi đứng một chân hay hai chân, áp lực \\(F\\) vẫn bằng trọng lượng của người (không đổi), nhưng đứng một chân diện tích bị ép \\(S\\) giảm đi một nửa nên áp suất lên sàn TĂNG GẤP ĐÔI (lớn hơn).'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Nhúng đinh sắt vào dung dịch \\(\\mathrm{CuSO_4}\\) thì có lớp kim loại màu đỏ bám vào đinh.',
          why: 'ĐÚNG. Sắt hoạt động hóa học mạnh hơn đồng nên đẩy đồng ra khỏi dung dịch muối: \\(\\mathrm{Fe + CuSO_4 \\longrightarrow FeSO_4 + Cu\\downarrow}\\). Kim loại đồng (\\(\\mathrm{Cu}\\)) sinh ra có màu đỏ nâu bám lên bề mặt đinh sắt.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Bạch cầu tham gia bảo vệ cơ thể chống lại mầm bệnh.',
          why: 'ĐÚNG. Bạch cầu là thành phần nòng cốt của hệ miễn dịch, bảo vệ cơ thể chống lại vi khuẩn, virus và tác nhân lạ thông qua thực bào, tiết kháng thể và phá hủy tế bào nhiễm bệnh.'
        }
      ]
    },
    {
      n: 11,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Đơn vị đo điện trở là ôm (\\(\\Omega\\)).',
          why: 'ĐÚNG. Trong hệ SI, điện trở \\(R = \\dfrac{U}{I}\\) có đơn vị đo là ôm, kí hiệu \\(\\Omega\\) (\\(1\\ \\Omega = 1\\ \\mathrm{V/A}\\)).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Dùng bột sắt thay cho đinh sắt (cùng khối lượng) thì phản ứng với dung dịch acid xảy ra chậm hơn.',
          why: 'SAI. Cùng khối lượng, bột sắt có tổng diện tích bề mặt tiếp xúc với dung dịch acid lớn hơn rất nhiều so với đinh sắt nguyên khối, nên tốc độ phản ứng xảy ra NHANH HƠN nhiều.'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Đặt một vật rất gần thấu kính hội tụ, trong khoảng tiêu cự, thì thu được ảnh ảo lớn hơn vật.',
          why: 'ĐÚNG. Khi đặt vật trong khoảng tiêu cự (\\(d < f\\)) của thấu kính hội tụ, ảnh thu được là ảnh ảo, cùng chiều và lớn hơn vật — đây chính là nguyên tắc hoạt động của kính lúp.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Protein được cấu tạo từ các amino acid.',
          why: 'ĐÚNG. Protein là hợp chất hữu cơ cao phân tử (polymer sinh học) được cấu tạo từ hàng trăm đến hàng nghìn đơn phân amino acid liên kết với nhau bằng liên kết peptide.'
        }
      ]
    },
    {
      n: 12,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Tinh bột làm dung dịch iodine chuyển sang màu xanh tím.',
          why: 'ĐÚNG. Phản ứng đặc trưng dùng để nhận biết tinh bột là nhỏ dung dịch iodine (\\(\\mathrm{I_2}\\)) vào, hỗn hợp lập tức chuyển sang màu xanh tím đặc trưng.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Đưa nam châm lại gần một cuộn dây dẫn kín thì trong cuộn dây xuất hiện dòng điện cảm ứng.',
          why: 'ĐÚNG. Khi đưa nam châm lại gần cuộn dây dẫn kín, số đường sức từ xuyên qua tiết diện cuộn dây tăng lên (biến thiên), làm xuất hiện dòng điện cảm ứng trong cuộn dây (hiện tượng cảm ứng điện từ).'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Từ một tế bào mẹ \\(2n\\), nguyên phân tạo ra hai tế bào con có bộ nhiễm sắc thể \\(n\\).',
          why: 'SAI. Nguyên phân giữ nguyên bộ nhiễm sắc thể: từ \\(1\\) tế bào mẹ \\(2n\\) tạo ra \\(2\\) tế bào con đều có bộ nhiễm sắc thể LƯỠNG BỘI \\(2n\\) giống hệt nhau và giống tế bào mẹ. (Chỉ giảm phân mới tạo tế bào con \\(n\\).)'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Sơn hoặc mạ lên bề mặt đồ vật bằng sắt giúp hạn chế gỉ.',
          why: 'ĐÚNG. Lớp sơn hoặc lớp mạ kim loại (kẽm, crom, thiếc…) tạo thành màng ngăn cách bề mặt sắt với oxygen và hơi ẩm trong không khí, nhờ đó chống/hạn chế sự ăn mòn và gỉ sét.'
        }
      ]
    },
    {
      n: 13,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: false,
          text: 'Kim loại đồng đẩy được sắt ra khỏi dung dịch \\(\\mathrm{FeSO_4}\\).',
          why: 'SAI. Trong dãy hoạt động hóa học của kim loại, sắt đứng trước đồng (\\(\\mathrm{Fe}\\) hoạt động mạnh hơn \\(\\mathrm{Cu}\\)). Do đó sắt đẩy được đồng khỏi \\(\\mathrm{CuSO_4}\\), còn đồng KHÔNG đẩy được sắt ra khỏi \\(\\mathrm{FeSO_4}\\).'
        },
        {
          key: 'b', level: 'B', answer: false,
          text: 'Phân đạm cung cấp chủ yếu nguyên tố phosphorus cho cây.',
          why: 'SAI. Phân đạm cung cấp nguyên tố dinh dưỡng NITROGEN (\\(\\mathrm{N}\\)); loại phân cung cấp phosphorus (\\(\\mathrm{P}\\)) là PHÂN LÂN (còn phân kali cung cấp \\(\\mathrm{K}\\)).'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Thận tham gia lọc máu và tạo thành nước tiểu.',
          why: 'ĐÚNG. Hai quả thận là cơ quan chính của hệ bài tiết nước tiểu; mỗi quả thận chứa khoảng 1 triệu nephron thực hiện lọc máu, tái hấp thu chất cần thiết và bài tiết chất thải tạo thành nước tiểu.'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Hiệu điện thế giữa hai đầu một điện trở tăng gấp đôi thì cường độ dòng điện qua nó tăng gấp đôi.',
          why: 'ĐÚNG. Theo định luật Ohm \\(I = \\dfrac{U}{R}\\), với một điện trở \\(R\\) xác định, cường độ dòng điện \\(I\\) tỉ lệ thuận với hiệu điện thế \\(U\\) đặt vào hai đầu nó; nên \\(U\\) tăng gấp đôi thì \\(I\\) cũng tăng gấp đôi.'
        }
      ]
    },
    {
      n: 14,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Trong phân tử DNA, \\(\\mathrm{A}\\) liên kết với \\(\\mathrm{T}\\), \\(\\mathrm{G}\\) liên kết với \\(\\mathrm{C}\\) theo nguyên tắc bổ sung.',
          why: 'ĐÚNG. Giữa hai mạch của phân tử DNA xoắn kép, các nucleotide liên kết với nhau theo nguyên tắc bổ sung: \\(\\mathrm{A}\\) luôn liên kết với \\(\\mathrm{T}\\) (bằng 2 liên kết hydrogen), \\(\\mathrm{G}\\) luôn liên kết với \\(\\mathrm{C}\\) (bằng 3 liên kết hydrogen).'
        },
        {
          key: 'b', level: 'H', answer: false,
          text: 'Ở cùng điều kiện, \\(1\\ \\mathrm{mol}\\) khí \\(\\mathrm{H_2}\\) chiếm thể tích nhỏ hơn \\(1\\ \\mathrm{mol}\\) khí \\(\\mathrm{CO_2}\\) vì có khối lượng nhỏ hơn.',
          why: 'SAI. Theo định luật Avogadro, ở cùng điều kiện nhiệt độ và áp suất, \\(1\\ \\mathrm{mol}\\) của BẤT KÌ chất khí nào cũng chiếm thể tích BẰNG NHAU (ví dụ ở điều kiện chuẩn \\(25^\\circ\\mathrm{C},\\ 1\\ \\mathrm{bar}\\) đều là \\(24{,}79\\ \\mathrm{L}\\)), không phụ thuộc vào khối lượng mol của khí.'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Chất béo tan tốt trong nước.',
          why: 'SAI. Chất béo (dầu ăn, mỡ động vật) nhẹ hơn nước và KHÔNG tan trong nước; chúng tan tốt trong các dung môi hữu cơ không phân cực như xăng, dầu hỏa, benzene.'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Trong ao nuôi cá quá dày, thức ăn thiếu thì cạnh tranh giữa các cá thể cùng loài tăng lên.',
          why: 'ĐÚNG. Khi mật độ cá thể trong quần thể vượt quá sức chứa của môi trường và nguồn sống (thức ăn, không gian, oxygen) khan hiếm, sự cạnh tranh cùng loài sẽ tăng mạnh (cá lớn chậm, dễ bệnh hoặc tách đàn).'
        }
      ]
    },
    {
      n: 15,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Đối lưu là hình thức truyền nhiệt chủ yếu trong chất lỏng và chất khí.',
          why: 'ĐÚNG. Chất lỏng và chất khí dẫn nhiệt kém nhưng các phần tử có thể di chuyển thành dòng (dòng nóng nhẹ nổi lên, dòng lạnh nặng chìm xuống), nên đối lưu là hình thức truyền nhiệt chủ yếu trong chất lỏng và chất khí.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Dùng một loại thuốc trừ sâu liên tục nhiều năm, tỉ lệ sâu kháng thuốc trong quần thể có thể tăng lên.',
          why: 'ĐÚNG. Trong quần thể sâu vốn có sẵn biến dị di truyền, một số cá thể mang gene kháng thuốc sống sót sau khi phun thuốc và sinh sản mạnh hơn, khiến tỉ lệ cá thể kháng thuốc tăng dần qua các thế hệ (chọn lọc tự nhiên).'
        },
        {
          key: 'c', level: 'H', answer: false,
          text: 'Tra dầu mỡ vào ổ trục xe đạp nhằm làm tăng lực ma sát giữa các chi tiết.',
          why: 'SAI. Ma sát ở ổ trục xe đạp là ma sát có hại (gây mòn chi tiết và cản trở chuyển động), nên tra dầu mỡ bôi trơn nhằm làm GIẢM lực ma sát.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Carbon dioxide là một khí gây hiệu ứng nhà kính.',
          why: 'ĐÚNG. Khí \\(\\mathrm{CO_2}\\) (cùng \\(\\mathrm{CH_4}\\), hơi nước, \\(\\mathrm{N_2O}\\)) hấp thụ bức xạ hồng ngoại phát ra từ mặt đất và giữ nhiệt lại khí quyển, là nguyên nhân chính làm gia tăng hiệu ứng nhà kính và biến đổi khí hậu toàn cầu.'
        }
      ]
    },
    {
      n: 16,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Đốt cháy than là phản ứng thu nhiệt.',
          why: 'SAI. Đốt cháy than (\\(\\mathrm{C + O_2 \\xrightarrow{t^\\circ} CO_2}\\)) giải phóng rất nhiều năng lượng nhiệt ra môi trường (dùng để đun nấu, phát điện) nên là phản ứng TỎA NHIỆT.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Cọ xát thước nhựa vào vải len rồi đưa lại gần vụn giấy, thước hút vụn giấy vì đã bị nhiễm điện.',
          why: 'ĐÚNG. Khi cọ xát vào vải len, thước nhựa bị nhiễm điện (do nhận thêm electron), và vật nhiễm điện có khả năng hút các vật nhẹ như mẩu giấy vụn.'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Xương đùi thuộc nhóm xương thân.',
          why: 'SAI. Bộ xương người chia làm 3 phần: xương đầu (sọ), xương thân (cột sống, xương ức, xương sườn) và xương chi (xương tay, xương chân). Xương đùi là xương lớn nhất thuộc nhóm XƯƠNG CHI (chi dưới).'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Hòa tan \\(10\\ \\mathrm{g}\\) muối ăn vào \\(90\\ \\mathrm{g}\\) nước được dung dịch có nồng độ \\(10\\%\\).',
          why: 'ĐÚNG. Khối lượng dung dịch là \\(m_{\\mathrm{dd}} = m_{\\mathrm{ct}} + m_{\\mathrm{H_2O}} = 10 + 90 = 100\\ \\mathrm{g}\\). Nồng độ phần trăm: \\(C\\% = \\dfrac{10}{100} \\times 100\\% = 10\\%\\).'
        }
      ]
    },
    {
      n: 17,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'H', answer: true,
          text: 'Vào mùa hè, dây tải điện thường võng xuống nhiều hơn mùa đông vì kim loại nở ra khi nóng lên.',
          why: 'ĐÚNG. Kim loại nở ra khi nhiệt độ tăng và co lại khi nhiệt độ giảm. Mùa hè trời nóng, dây dẫn kim loại giãn dài ra nên võng xuống thấp hơn so với mùa đông (vì vậy khi mắc dây điện người ta không căng quá thẳng để tránh đứt dây vào mùa lạnh).'
        },
        {
          key: 'b', level: 'B', answer: false,
          text: 'Ở người, sự thụ tinh thường diễn ra ở tử cung.',
          why: 'SAI. Ở người, sự thụ tinh giữa tinh trùng và trứng thường diễn ra ở ỐNG DẪN TRỨNG (vòi tử cung, thường ở 1/3 ngoài); sau đó hợp tử mới di chuyển xuống tử cung để làm tổ và phát triển thành thai.'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Thép là hợp kim của sắt với carbon và một số nguyên tố khác.',
          why: 'ĐÚNG. Thép là hợp kim của sắt (\\(\\mathrm{Fe}\\)) với carbon (hàm lượng carbon dưới \\(2\\%\\)) và một số nguyên tố khác (như \\(\\mathrm{Mn, Cr, Ni, Si\\ldots}\\)), có độ cứng và độ dẻo dai cao.'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Đốt nóng một đầu thanh đồng, đầu kia nóng dần lên chủ yếu do bức xạ nhiệt.',
          why: 'SAI. Đồng là kim loại (chất rắn) dẫn nhiệt rất tốt; nhiệt năng truyền dọc theo thanh đồng từ đầu nóng sang đầu lạnh chủ yếu bằng hình thức DẪN NHIỆT, không phải bức xạ nhiệt.'
        }
      ]
    },
    {
      n: 18,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Năng lượng mặt trời và năng lượng gió là năng lượng tái tạo.',
          why: 'ĐÚNG. Năng lượng mặt trời, gió, thủy điện, sinh khối, địa nhiệt là các nguồn năng lượng tái tạo vì có sẵn trong tự nhiên, được bổ sung liên tục và ít gây phát thải khí nhà kính.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Hai điện trở \\(3\\ \\Omega\\) và \\(6\\ \\Omega\\) mắc nối tiếp có điện trở tương đương \\(9\\ \\Omega\\).',
          why: 'ĐÚNG. Trong đoạn mạch mắc nối tiếp, điện trở tương đương bằng tổng các điện trở thành phần: \\(R_{\\text{tđ}} = R_1 + R_2 = 3 + 6 = 9\\ \\Omega\\). (Còn nếu mắc song song mới là \\(\\dfrac{3 \\cdot 6}{3 + 6} = 2\\ \\Omega\\).)'
        },
        {
          key: 'c', level: 'H', answer: false,
          text: 'Người bị cận thị đeo thấu kính hội tụ để nhìn rõ vật ở xa.',
          why: 'SAI. Mắt cận thị có điểm cực viễn ở gần (ảnh của vật ở xa hội tụ trước võng mạc), nên cần đeo THẤU KÍNH PHÂN KÌ để đưa ảnh lùi về đúng võng mạc. (Thấu kính hội tụ dùng cho mắt viễn thị/lão thị.)'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Cellulose là thành phần chính của thành tế bào thực vật.',
          why: 'ĐÚNG. Cellulose \\(\\mathrm{(C_6H_{10}O_5)_n}\\) là polymer tự nhiên có cấu trúc mạch không phân nhánh rất bền chắc, là thành phần chính tạo nên thành tế bào thực vật (gỗ, bông, sợi lanh).'
        }
      ]
    },
    {
      n: 19,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Ở người, cặp nhiễm sắc thể giới tính của nam là \\(\\mathrm{XX}\\).',
          why: 'SAI. Ở người, cặp nhiễm sắc thể giới tính của NAM là \\(\\mathrm{XY}\\) (dị giao tử), còn cặp nhiễm sắc thể giới tính của NỮ mới là \\(\\mathrm{XX}\\).'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Khi một vật rơi từ trên cao xuống, thế năng của vật chuyển hóa dần thành động năng.',
          why: 'ĐÚNG. Khi vật rơi xuống, độ cao \\(h\\) giảm dần nên thế năng trọng trường giảm, đồng thời tốc độ \\(v\\) tăng dần nên động năng tăng: thế năng đã chuyển hóa dần thành động năng.'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Glucose là một polymer.',
          why: 'SAI. Glucose (\\(\\mathrm{C_6H_{12}O_6}\\), khối lượng phân tử \\(180\\ \\mathrm{amu}\\)) là phân tử nhỏ (monosaccharide). Các chất có phân tử khối rất lớn gồm nhiều mắt xích nối lại như tinh bột, cellulose, protein, polyethylene mới là polymer.'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Chiếu ánh sáng đỏ vào một vật màu lục thì vật vẫn có màu lục.',
          why: 'SAI. Vật màu lục chỉ tán xạ mạnh ánh sáng màu lục và hấp thụ hầu hết các ánh sáng màu khác (trong đó có ánh sáng đỏ). Do đó dưới ánh sáng đỏ, hầu như không có ánh sáng truyền từ vật tới mắt nên vật trông tối (gần như màu đen).'
        }
      ]
    },
    {
      n: 20,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Người mắc hội chứng Down có ba nhiễm sắc thể số \\(21\\).',
          why: 'ĐÚNG. Hội chứng Down là dạng đột biến lệch bội (thể ba nhiễm): tế bào người bệnh có \\(3\\) chiếc nhiễm sắc thể số \\(21\\) thay vì \\(2\\) chiếc, làm tổng số NST là \\(2n + 1 = 47\\).'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Nung đá vôi thì khối lượng chất rắn còn lại nhỏ hơn khối lượng đá vôi ban đầu vì có khí \\(\\mathrm{CO_2}\\) thoát ra.',
          why: 'ĐÚNG. Khi nung đá vôi xảy ra phản ứng phân hủy: \\(\\mathrm{CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2\\uparrow}\\). Theo định luật bảo toàn khối lượng, \\(m_{\\mathrm{CaO}} = m_{\\mathrm{CaCO_3}} - m_{\\mathrm{CO_2}} < m_{\\mathrm{CaCO_3}}\\) do khí \\(\\mathrm{CO_2}\\) đã bay ra ngoài.'
        },
        {
          key: 'c', level: 'B', answer: false,
          text: 'Dòng điện xoay chiều là dòng điện có chiều không đổi.',
          why: 'SAI. Dòng điện xoay chiều (AC) là dòng điện có chiều LUÂN PHIÊN THAY ĐỔI theo thời gian (ở mạng điện sinh hoạt Việt Nam tần số \\(50\\ \\mathrm{Hz}\\), đổi chiều \\(100\\) lần mỗi giây). Dòng điện có chiều không đổi gọi là dòng điện một chiều (DC).'
        },
        {
          key: 'd', level: 'H', answer: true,
          text: 'Nghe âm thanh quá to trong thời gian dài có thể làm giảm thính lực vì làm tổn thương các tế bào cảm nhận âm thanh trong tai.',
          why: 'ĐÚNG. Sóng âm có cường độ lớn kéo dài (ô nhiễm tiếng ồn hoặc mở tai nghe quá to) có thể làm tổn thương màng nhĩ và phá hủy các tế bào lông cảm nhận âm thanh ở ốc tai, gây giảm thính lực hoặc điếc vĩnh viễn.'
        }
      ]
    },
    {
      n: 21,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: false,
          text: 'Ở điều kiện thường, tất cả các kim loại đều ở thể rắn.',
          why: 'SAI. Chú ý từ tuyệt đối “tất cả”: ở điều kiện thường, hầu hết kim loại ở thể rắn nhưng có ngoại lệ nổi tiếng là THỦY NGÂN (\\(\\mathrm{Hg}\\)) ở thể LỎNG.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Bóng đèn \\(40\\ \\mathrm{W}\\) sáng bình thường trong \\(5\\) giờ tiêu thụ \\(0{,}2\\ \\mathrm{kWh}\\) điện năng.',
          why: 'ĐÚNG. Đổi công suất \\(\\mathcal{P} = 40\\ \\mathrm{W} = 0{,}04\\ \\mathrm{kW}\\). Điện năng tiêu thụ: \\(A = \\mathcal{P} \\cdot t = 0{,}04 \\times 5 = 0{,}2\\ \\mathrm{kWh}\\).'
        },
        {
          key: 'c', level: 'B', answer: true,
          text: 'Cây trồng biến đổi gene là sản phẩm của công nghệ di truyền.',
          why: 'ĐÚNG. Công nghệ di truyền (kĩ thuật chuyển gene) cho phép đưa gene mong muốn (như gene kháng sâu, chịu hạn, giàu vitamin) từ loài khác vào hệ gene cây trồng, tạo nên các giống cây trồng biến đổi gene (GMO).'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Trong công nghiệp, nhôm được sản xuất bằng cách dùng \\(\\mathrm{CO}\\) khử \\(\\mathrm{Al_2O_3}\\).',
          why: 'SAI. Nhôm là kim loại hoạt động hóa học mạnh nên \\(\\mathrm{CO}\\) không khử được \\(\\mathrm{Al_2O_3}\\). Trong công nghiệp, nhôm được sản xuất bằng phương pháp ĐIỆN PHÂN NÓNG CHẢY \\(\\mathrm{Al_2O_3}\\) (có mặt cryolite): \\(\\mathrm{2\\,Al_2O_3 \\xrightarrow{\\text{đpnc}} 4\\,Al + 3\\,O_2\\uparrow}\\).'
        }
      ]
    },
    {
      n: 22,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Tập hợp các con cá chép cùng sống trong một ao là một quần thể.',
          why: 'ĐÚNG. Tập hợp các cá thể cùng loài (cá chép), cùng sinh sống trong một khoảng không gian xác định (một ao), vào cùng một thời điểm và có khả năng sinh sản tạo thế hệ mới chính là một quần thể sinh vật.'
        },
        {
          key: 'b', level: 'B', answer: true,
          text: 'Nội năng của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.',
          why: 'ĐÚNG. Theo định nghĩa vật lí lớp 8, nội năng của một vật là tổng động năng (do chuyển động nhiệt hỗn loạn) và thế năng tương tác giữa các nguyên tử, phân tử cấu tạo nên vật.'
        },
        {
          key: 'c', level: 'H', answer: true,
          text: 'Cho \\(5{,}6\\ \\mathrm{g}\\) sắt tác dụng hết với dung dịch \\(\\mathrm{HCl}\\) dư thu được \\(0{,}1\\ \\mathrm{mol}\\) khí hydrogen.',
          why: 'ĐÚNG. Số mol sắt: \\(n_{\\mathrm{Fe}} = \\dfrac{5{,}6}{56} = 0{,}1\\ \\mathrm{mol}\\). Theo phương trình \\(\\mathrm{Fe + 2\\,HCl \\longrightarrow FeCl_2 + H_2\\uparrow}\\), tỉ lệ mol \\(\\mathrm{Fe : H_2 = 1 : 1}\\) nên \\(n_{\\mathrm{H_2}} = 0{,}1\\ \\mathrm{mol}\\).'
        },
        {
          key: 'd', level: 'H', answer: false,
          text: 'Nhiều loài sâu có màu giống lá cây vì mỗi con tự đổi màu theo ý muốn để trốn chim.',
          why: 'SAI. Sâu ăn lá không tự đổi màu theo ý muốn. Màu xanh giống lá cây là đặc điểm thích nghi hình thành qua hàng triệu năm CHỌN LỌC TỰ NHIÊN: những con sâu mang biến dị màu xanh khó bị chim phát hiện hơn nên sống sót và truyền gene đó cho thế hệ sau.'
        }
      ]
    },
    {
      n: 23,
      p: 'Mỗi phát biểu sau đúng hay sai?',
      items: [
        {
          key: 'a', level: 'B', answer: true,
          text: 'Dịch mã là quá trình tổng hợp chuỗi amino acid dựa trên mRNA.',
          why: 'ĐÚNG. Dịch mã (tổng hợp protein) diễn ra ở ribosome trong tế bào chất: thông tin các bộ ba mã hóa trên mRNA được “dịch” thành trình tự các amino acid nối lại tạo chuỗi polypeptide.'
        },
        {
          key: 'b', level: 'H', answer: true,
          text: 'Các gene nằm trên cùng một nhiễm sắc thể thường được di truyền cùng nhau.',
          why: 'ĐÚNG. Trong quá trình giảm phân tạo giao tử, cả chiếc nhiễm sắc thể phân li như một khối thống nhất nên các gene nằm trên cùng một nhiễm sắc thể thường đi cùng nhau về một giao tử — đó là hiện tượng di truyền liên kết.'
        },
        {
          key: 'c', level: 'H', answer: false,
          text: 'Xả nhiều nước thải chứa chất hữu cơ vào ao làm nước ao giàu oxygen hơn.',
          why: 'SAI. Khi có quá nhiều chất hữu cơ trong ao, vi sinh vật phân hủy chúng sẽ tiêu thụ mạnh lượng oxygen hòa tan trong nước (và tảo nở hoa gây phú dưỡng), khiến nước ao THIẾU OXYGEN trầm trọng, làm cá và sinh vật thủy sinh chết ngạt.'
        },
        {
          key: 'd', level: 'B', answer: true,
          text: 'Đá vôi là nguyên liệu để sản xuất vôi sống và xi măng.',
          why: 'ĐÚNG. Đá vôi (thành phần chính \\(\\mathrm{CaCO_3}\\)) khi nung tạo vôi sống (\\(\\mathrm{CaO}\\)) và khi nung trộn cùng đất sét sẽ sản xuất ra clinker xi măng — là tài nguyên khoáng sản quan trọng trong ngành xây dựng.'
        }
      ]
    }
  ]
});
