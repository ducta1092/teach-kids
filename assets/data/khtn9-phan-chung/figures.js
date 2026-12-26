// 12 hình vẽ SVG và bảng số liệu minh họa khớp chính xác với tài liệu gốc (46 trang).
window.KHTN9_COMMON = window.KHTN9_COMMON || { meta: {}, figures: {}, units: [], exams: [] };

window.KHTN9_COMMON.figures = {
  // Ô 2 - Câu 10 (tr. 6): Thùng hàng trượt sang phải trên sàn ngang với 4 lực F, Fms, N, P
  'o2-c10': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 195" font-family="Nunito, Arial, sans-serif">
  <defs>
    <marker id="ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#c0392b"/>
    </marker>
    <marker id="ar-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#64748b"/>
    </marker>
  </defs>
  <!-- Sàn ngang có gạch chéo -->
  <line x1="36" y1="138" x2="424" y2="138" stroke="#334155" stroke-width="2.2"/>
  <g stroke="#94a3b8" stroke-width="1.3">
    <path d="M46 138l-10 11M68 138l-10 11M90 138l-10 11M112 138l-10 11M134 138l-10 11M156 138l-10 11M178 138l-10 11M200 138l-10 11M222 138l-10 11M244 138l-10 11M266 138l-10 11M288 138l-10 11M310 138l-10 11M332 138l-10 11M354 138l-10 11M376 138l-10 11M398 138l-10 11M418 138l-10 11"/>
  </g>
  <!-- Thùng hàng -->
  <rect x="172" y="76" width="116" height="62" rx="4" fill="#d9ecfb" stroke="#1e4e79" stroke-width="2.2"/>
  <circle cx="230" cy="107" r="3" fill="#c0392b"/>
  <!-- Mũi tên hướng chuyển động -->
  <line x1="274" y1="34" x2="366" y2="34" stroke="#64748b" stroke-width="1.9" marker-end="url(#ar-gray)"/>
  <text x="320" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#475569">hướng chuyển động</text>
  <!-- 4 lực màu đỏ -->
  <line x1="230" y1="107" x2="230" y2="28" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ar-red)"/>
  <line x1="230" y1="107" x2="230" y2="183" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ar-red)"/>
  <line x1="230" y1="107" x2="368" y2="107" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ar-red)"/>
  <line x1="230" y1="107" x2="106" y2="107" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ar-red)"/>
  <!-- Kí hiệu vectơ lực -->
  <g fill="#c0392b" font-weight="800" font-style="italic" font-size="16">
    <text x="242" y="42">N</text><path d="M242 26h13m-3-2.5l3 2.5-3 2.5" fill="none" stroke="#c0392b" stroke-width="1.5"/>
    <text x="242" y="180">P</text><path d="M242 164h12m-3-2.5l3 2.5-3 2.5" fill="none" stroke="#c0392b" stroke-width="1.5"/>
    <text x="342" y="95">F</text><path d="M342 79h12m-3-2.5l3 2.5-3 2.5" fill="none" stroke="#c0392b" stroke-width="1.5"/>
    <text x="115" y="95">F<tspan dy="4" font-size="11.5" font-style="normal">ms</tspan></text><path d="M115 79h12m-3-2.5l3 2.5-3 2.5" fill="none" stroke="#c0392b" stroke-width="1.5"/>
  </g>
