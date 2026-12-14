interface PhysicsDiagramPreviewProps {
  type:
    | 'prism_refraction'
    | 'lens_cases'
    | 'converging_lens_real'
    | 'diverging_lens';
}

export function PhysicsDiagramPreview({
  type,
}: PhysicsDiagramPreviewProps) {
  if (type === 'prism_refraction') {
    return (
      <div className="pt-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-700">
            Minh họa cách dựng đường truyền tia sáng qua lăng kính (tia ló đi
            sát mặt BC)
          </div>
          <svg
            viewBox="0 0 600 260"
            className="w-full h-auto max-h-64"
            role="img"
            aria-label="Minh họa tia sáng truyền tới mặt AB của lăng kính ABC, khúc xạ tới mặt BC và có tia ló đi sát mặt BC"
          >
            {/* Lăng kính ABC */}
            <polygon
              points="300,40 160,210 440,210"
              fill="#e0f2fe"
              fillOpacity="0.65"
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <text x="300" y="30" fontSize="13" fontWeight="700" textAnchor="middle" fill="#0f172a">
              B (Góc chiết quang)
            </text>
            <text x="145" y="225" fontSize="13" fontWeight="700" fill="#0f172a">
              A
            </text>
            <text x="448" y="225" fontSize="13" fontWeight="700" fill="#0f172a">
              C
            </text>

            {/* Pháp tuyến tại I trên mặt AB */}
            <line
              x1="150"
              y1="78"
              x2="288"
              y2="192"
              stroke="#64748b"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <text x="142" y="74" fontSize="11" fill="#475569">
              N₁
            </text>

            {/* Pháp tuyến tại J trên mặt BC */}
            <line
              x1="448"
              y1="75"
              x2="312"
              y2="188"
              stroke="#64748b"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <text x="452" y="74" fontSize="11" fill="#475569">
              N₂
            </text>

            {/* Tia tới SI */}
            <line
              x1="78"
              y1="145"
              x2="219"
              y2="135"
              stroke="#dc2626"
              strokeWidth="2.4"
            />
            <polygon points="158,139 148,135 149,144" fill="#dc2626" />
            <text x="68" y="148" fontSize="12" fontWeight="700" fill="#dc2626">
              S
            </text>
            <text x="206" y="154" fontSize="12" fontWeight="700" fill="#0f172a">
              I
            </text>

            {/* Tia khúc xạ IJ trong lăng kính */}
            <line
              x1="219"
              y1="135"
              x2="378"
              y2="135"
              stroke="#dc2626"
              strokeWidth="2.4"
            />
            <polygon points="304,135 294,130 294,140" fill="#dc2626" />
            <text x="386" y="132" fontSize="12" fontWeight="700" fill="#0f172a">
              J
            </text>

            {/* Tia ló đi sát mặt BC */}
            <line
              x1="378"
              y1="135"
              x2="440"
              y2="210"
              stroke="#ea580c"
              strokeWidth="2.8"
            />
            <polygon points="416,181 405,175 412,169" fill="#ea580c" />
            <text x="452" y="182" fontSize="11" fontWeight="600" fill="#ea580c">
              Tia ló sát mặt BC (r₂ = 90°)
            </text>

            {/* Đường kéo dài tia tới để chỉ góc lệch D */}
            <line
              x1="219"
              y1="135"
              x2="420"
              y2="121"
              stroke="#dc2626"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <text x="172" y="122" fontSize="11" fill="#334155">
              i₁
            </text>
            <text x="255" y="150" fontSize="11" fill="#334155">
              r₁
            </text>
            <text x="342" y="150" fontSize="11" fill="#334155">
              i₂
            </text>
          </svg>
          <p className="text-xs text-slate-500">
            Tia ló đi sát mặt bên thứ hai chứng tỏ góc khúc xạ ra ngoài không
            khí bằng 90° (góc tới tại mặt thứ hai bằng góc giới hạn phản xạ toàn
            phần). Cần đối chiếu số đo góc và chiết suất trên hình gốc của đề.
          </p>
        </div>
      </div>
    );
  }

  if (type === 'lens_cases') {
    return (
      <div className="space-y-3 pt-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-700">
            Minh họa quy tắc dựng ảnh qua thấu kính hội tụ &amp; thấu kính phân
            kì bằng 2 tia sáng đặc biệt
          </div>
          <svg
            viewBox="0 0 640 230"
            className="w-full h-auto max-h-60"
            role="img"
            aria-label="Sơ đồ minh họa cách dựng ảnh qua thấu kính hội tụ và thấu kính phân kì bằng hai tia sáng đặc biệt"
          >
            {/* Trái: Thấu kính hội tụ */}
            <text x="160" y="20" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0f172a">
              1. Thấu kính hội tụ (d &gt; f → ảnh thật)
            </text>
            <line x1="20" y1="125" x2="300" y2="125" stroke="#64748b" strokeWidth="1.4" />
            <line x1="160" y1="35" x2="160" y2="210" stroke="#0f172a" strokeWidth="2.4" />
            <polyline points="154,43 160,35 166,43" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polyline points="154,202 160,210 166,202" fill="none" stroke="#0f172a" strokeWidth="2" />
            <circle cx="105" cy="125" r="3" fill="#0f172a" />
            <text x="102" y="142" fontSize="11" fill="#334155">F</text>
            <circle cx="215" cy="125" r="3" fill="#0f172a" />
            <text x="212" y="142" fontSize="11" fill="#334155">F'</text>
            <text x="165" y="139" fontSize="11" fill="#334155">O</text>

            {/* Vật AB */}
            <line x1="65" y1="125" x2="65" y2="75" stroke="#059669" strokeWidth="2.5" />
            <polygon points="65,75 61,84 69,84" fill="#059669" />
            <text x="58" y="140" fontSize="11" fontWeight="700" fill="#059669">A</text>
            <text x="58" y="70" fontSize="11" fontWeight="700" fill="#059669">B</text>

            {/* Tia 1: // trục chính -> qua F' */}
            <line x1="65" y1="75" x2="160" y2="75" stroke="#dc2626" strokeWidth="1.8" />
            <line x1="160" y1="75" x2="275" y2="206" stroke="#dc2626" strokeWidth="1.8" />
            {/* Tia 2: qua O truyền thẳng */}
            <line x1="65" y1="75" x2="275" y2="186" stroke="#2563eb" strokeWidth="1.8" />
            {/* Ảnh A'B' */}
            <line x1="275" y1="125" x2="275" y2="186" stroke="#ea580c" strokeWidth="2.5" />
            <polygon points="275,186 271,177 279,177" fill="#ea580c" />
            <text x="278" y="120" fontSize="11" fontWeight="700" fill="#ea580c">A'</text>
            <text x="278" y="198" fontSize="11" fontWeight="700" fill="#ea580c">B'</text>

            {/* Phải: Thấu kính phân kì */}
            <text x="480" y="20" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0f172a">
              2. Thấu kính phân kì (luôn cho ảnh ảo)
            </text>
            <line x1="340" y1="125" x2="620" y2="125" stroke="#64748b" strokeWidth="1.4" />
            <line x1="480" y1="35" x2="480" y2="210" stroke="#0f172a" strokeWidth="2.4" />
            <polyline points="474,35 480,43 486,35" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polyline points="474,210 480,202 486,210" fill="none" stroke="#0f172a" strokeWidth="2" />
            <circle cx="420" cy="125" r="3" fill="#0f172a" />
            <text x="417" y="142" fontSize="11" fill="#334155">F</text>
            <circle cx="540" cy="125" r="3" fill="#0f172a" />
            <text x="537" y="142" fontSize="11" fill="#334155">F'</text>
            <text x="485" y="139" fontSize="11" fill="#334155">O</text>

            {/* Vật AB */}
            <line x1="395" y1="125" x2="395" y2="68" stroke="#059669" strokeWidth="2.5" />
            <polygon points="395,68 391,77 399,77" fill="#059669" />
            <text x="388" y="140" fontSize="11" fontWeight="700" fill="#059669">A</text>
            <text x="388" y="63" fontSize="11" fontWeight="700" fill="#059669">B</text>

            {/* Tia // trục chính -> tia ló kéo dài qua F */}
            <line x1="395" y1="68" x2="480" y2="68" stroke="#dc2626" strokeWidth="1.8" />
            <line x1="420" y1="125" x2="480" y2="68" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="480" y1="68" x2="565" y2="35" stroke="#dc2626" strokeWidth="1.8" />
            {/* Tia qua O */}
            <line x1="395" y1="68" x2="555" y2="175" stroke="#2563eb" strokeWidth="1.8" />
            {/* Ảnh ảo A'B' */}
            <line x1="444" y1="125" x2="444" y2="102" stroke="#ea580c" strokeWidth="2.4" strokeDasharray="4 2" />
            <text x="441" y="140" fontSize="11" fontWeight="700" fill="#ea580c">A'</text>
            <text x="441" y="96" fontSize="11" fontWeight="700" fill="#ea580c">B'</text>
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'converging_lens_real') {
    return (
      <div className="pt-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-700">
            Minh họa dựng ảnh thật qua thấu kính hội tụ (d &gt; f)
          </div>
          <svg
            viewBox="0 0 600 240"
            className="w-full h-auto max-h-60"
            role="img"
            aria-label="Sơ đồ dựng ảnh thật A'B' qua thấu kính hội tụ khi vật AB đặt ngoài tiêu cự f"
          >
            {/* Trục chính */}
            <line x1="30" y1="120" x2="570" y2="120" stroke="#64748b" strokeWidth="1.5" />
            {/* Thấu kính hội tụ */}
            <line x1="250" y1="30" x2="250" y2="215" stroke="#0f172a" strokeWidth="2.5" />
            <polyline points="243,38 250,30 257,38" fill="none" stroke="#0f172a" strokeWidth="2" />
            <polyline points="243,207 250,215 257,207" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="256" y="135" fontSize="12" fontWeight="700" fill="#334155">O</text>

            {/* Tiêu điểm F, F' */}
            <circle cx="170" cy="120" r="3.5" fill="#0f172a" />
            <text x="166" y="138" fontSize="12" fontWeight="600" fill="#334155">F</text>
            <circle cx="330" cy="120" r="3.5" fill="#0f172a" />
            <text x="326" y="138" fontSize="12" fontWeight="600" fill="#334155">F'</text>

            {/* Vật AB (d > f) */}
            <line x1="115" y1="120" x2="115" y2="78" stroke="#059669" strokeWidth="2.6" />
            <polygon points="115,78 111,87 119,87" fill="#059669" />
            <text x="108" y="138" fontSize="12" fontWeight="700" fill="#059669">A</text>
            <text x="108" y="70" fontSize="12" fontWeight="700" fill="#059669">B</text>

            {/* Tia 1: BI // trục chính -> IF' */}
            <line x1="115" y1="78" x2="250" y2="78" stroke="#dc2626" strokeWidth="2" />
            <line x1="250" y1="78" x2="495" y2="207" stroke="#dc2626" strokeWidth="2" />
            <text x="256" y="74" fontSize="11" fill="#dc2626">I</text>

            {/* Tia 2: BO truyền thẳng */}
            <line x1="115" y1="78" x2="505" y2="199" stroke="#2563eb" strokeWidth="2" />

            {/* Ảnh thật A'B' tại x=450, y=120..183 */}
            <line x1="450" y1="120" x2="450" y2="183" stroke="#ea580c" strokeWidth="2.8" />
            <polygon points="450,183 446,174 454,174" fill="#ea580c" />
            <text x="456" y="114" fontSize="12" fontWeight="700" fill="#ea580c">A'</text>
            <text x="456" y="196" fontSize="12" fontWeight="700" fill="#ea580c">B'</text>
          </svg>
          <p className="text-xs text-slate-500">
            Hai tia đặc biệt cắt nhau tại B' tạo nên ảnh thật A'B' ngược chiều với
            vật AB. Khoảng cách vật là OA = d, tiêu cự là OF = OF' = f, khoảng
            cách ảnh là OA' = d'.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-2">
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-700">
          Minh họa dựng ảnh qua thấu kính phân kì (f = 12 cm, d = 8 cm)
        </div>
        <svg
          viewBox="0 0 600 240"
          className="w-full h-auto max-h-60"
          role="img"
          aria-label="Sơ đồ dựng ảnh ảo A'B' qua thấu kính phân kì khi đặt vật AB cách thấu kính 8 cm với tiêu cự 12 cm"
        >
          {/* Trục chính */}
          <line x1="40" y1="145" x2="560" y2="145" stroke="#64748b" strokeWidth="1.5" />
          {/* Thấu kính phân kì */}
          <line x1="330" y1="35" x2="330" y2="220" stroke="#0f172a" strokeWidth="2.5" />
          <polyline points="323,35 330,43 337,35" fill="none" stroke="#0f172a" strokeWidth="2" />
          <polyline points="323,220 330,212 337,220" fill="none" stroke="#0f172a" strokeWidth="2" />
          <text x="336" y="160" fontSize="12" fontWeight="700" fill="#334155">O</text>

          {/* Tiêu điểm F, F' (cách O 150px tỉ lệ 12cm) */}
          <circle cx="150" cy="145" r="3.5" fill="#0f172a" />
          <text x="146" y="164" fontSize="12" fontWeight="600" fill="#334155">F</text>
          <circle cx="510" cy="145" r="3.5" fill="#0f172a" />
          <text x="506" y="164" fontSize="12" fontWeight="600" fill="#334155">F'</text>

          {/* Vật AB (cách O 100px tỉ lệ 8cm, x=230, cao 75px) */}
          <line x1="230" y1="145" x2="230" y2="70" stroke="#059669" strokeWidth="2.6" />
          <polygon points="230,70 226,79 234,79" fill="#059669" />
          <text x="223" y="164" fontSize="12" fontWeight="700" fill="#059669">A</text>
          <text x="223" y="62" fontSize="12" fontWeight="700" fill="#059669">B</text>

          {/* Tia 1: BI // trục chính -> đường kéo dài FI, tia ló hướng lên */}
          <line x1="230" y1="70" x2="330" y2="70" stroke="#dc2626" strokeWidth="2" />
          <line x1="150" y1="145" x2="330" y2="70" stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="330" y1="70" x2="465" y2="14" stroke="#dc2626" strokeWidth="2" />
          <text x="335" y="66" fontSize="11" fill="#dc2626">I</text>

          {/* Tia 2: BO truyền thẳng */}
          <line x1="230" y1="70" x2="475" y2="253" stroke="#2563eb" strokeWidth="2" />

          {/* Ảnh ảo A'B' tại x=270, y=145..100 */}
          <line x1="270" y1="145" x2="270" y2="100" stroke="#ea580c" strokeWidth="2.6" strokeDasharray="5 3" />
          <polygon points="270,100 266,109 274,109" fill="#ea580c" />
          <text x="264" y="164" fontSize="12" fontWeight="700" fill="#ea580c">A'</text>
          <text x="264" y="92" fontSize="12" fontWeight="700" fill="#ea580c">B'</text>
        </svg>
        <p className="text-xs text-slate-500">
          Giao điểm của tia BO và đường kéo dài của tia ló hướng qua F tạo thành
          ảnh ảo A'B' cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự (d' =
          4,8 cm; A'B' = 3,6 mm).
        </p>
      </div>
    </div>
  );
}
