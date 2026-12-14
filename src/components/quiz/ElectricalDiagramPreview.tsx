interface ElectricalDiagramPreviewProps {
  type: 'staircase_circuit' | 'board_circuit';
}

export function ElectricalDiagramPreview({
  type,
}: ElectricalDiagramPreviewProps) {
  if (type === 'staircase_circuit') {
    return (
      <div className="space-y-4 pt-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-700">
            Minh họa 1: Sơ đồ nguyên lí mạch đèn cầu thang
          </div>
          <svg
            viewBox="0 0 640 220"
            className="w-full h-auto max-h-60"
            role="img"
            aria-label="Sơ đồ nguyên lí mạch đèn cầu thang gồm nguồn điện, cầu chì, hai công tắc ba cực và một bóng đèn"
          >
            {/* Nguồn A và O */}
            <text x="26" y="74" fontSize="14" fontWeight="700" fill="#dc2626">
              A
            </text>
            <text x="26" y="180" fontSize="14" fontWeight="700" fill="#2563eb">
              O
            </text>

            {/* Dây pha A -> Cầu chì */}
            <line
              x1="46"
              y1="70"
              x2="100"
              y2="70"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <circle cx="46" cy="70" r="3.5" fill="#dc2626" />

            {/* Cầu chì CC */}
            <rect
              x="100"
              y="58"
              width="48"
              height="24"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line
              x1="100"
              y1="70"
              x2="148"
              y2="70"
              stroke="#dc2626"
              strokeWidth="2"
            />
            <text
              x="124"
              y="48"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
              fill="#334155"
            >
              CC
            </text>

            {/* Cầu chì -> cực chung CT1 */}
            <line
              x1="148"
              y1="70"
              x2="210"
              y2="70"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <circle cx="210" cy="70" r="3.5" fill="#0f172a" />
            <line
              x1="210"
              y1="70"
              x2="255"
              y2="52"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle cx="255" cy="52" r="3.5" fill="#0f172a" />
            <circle cx="255" cy="88" r="3.5" fill="#0f172a" />
            <text
              x="232"
              y="112"
              fontSize="12"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              CT1 (3 cực)
            </text>
            <text x="198" y="61" fontSize="11" fill="#475569">
              C
            </text>
            <text x="252" y="42" fontSize="11" fill="#475569">
              1
            </text>
            <text x="252" y="102" fontSize="11" fill="#475569">
              2
            </text>

            {/* 2 dây liên lạc giữa CT1 và CT2 */}
            <line
              x1="255"
              y1="52"
              x2="375"
              y2="52"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <line
              x1="255"
              y1="88"
              x2="375"
              y2="88"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <text
              x="315"
              y="40"
              fontSize="11"
              textAnchor="middle"
              fill="#64748b"
            >
              Hai dây liên lạc
            </text>

            {/* CT2 */}
            <circle cx="375" cy="52" r="3.5" fill="#0f172a" />
            <circle cx="375" cy="88" r="3.5" fill="#0f172a" />
            <circle cx="420" cy="70" r="3.5" fill="#0f172a" />
            <line
              x1="420"
              y1="70"
              x2="375"
              y2="52"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <text
              x="398"
              y="112"
              fontSize="12"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              CT2 (3 cực)
            </text>
            <text x="372" y="42" fontSize="11" fill="#475569">
              1
            </text>
            <text x="372" y="102" fontSize="11" fill="#475569">
              2
            </text>
            <text x="424" y="61" fontSize="11" fill="#475569">
              C
            </text>

            {/* CT2 -> Bóng đèn Đ */}
            <line
              x1="420"
              y1="70"
              x2="510"
              y2="70"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <circle
              cx="530"
              cy="70"
              r="20"
              fill="#fef9c3"
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <line
              x1="516"
              y1="56"
              x2="544"
              y2="84"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line
              x1="544"
              y1="56"
              x2="516"
              y2="84"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <text
              x="565"
              y="74"
              fontSize="13"
              fontWeight="700"
              fill="#0f172a"
            >
              Đ
            </text>

            {/* Bóng đèn -> dây trung tính O */}
            <polyline
              points="530,90 530,175 46,175"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            <circle cx="46" cy="175" r="3.5" fill="#2563eb" />
          </svg>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-700">
            Minh họa 2: Sơ đồ lắp đặt mạch đèn cầu thang
          </div>
          <svg
            viewBox="0 0 640 270"
            className="w-full h-auto max-h-72"
            role="img"
            aria-label="Sơ đồ lắp đặt mạch đèn cầu thang thể hiện dây nguồn, hai bảng điện đặt hai công tắc ba cực và vị trí bóng đèn"
          >
            {/* Dây nguồn A và O */}
            <text x="20" y="38" fontSize="14" fontWeight="700" fill="#dc2626">
              A
            </text>
            <text x="20" y="64" fontSize="14" fontWeight="700" fill="#2563eb">
              O
            </text>
            <line
              x1="40"
              y1="34"
              x2="600"
              y2="34"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <line
              x1="40"
              y1="60"
              x2="600"
              y2="60"
              stroke="#2563eb"
              strokeWidth="2.5"
            />

            {/* Bảng điện 1 */}
            <rect
              x="58"
              y="128"
              width="168"
              height="112"
              rx="8"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <text
              x="142"
              y="256"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
              fill="#334155"
            >
              Bảng điện 1 (tầng 1)
            </text>

            {/* CC trong Bảng điện 1 */}
            <rect
              x="82"
              y="156"
              width="42"
              height="22"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <text
              x="103"
              y="171"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              CC
            </text>

            {/* CT1 trong Bảng điện 1 */}
            <rect
              x="152"
              y="148"
              width="54"
              height="68"
              rx="5"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <text
              x="179"
              y="186"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              CT1
            </text>
            <circle cx="160" cy="167" r="3" fill="#0f172a" />
            <circle cx="198" cy="158" r="3" fill="#0f172a" />
            <circle cx="198" cy="198" r="3" fill="#0f172a" />

            {/* Đèn cầu thang Đ */}
            <circle
              cx="322"
              cy="148"
              r="20"
              fill="#fef9c3"
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <line
              x1="308"
              y1="134"
              x2="336"
              y2="162"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line
              x1="336"
              y1="134"
              x2="308"
              y2="162"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <text
              x="322"
              y="186"
              fontSize="12"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              Đèn (Đ)
            </text>

            {/* Bảng điện 2 */}
            <rect
              x="430"
              y="128"
              width="148"
              height="112"
              rx="8"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <text
              x="504"
              y="256"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
              fill="#334155"
            >
              Bảng điện 2 (tầng 2)
            </text>

            {/* CT2 trong Bảng điện 2 */}
            <rect
              x="474"
              y="148"
              width="60"
              height="68"
              rx="5"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <text
              x="504"
              y="186"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
              fill="#0f172a"
            >
              CT2
            </text>
            <circle cx="482" cy="158" r="3" fill="#0f172a" />
            <circle cx="482" cy="198" r="3" fill="#0f172a" />
            <circle cx="526" cy="167" r="3" fill="#0f172a" />

            {/* Đi dây thực tế */}
            {/* A -> CC -> CT1(C) */}
            <polyline
              points="103,34 103,156"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.2"
            />
            <circle cx="103" cy="34" r="3.5" fill="#dc2626" />
            <polyline
              points="124,167 160,167"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.2"
            />

            {/* Hai dây liên lạc từ CT1 -> CT2 đi trên máng dây */}
            <polyline
              points="198,158 198,92 482,92 482,158"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2"
            />
            <polyline
              points="198,198 212,198 212,106 462,106 462,198 482,198"
              fill="none"
              stroke="#ea580c"
              strokeWidth="2"
            />

            {/* CT2(C) -> Đèn Đ */}
            <polyline
              points="526,167 554,167 554,78 310,78 310,132"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.2"
            />

            {/* Đèn Đ -> Dây O */}
            <polyline
              points="334,132 334,60"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.2"
            />
            <circle cx="334" cy="60" r="3.5" fill="#2563eb" />
          </svg>
          <p className="text-xs text-slate-500">
            Quy ước nét vẽ: Dây pha (A) và dây nối điều khiển màu đỏ/cam; dây
            trung tính (O) màu xanh; khung bảng điện vẽ bằng nét đứt.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-2">
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-700">
          Minh họa: Sơ đồ lắp đặt mạch điện bảng điện (cầu chì, ổ cắm, công tắc
          điều khiển 1 bóng đèn)
        </div>
        <svg
          viewBox="0 0 640 270"
          className="w-full h-auto max-h-72"
          role="img"
          aria-label="Sơ đồ lắp đặt mạch điện bảng điện gồm nguồn điện, cầu chì, ổ cắm điện, công tắc hai cực và một bóng đèn"
        >
          {/* Dây nguồn A và O */}
          <text x="20" y="42" fontSize="14" fontWeight="700" fill="#dc2626">
            A
          </text>
          <text x="20" y="72" fontSize="14" fontWeight="700" fill="#2563eb">
            O
          </text>
          <line
            x1="40"
            y1="38"
            x2="590"
            y2="38"
            stroke="#dc2626"
            strokeWidth="2.5"
          />
          <line
            x1="40"
            y1="68"
            x2="590"
            y2="68"
            stroke="#2563eb"
            strokeWidth="2.5"
          />

          {/* Bảng điện */}
          <rect
            x="70"
            y="124"
            width="285"
            height="112"
            rx="8"
            fill="#f8fafc"
            stroke="#64748b"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          <text
            x="212"
            y="254"
            fontSize="12"
            fontWeight="600"
            textAnchor="middle"
            fill="#334155"
          >
            Bảng điện
          </text>

          {/* Cầu chì CC */}
          <rect
            x="92"
            y="162"
            width="50"
            height="24"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <text
            x="117"
            y="178"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
            fill="#0f172a"
          >
            CC
          </text>

          {/* Ổ lấy điện */}
          <rect
            x="184"
            y="152"
            width="54"
            height="46"
            rx="6"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <circle cx="201" cy="175" r="4" fill="#0f172a" />
          <circle cx="221" cy="175" r="4" fill="#0f172a" />
          <text
            x="211"
            y="214"
            fontSize="11"
            fontWeight="600"
            textAnchor="middle"
            fill="#334155"
          >
            Ổ cắm
          </text>

          {/* Công tắc CT */}
          <rect
            x="278"
            y="152"
            width="52"
            height="46"
            rx="6"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <circle cx="294" cy="175" r="3.5" fill="#0f172a" />
          <circle cx="314" cy="175" r="3.5" fill="#0f172a" />
          <line
            x1="294"
            y1="175"
            x2="312"
            y2="165"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <text
            x="304"
            y="214"
            fontSize="11"
            fontWeight="600"
            textAnchor="middle"
            fill="#334155"
          >
            Công tắc
          </text>

          {/* Bóng đèn Đ */}
          <circle
            cx="490"
            cy="168"
            r="22"
            fill="#fef9c3"
            stroke="#0f172a"
            strokeWidth="2.2"
          />
          <line
            x1="474"
            y1="152"
            x2="506"
            y2="184"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <line
            x1="506"
            y1="152"
            x2="474"
            y2="184"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <text
            x="490"
            y="208"
            fontSize="12"
            fontWeight="700"
            textAnchor="middle"
            fill="#0f172a"
          >
            Bóng đèn (Đ)
          </text>

          {/* Nối dây pha A -> CC -> cực trái Ổ cắm & đầu vào Công tắc */}
          <polyline
            points="117,38 117,162"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
          />
          <circle cx="117" cy="38" r="3.5" fill="#dc2626" />
          <polyline
            points="142,175 201,175"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
          />
          <polyline
            points="166,175 166,140 294,140 294,175"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
          />
          <circle cx="166" cy="175" r="3" fill="#dc2626" />

          {/* Công tắc -> Đèn */}
          <polyline
            points="314,175 314,98 476,98 476,150"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
          />

          {/* Dây trung tính O -> cực phải Ổ cắm & Đèn */}
          <polyline
            points="221,68 221,175"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
          />
          <circle cx="221" cy="68" r="3.5" fill="#2563eb" />
          <polyline
            points="504,68 504,150"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
          />
          <circle cx="504" cy="68" r="3.5" fill="#2563eb" />
        </svg>
        <p className="text-xs text-slate-500">
          Dây pha (đỏ) đi qua cầu chì rồi chia nhánh tới một cực của ổ cắm và
          đầu vào công tắc; dây trung tính (xanh) nối trực tiếp tới cực còn lại
          của ổ cắm và bóng đèn.
        </p>
      </div>
    </div>
  );
}