</svg>`,

  // Ô 3 - Câu 1 & Câu 2 (tr. 6): Tia sáng từ không khí tới mặt nước tại I (SI tới, IR phản xạ, IK khúc xạ, NN' pháp tuyến)
  'o3-c1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" font-family="Nunito, Arial, sans-serif">
  <defs>
    <marker id="ar-ray" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#c0392b"/>
    </marker>
    <marker id="ar-ref" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#b45309"/>
    </marker>
  </defs>
  <!-- Không khí (trên) & Nước (dưới) -->
  <rect x="20" y="14" width="380" height="96" fill="#ffffff"/>
  <rect x="20" y="110" width="380" height="96" fill="#dff0fd"/>
  <line x1="20" y1="110" x2="400" y2="110" stroke="#1e4e79" stroke-width="2.2"/>
  <text x="386" y="100" text-anchor="end" font-size="14" font-weight="700" fill="#475569">không khí</text>
  <text x="386" y="130" text-anchor="end" font-size="14" font-weight="700" fill="#1e4e79">nước</text>
  <!-- Pháp tuyến NN' -->
  <line x1="205" y1="20" x2="205" y2="200" stroke="#64748b" stroke-width="1.7" stroke-dasharray="6,5"/>
  <text x="213" y="30" font-size="15" font-weight="800" font-style="italic" fill="#1e293b">N</text>
  <text x="213" y="198" font-size="15" font-weight="800" font-style="italic" fill="#1e293b">N&#8242;</text>
  <!-- Tia tới SI -->
  <line x1="88" y1="30" x2="205" y2="110" stroke="#c0392b" stroke-width="2.4"/>
  <line x1="88" y1="30" x2="148" y2="71" stroke="#c0392b" stroke-width="2.4" marker-end="url(#ar-ray)"/>
  <text x="74" y="34" font-size="15.5" font-weight="800" font-style="italic" fill="#1e293b">S</text>
  <!-- Tia phản xạ IR -->
  <line x1="205" y1="110" x2="322" y2="30" stroke="#b45309" stroke-width="1.7" stroke-dasharray="2,0"/>
  <line x1="205" y1="110" x2="267" y2="67.5" stroke="#b45309" stroke-width="1.7" marker-end="url(#ar-ref)"/>
  <text x="328" y="34" font-size="15.5" font-weight="800" font-style="italic" fill="#1e293b">R</text>
  <!-- Tia khúc xạ IK (lệch gần pháp tuyến) -->
  <line x1="205" y1="110" x2="275" y2="195" stroke="#c0392b" stroke-width="2.4"/>
  <line x1="205" y1="110" x2="244" y2="157" stroke="#c0392b" stroke-width="2.4" marker-end="url(#ar-ray)"/>
  <text x="282" y="198" font-size="15.5" font-weight="800" font-style="italic" fill="#1e293b">K</text>
  <!-- Điểm tới I -->
  <circle cx="205" cy="110" r="3.4" fill="#1e293b"/>
  <text x="190" y="128" font-size="15" font-weight="800" font-style="italic" fill="#1e293b">I</text>
</svg>`,

  // Ô 4 - Câu 1 (tr. 8): Bốn hình A, B, C, D đường truyền tia sáng từ không khí (trên) vào nước (dưới)
  'o4-c1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 165" font-family="Nunito, Arial, sans-serif">
  <defs>
    <marker id="ar-r4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#c0392b"/>
    </marker>
  </defs>
  <!-- Panel A: Truyền thẳng không bị gãy -->
  <g transform="translate(8,8)">
    <rect x="0" y="0" width="144" height="70" fill="#ffffff" stroke="#cbd5e1"/>
    <rect x="0" y="70" width="144" height="70" fill="#dff0fd" stroke="#cbd5e1"/>
    <line x1="0" y1="70" x2="144" y2="70" stroke="#1e4e79" stroke-width="2"/>
    <line x1="72" y1="8" x2="72" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
    <line x1="22" y1="18" x2="72" y2="70" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="22" y1="18" x2="48" y2="45" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <line x1="72" y1="70" x2="122" y2="122" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="72" y1="70" x2="99" y2="98" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <text x="10" y="20" font-size="14" font-weight="800" fill="#0f172a">A.</text>
  </g>
  <!-- Panel B: Lệch xa pháp tuyến (r > i) -->
  <g transform="translate(168,8)">
    <rect x="0" y="0" width="144" height="70" fill="#ffffff" stroke="#cbd5e1"/>
    <rect x="0" y="70" width="144" height="70" fill="#dff0fd" stroke="#cbd5e1"/>
    <line x1="0" y1="70" x2="144" y2="70" stroke="#1e4e79" stroke-width="2"/>
    <line x1="72" y1="8" x2="72" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
    <line x1="22" y1="18" x2="72" y2="70" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="22" y1="18" x2="48" y2="45" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <line x1="72" y1="70" x2="136" y2="96" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="72" y1="70" x2="108" y2="85" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <text x="10" y="20" font-size="14" font-weight="800" fill="#0f172a">B.</text>
  </g>
  <!-- Panel C: Tia khúc xạ nằm cùng bên pháp tuyến với tia tới -->
  <g transform="translate(328,8)">
    <rect x="0" y="0" width="144" height="70" fill="#ffffff" stroke="#cbd5e1"/>
    <rect x="0" y="70" width="144" height="70" fill="#dff0fd" stroke="#cbd5e1"/>
    <line x1="0" y1="70" x2="144" y2="70" stroke="#1e4e79" stroke-width="2"/>
    <line x1="72" y1="8" x2="72" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
    <line x1="22" y1="18" x2="72" y2="70" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="22" y1="18" x2="48" y2="45" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <line x1="72" y1="70" x2="36" y2="130" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="72" y1="70" x2="52" y2="103" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <text x="10" y="20" font-size="14" font-weight="800" fill="#0f172a">C.</text>
  </g>
  <!-- Panel D: Bên kia pháp tuyến và lệch gần pháp tuyến (r < i) - ĐÚNG -->
  <g transform="translate(488,8)">
    <rect x="0" y="0" width="144" height="70" fill="#ffffff" stroke="#cbd5e1"/>
    <rect x="0" y="70" width="144" height="70" fill="#dff0fd" stroke="#cbd5e1"/>
    <line x1="0" y1="70" x2="144" y2="70" stroke="#1e4e79" stroke-width="2"/>
    <line x1="72" y1="8" x2="72" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
    <line x1="22" y1="18" x2="72" y2="70" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="22" y1="18" x2="48" y2="45" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <line x1="72" y1="70" x2="104" y2="130" stroke="#c0392b" stroke-width="2.3"/>
    <line x1="72" y1="70" x2="90" y2="103" stroke="#c0392b" stroke-width="2.3" marker-end="url(#ar-r4)"/>
    <text x="10" y="20" font-size="14" font-weight="800" fill="#0f172a">D.</text>
  </g>
</svg>`,

  // Ô 5 - Câu 4 (tr. 10): Công thức cấu tạo đầy đủ của ethylic alcohol (CH3-CH2-OH)
  'o5-c4': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 142" font-family="Nunito, Arial, sans-serif">
  <g stroke="#1e293b" stroke-width="2.3" stroke-linecap="round">
    <!-- Hàng ngang H - C - C - O - H -->
    <line x1="68" y1="71" x2="102" y2="71"/>
    <line x1="132" y1="71" x2="166" y2="71"/>
    <line x1="196" y1="71" x2="230" y2="71"/>
    <line x1="262" y1="71" x2="294" y2="71"/>
    <!-- Liên kết dọc trên & dưới ở C1 và C2 -->
    <line x1="117" y1="54" x2="117" y2="30"/>
    <line x1="117" y1="88" x2="117" y2="112"/>
    <line x1="181" y1="54" x2="181" y2="30"/>
    <line x1="181" y1="88" x2="181" y2="112"/>
  </g>
  <g font-size="20" font-weight="800" text-anchor="middle" fill="#0f172a">
    <text x="53" y="78">H</text>
    <text x="117" y="78">C</text>
    <text x="181" y="78">C</text>
    <text x="246" y="78" fill="#c0392b">O</text>
    <text x="309" y="78">H</text>
    <text x="117" y="23">H</text>
    <text x="117" y="132">H</text>
    <text x="181" y="23">H</text>
    <text x="181" y="132">H</text>
  </g>
</svg>`,

  // Ô 5 - Câu 10 (tr. 11): Ba mạch carbon (1) không phân nhánh, (2) phân nhánh, (3) mạch vòng
  'o5-c10': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 132" font-family="Nunito, Arial, sans-serif">
  <!-- (1) CH3 - CH2 - CH2 - CH3 -->
  <g transform="translate(8, 28)">
    <g font-size="15.5" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="26" y="24">CH<tspan dy="4" font-size="11">3</tspan></text>
      <text x="86" y="24">CH<tspan dy="4" font-size="11">2</tspan></text>
      <text x="146" y="24">CH<tspan dy="4" font-size="11">2</tspan></text>
      <text x="206" y="24">CH<tspan dy="4" font-size="11">3</tspan></text>
    </g>
    <g stroke="#1e293b" stroke-width="2">
      <line x1="47" y1="19" x2="65" y2="19"/>
      <line x1="107" y1="19" x2="125" y2="19"/>
      <line x1="167" y1="19" x2="185" y2="19"/>
    </g>
    <text x="116" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">(1)</text>
  </g>
  <!-- (2) CH3 - CH(CH3) - CH3 -->
  <g transform="translate(254, 18)">
    <g font-size="15.5" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="26" y="24">CH<tspan dy="4" font-size="11">3</tspan></text>
      <text x="88" y="24">CH</text>
      <text x="150" y="24">CH<tspan dy="4" font-size="11">3</tspan></text>
      <text x="88" y="72">CH<tspan dy="4" font-size="11">3</tspan></text>
    </g>
    <g stroke="#1e293b" stroke-width="2">
      <line x1="47" y1="19" x2="72" y2="19"/>
      <line x1="104" y1="19" x2="129" y2="19"/>
      <line x1="88" y1="30" x2="88" y2="52"/>
    </g>
    <text x="88" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">(2)</text>
  </g>
  <!-- (3) Vòng 4 cạnh CH2 -->
  <g transform="translate(454, 14)">
    <g font-size="15.5" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="32" y="24">CH<tspan dy="4" font-size="11">2</tspan></text>
      <text x="108" y="24">CH<tspan dy="4" font-size="11">2</tspan></text>
      <text x="32" y="76">CH<tspan dy="4" font-size="11">2</tspan></text>
      <text x="108" y="76">CH<tspan dy="4" font-size="11">2</tspan></text>
    </g>
    <g stroke="#1e293b" stroke-width="2">
      <line x1="53" y1="19" x2="87" y2="19"/>
      <line x1="53" y1="71" x2="87" y2="71"/>
      <line x1="32" y1="32" x2="32" y2="56"/>
      <line x1="108" y1="32" x2="108" y2="56"/>
    </g>
    <text x="70" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">(3)</text>
  </g>
</svg>`,

  // Ô 10 - Câu 1 (tr. 20): Bảng Punnett phép lai Aa x Aa
  'o10-c1': `<table class="lab-table compact-table">
  <thead>
    <tr><th>Giao tử</th><th><em>A</em></th><th><em>a</em></th></tr>
  </thead>
  <tbody>
    <tr><th><em>A</em></th><td><em>AA</em></td><td><em>Aa</em></td></tr>
    <tr><th><em>a</em></th><td><strong style="color:#c0392b;font-size:1.15em">?</strong></td><td><em>aa</em></td></tr>
  </tbody>
</table>`,

  // Ô 11 - Câu 7 (tr. 22): Nhiễm sắc thể kì giữa với (1) cánh ngắn, (2) tâm động, (3) cánh dài
  'o11-c7': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" font-family="Nunito, Arial, sans-serif">
  <!-- Hai chromatid chị em tạo hình chữ X: cánh trên ngắn, cánh dưới dài -->
  <g fill="#5b9bd5" stroke="#1e4e79" stroke-width="2.2">
    <!-- Chromatid trái -->
    <path d="M126 26 C115 26 112 42 122 62 L139 92 C142 97 142 103 139 108 L112 168 C104 188 110 202 122 204 C134 206 144 195 150 176 L160 118 C162 110 162 90 160 82 L148 44 C143 30 135 26 126 26 Z"/>
    <!-- Chromatid phải -->
    <path d="M194 26 C205 26 208 42 198 62 L181 92 C178 97 178 103 181 108 L208 168 C216 188 210 202 198 204 C186 206 176 195 170 176 L160 118 C158 110 158 90 160 82 L172 44 C177 30 185 26 194 26 Z"/>
  </g>
  <!-- Tâm động màu đỏ -->
  <circle cx="160" cy="100" r="10.5" fill="#d9534f" stroke="#922b21" stroke-width="2"/>
  <!-- Đường chú thích (1), (2), (3) -->
  <g stroke="#475569" stroke-width="1.6" fill="none">
    <line x1="196" y1="54" x2="262" y2="54"/>
    <line x1="173" y1="100" x2="262" y2="100"/>
    <line x1="198" y1="164" x2="262" y2="164"/>
  </g>
  <g font-size="16" font-weight="800" fill="#0f172a">
    <text x="272" y="59">(1)</text>
    <text x="272" y="105">(2)</text>
    <text x="272" y="169">(3)</text>
  </g>
</svg>`,

  // Ô 12 - Câu 3 (tr. 24): Đoạn gene ban đầu (5 cặp) và gene đột biến (6 cặp, thêm 1 cặp G-C)
  'o12-c3': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 132" font-family="Nunito, Arial, sans-serif">
  <!-- Gene ban đầu: 5 cặp A-T, T-A, G-C, C-G, A-T -->
  <g transform="translate(24,14)">
    <line x1="0" y1="18" x2="200" y2="18" stroke="#1e4e79" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="74" x2="200" y2="74" stroke="#1e4e79" stroke-width="3.2" stroke-linecap="round"/>
    <g stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,2">
      <line x1="22" y1="36" x2="22" y2="56"/><line x1="60" y1="36" x2="60" y2="56"/>
      <line x1="98" y1="36" x2="98" y2="56"/><line x1="136" y1="36" x2="136" y2="56"/>
      <line x1="174" y1="36" x2="174" y2="56"/>
    </g>
    <g font-size="15" font-weight="800" text-anchor="middle" fill="#0f172a">
      <text x="22" y="34">A</text><text x="22" y="69">T</text>
      <text x="60" y="34">T</text><text x="60" y="69">A</text>
      <text x="98" y="34">G</text><text x="98" y="69">C</text>
      <text x="136" y="34">C</text><text x="136" y="69">G</text>
      <text x="174" y="34">A</text><text x="174" y="69">T</text>
    </g>
    <text x="100" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">Gene ban đầu</text>
  </g>
  <!-- Mũi tên chuyển -->
  <path d="M240 60h38m-8-7l9 7-9 7" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Gene đột biến: 6 cặp A-T, T-A, G-C, G-C (thêm), C-G, A-T -->
  <g transform="translate(298,14)">
    <line x1="0" y1="18" x2="238" y2="18" stroke="#1e4e79" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="74" x2="238" y2="74" stroke="#1e4e79" stroke-width="3.2" stroke-linecap="round"/>
    <g stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,2">
      <line x1="22" y1="36" x2="22" y2="56"/><line x1="60" y1="36" x2="60" y2="56"/>
      <line x1="98" y1="36" x2="98" y2="56"/><line x1="136" y1="36" x2="136" y2="56"/>
      <line x1="174" y1="36" x2="174" y2="56"/><line x1="212" y1="36" x2="212" y2="56"/>
    </g>
    <g font-size="15" font-weight="800" text-anchor="middle" fill="#0f172a">
      <text x="22" y="34">A</text><text x="22" y="69">T</text>
      <text x="60" y="34">T</text><text x="60" y="69">A</text>
      <text x="98" y="34">G</text><text x="98" y="69">C</text>
      <text x="136" y="34" fill="#c0392b">G</text><text x="136" y="69" fill="#c0392b">C</text>
      <text x="174" y="34">C</text><text x="174" y="69">G</text>
      <text x="212" y="34">A</text><text x="212" y="69">T</text>
    </g>
    <text x="119" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">Gene đột biến</text>
  </g>
</svg>`,

  // Ô 12 - Câu 9 (tr. 25): Tế bào (a) lưỡng bội 2n = 6 (3 cặp tương đồng) và Tế bào (b) đơn bội n = 3 (3 chiếc)
  'o12-c9': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 188" font-family="Nunito, Arial, sans-serif">
  <!-- Tế bào (a): 2n = 6 (3 cặp tương đồng dài, trung bình, ngắn) -->
  <g transform="translate(115,80)">
    <circle cx="0" cy="0" r="68" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
    <!-- Cặp 1 (dài) -->
    <rect x="-36" y="-44" width="9" height="44" rx="4.5" fill="#2b6cb0"/>
    <rect x="-22" y="-44" width="9" height="44" rx="4.5" fill="#dd6b20"/>
    <!-- Cặp 2 (trung bình) -->
    <rect x="8" y="-36" width="9" height="34" rx="4.5" fill="#2b6cb0"/>
    <rect x="22" y="-36" width="9" height="34" rx="4.5" fill="#dd6b20"/>
    <!-- Cặp 3 (ngắn) -->
    <rect x="-12" y="18" width="9" height="24" rx="4.5" fill="#2b6cb0"/>
    <rect x="2" y="18" width="9" height="24" rx="4.5" fill="#dd6b20"/>
    <text x="0" y="94" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">Tế bào (a)</text>
  </g>
  <!-- Tế bào (b): n = 3 (3 chiếc khác nhau: dài, trung bình, ngắn) -->
  <g transform="translate(345,80)">
    <circle cx="0" cy="0" r="68" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
    <!-- Chiếc 1 (dài) -->
    <rect x="-30" y="-40" width="9" height="44" rx="4.5" fill="#2b6cb0"/>
    <!-- Chiếc 2 (trung bình) -->
    <rect x="14" y="-30" width="9" height="34" rx="4.5" fill="#dd6b20"/>
    <!-- Chiếc 3 (ngắn) -->
    <rect x="-6" y="18" width="9" height="24" rx="4.5" fill="#2b6cb0"/>
    <text x="0" y="94" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">Tế bào (b)</text>
  </g>
</svg>`,

  // Ô 12 - Câu 17 (tr. 26): Bảng số NST trong tế bào sinh dưỡng của ngô, lúa nước, bắp cải
  'o12-c17': `<table class="lab-table compact-table">
  <thead>
    <tr><th>Loài</th><th>Ngô</th><th>Lúa nước</th><th>Bắp cải</th></tr>
  </thead>
  <tbody>
    <tr><th>Số nhiễm sắc thể trong tế bào sinh dưỡng</th><td>20</td><td>24</td><td>18</td></tr>
  </tbody>
</table>`,

  // Đề số 3 - Câu 2 (tr. 35): Đồ thị công A theo thời gian t của hai máy (1) và (2)
  'de3-c2': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 205" font-family="Nunito, Arial, sans-serif">
  <defs>
    <marker id="ar-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Trục tọa độ OA, Ot -->
  <line x1="56" y1="168" x2="298" y2="168" stroke="#1e293b" stroke-width="2" marker-end="url(#ar-ax)"/>
  <line x1="56" y1="168" x2="56" y2="20" stroke="#1e293b" stroke-width="2" marker-end="url(#ar-ax)"/>
  <text x="41" y="182" font-size="14.5" font-weight="800" font-style="italic" fill="#1e293b">O</text>
  <text x="304" y="173" font-size="15.5" font-weight="800" font-style="italic" fill="#1e293b">t</text>
  <text x="37" y="28" font-size="15.5" font-weight="800" font-style="italic" fill="#1e293b">A</text>
  <!-- Đường (1) dốc hơn (màu xanh) -->
  <line x1="56" y1="168" x2="212" y2="34" stroke="#1d6fa5" stroke-width="2.7" stroke-linecap="round"/>
  <text x="220" y="40" font-size="15" font-weight="800" fill="#1d6fa5">(1)</text>
  <!-- Đường (2) ít dốc hơn (màu đỏ) -->
  <line x1="56" y1="168" x2="274" y2="96" stroke="#c0392b" stroke-width="2.7" stroke-linecap="round"/>
  <text x="280" y="100" font-size="15" font-weight="800" fill="#c0392b">(2)</text>
</svg>`,

  // Đề số 5 - Câu 4 (tr. 39): Tia sáng truyền từ môi trường (1) (dưới) sang môi trường (2) (trên) với r > i
  'de5-c4': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 215" font-family="Nunito, Arial, sans-serif">
  <defs>
    <marker id="ar-r5" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 1.5L9 5L0 8.5Z" fill="#c0392b"/>
    </marker>
  </defs>
  <!-- Môi trường (2) ở trên (trắng) và Môi trường (1) ở dưới (xanh nhạt) -->
  <rect x="20" y="14" width="380" height="94" fill="#ffffff"/>
  <rect x="20" y="108" width="380" height="94" fill="#dff0fd"/>
  <line x1="20" y1="108" x2="400" y2="108" stroke="#1e4e79" stroke-width="2.2"/>
  <text x="386" y="96" text-anchor="end" font-size="13.5" font-weight="700" fill="#475569">môi trường (2)</text>
  <text x="386" y="128" text-anchor="end" font-size="13.5" font-weight="700" fill="#1e4e79">môi trường (1)</text>
  <!-- Pháp tuyến -->
  <line x1="200" y1="20" x2="200" y2="196" stroke="#64748b" stroke-width="1.7" stroke-dasharray="6,5"/>
  <!-- Tia tới trong môi trường (1) đi lên từ dưới trái (góc i nhỏ) -->
  <line x1="142" y1="192" x2="200" y2="108" stroke="#c0392b" stroke-width="2.4"/>
  <line x1="142" y1="192" x2="174" y2="146" stroke="#c0392b" stroke-width="2.4" marker-end="url(#ar-r5)"/>
  <!-- Tia khúc xạ trong môi trường (2) lệch xa pháp tuyến (góc r lớn hơn i) -->
  <line x1="200" y1="108" x2="328" y2="42" stroke="#c0392b" stroke-width="2.4"/>
  <line x1="200" y1="108" x2="270" y2="72" stroke="#c0392b" stroke-width="2.4" marker-end="url(#ar-r5)"/>
  <!-- Cung góc i và góc r -->
  <path d="M200 144 A36 36 0 0 1 180 137" fill="none" stroke="#1e4e79" stroke-width="1.7"/>
  <text x="184" y="160" font-size="15.5" font-weight="800" font-style="italic" fill="#1e4e79">i</text>
  <path d="M200 72 A36 36 0 0 1 232 91" fill="none" stroke="#1e4e79" stroke-width="1.7"/>
  <text x="220" y="69" font-size="15.5" font-weight="800" font-style="italic" fill="#1e4e79">r</text>
  <circle cx="200" cy="108" r="3.2" fill="#1e293b"/>
</svg>`
};
