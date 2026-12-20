import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    id: 'tactics-overview',
    category: 'tactics',
    title: 'Tổng quan các đòn chiến thuật',
    level: 1,
    intro: `"Cờ vua 99% là chiến thuật" (Teichmann). Phần lớn ván cờ ở trình độ phổ thông được quyết định bởi một đòn chiến thuật.

**Các motif cơ bản:**
- **Đòn đôi / chĩa (fork):** một quân tấn công hai mục tiêu cùng lúc.
- **Ghim (pin):** quân bị ghim không thể (hoặc không nên) rời đi vì sẽ lộ quân giá trị hơn phía sau.
- **Xiên (skewer):** ngược với ghim — quân giá trị hơn đứng trước, buộc phải tránh và để lộ quân phía sau.
- **Đòn mở / chiếu mở:** một quân di chuyển để mở đường tấn công cho quân phía sau.
- **Chiếu đôi:** hai quân cùng chiếu — chỉ có thể chạy Vua.
- **Đánh lạc hướng (deflection):** buộc quân phòng thủ rời vị trí.
- **Thu hút (decoy):** kéo quân đối phương vào một ô xấu.
- **Loại bỏ quân phòng thủ:** ăn hoặc đổi quân đang bảo vệ điểm then chốt.
- **Quá tải:** một quân phải bảo vệ hai thứ cùng lúc.
- **Nước trung gian (zwischenzug):** thay vì ăn lại ngay, chen vào một nước đe dọa mạnh hơn.
- **Xuyên (X-ray), chặn (interference), dọn đường (clearance), "liều mạng" (desperado).**

**Thói quen trước mỗi nước:** xét **chiếu – ăn quân – đe dọa** của cả hai bên.`,
    ideas: ['Quân không được bảo vệ là mục tiêu (LPDO: "Loose Pieces Drop Off").', 'Vua và Hậu thẳng hàng → tìm ghim / xiên.', 'Hai quân cách nhau một bước Mã → tìm đòn chĩa.'],
    lines: [],
  },
  {
    id: 'tactic-fork',
    category: 'tactics',
    title: 'Đòn chĩa (Fork)',
    level: 1,
    fen: 'r3kb1r/pp3ppp/8/1N6/8/8/PPP2PPP/2KR3R w kq - 0 1',
    intro: 'Một quân tấn công **hai mục tiêu** cùng lúc. Mã là quân chĩa nguy hiểm nhất vì không bị chặn và tấn công theo kiểu "nhảy". Đòn chĩa có chiếu (royal fork) gần như luôn thắng quân.\n\n**Trắng đi trước. Tìm đòn chĩa.**',
    ideas: ['Tìm các ô mà Mã có thể chiếu Vua và tấn công quân khác cùng lúc.', 'Tốt và Hậu cũng chĩa rất tốt.'],
    arrows: ['b5c7'],
    lines: [{ name: 'Lời giải', pgn: `1.Nc7+ {Chiếu Vua và tấn công Xe a8.} Ke7 2.Nxa8 {Trắng hơn trọn một Xe.}` }],
  },
  {
    id: 'tactic-pin',
    category: 'tactics',
    title: 'Đòn ghim (Pin)',
    level: 1,
    fen: '4k3/1p3pp1/2n5/1B6/3P4/8/5PP1/4K3 w - - 0 1',
    intro: 'Tượng b5 **ghim tuyệt đối** Mã c6 vào Vua e8: Mã không được phép di chuyển. Khi một quân bị ghim, hãy **tấn công nó thêm** — đặc biệt bằng tốt.\n\n**Trắng đi trước.**',
    ideas: ['Ghim tuyệt đối (vào Vua): quân bị ghim không được đi.', 'Ghim tương đối (vào Hậu/Xe): đi được nhưng mất quân phía sau.', 'Tấn công quân bị ghim bằng quân rẻ hơn.'],
    lines: [{ name: 'Lời giải', pgn: `1.d5! {Tốt tấn công Mã bị ghim — Mã không thể chạy.} Ke7 2.dxc6 bxc6 3.Bxc6 {Trắng hơn một Tượng.}` }],
  },
  {
    id: 'tactic-skewer',
    category: 'tactics',
    title: 'Đòn xiên (Skewer)',
    level: 1,
    fen: '8/8/8/3k2q1/8/8/8/RK6 w - - 0 1',
    intro: 'Ngược với ghim: quân **giá trị hơn đứng trước**. Khi nó bị tấn công và phải tránh, quân phía sau bị ăn.\n\n**Trắng đi trước.**',
    ideas: ['Vua và Hậu cùng hàng/cột/đường chéo → tìm xiên.', 'Xe và Tượng là quân xiên điển hình.'],
    lines: [{ name: 'Lời giải', pgn: `1.Ra5+ {Chiếu theo hàng 5 — Hậu g5 đứng sau Vua.} Ke6 2.Rxg5 {Ăn Hậu.}` }],
  },
  {
    id: 'tactic-discovered',
    category: 'tactics',
    title: 'Đòn mở & chiếu mở',
    level: 2,
    fen: '4k3/5ppp/8/8/q3N3/8/5PPP/4R1K1 w - - 0 1',
    intro: 'Mã e4 đang chắn cột e giữa Xe e1 và Vua e8. Khi Mã nhảy đi, Xe **chiếu mở** — và chính Mã có thể tấn công một quân khác. Đối phương chỉ kịp xử lý nước chiếu.\n\n**Trắng đi trước.**',
    ideas: ['Quân chắn giữa quân tầm xa và mục tiêu = "khẩu pháo" sẵn sàng.', 'Chiếu mở cho phép quân di chuyển làm bất cứ điều gì, kể cả đứng ở ô bị tấn công.'],
    lines: [{ name: 'Lời giải', pgn: `1.Nc3+ {Chiếu mở từ Xe e1; Mã c3 tấn công Hậu a4.} Kf8 2.Nxa4 {Trắng ăn Hậu.}` }],
  },
  {
    id: 'tactic-double-check',
    category: 'tactics',
    title: 'Chiếu đôi: Réti – Tartakower (1910)',
    level: 2,
    side: 'w',
    intro: 'Chiếu đôi là nước chiếu mạnh nhất: hai quân cùng chiếu, không thể chặn hay ăn cả hai — **Vua bắt buộc phải chạy**. Ván cờ ngắn nổi tiếng này kết thúc bằng thí Hậu rồi chiếu đôi.',
    ideas: ['Chiếu đôi cho phép thí cả quân đang chiếu.', 'Vua Đen chưa nhập thành, cột d mở = thảm họa.'],
    lines: [
      {
        name: 'Ván đấu',
        pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5?! 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O {Thí tốt e4, Xe vào cột d.} Nxe4?
9.Qd8+!! {Thí Hậu kéo Vua lên d8.} Kxd8 10.Bg5+ {Chiếu đôi: Tượng g5 và Xe d1.} Kc7 {(10...Ke8 11.Rd8#)} 11.Bd8# {Chiếu bí.}`,
      },
    ],
  },
  {
    id: 'tactic-overload',
    category: 'tactics',
    title: 'Quá tải & hàng cuối',
    level: 2,
    fen: '3r2k1/5ppp/8/3q4/8/5Q1P/5PP1/4R1K1 w - - 0 1',
    intro: 'Xe d8 của Đen phải làm **hai việc**: bảo vệ Hậu d5 và bảo vệ hàng cuối khỏi Re8#. Một quân không thể làm cả hai.\n\n**Trắng đi trước.**',
    ideas: ['Liệt kê nhiệm vụ của từng quân phòng thủ.', 'Vua không có "lỗ thở" (h6/h3) → coi chừng chiếu bí hàng cuối.'],
    lines: [
      { name: 'Lời giải', pgn: `1.Qxd5! {Ăn Hậu.} Rxd5?? {Xe rời hàng cuối…} 2.Re8# {Chiếu bí hàng cuối.}` },
      { name: 'Nếu Đen không ăn lại', pgn: `1.Qxd5 Rf8 2.Qd7 {Trắng hơn trọn một Hậu.}` },
      { name: 'Đánh lạc hướng cũng thắng: 1.Re8+', pgn: `1.Re8+ {Thí Xe để kéo Xe d8 rời khỏi việc bảo vệ Hậu.} Rxe8 2.Qxd5 {Trắng hơn Hậu đổi Xe.}` },
    ],
  },
  {
    id: 'tactic-decoy',
    category: 'tactics',
    title: 'Thu hút (Decoy) + chĩa',
    level: 2,
    fen: '5rk1/6pp/1q6/4N3/8/8/6PP/5R1K w - - 0 1',
    intro: 'Thu hút = thí quân để kéo quân đối phương (thường là Vua) vào một ô xấu. Ở đây Vua Đen bị kéo lên f8 — đúng ô bị Mã chĩa.\n\n**Trắng đi trước.**',
    ideas: ['Tìm ô chĩa trước, rồi tìm cách đưa mục tiêu vào ô đó.'],
    lines: [{ name: 'Lời giải', pgn: `1.Rxf8+! {Đổi Xe để kéo Vua lên f8.} Kxf8 2.Nd7+ {Chĩa Vua f8 và Hậu b6.} Ke7 3.Nxb6 {Trắng hơn một Mã.}` }],
  },
  {
    id: 'tactic-remove-defender',
    category: 'tactics',
    title: 'Loại bỏ quân phòng thủ',
    level: 2,
    fen: '3q1rk1/pp3ppp/5n2/6BQ/8/3B4/PPP2PPP/6K1 w - - 0 1',
    intro: 'Mã f6 vừa bảo vệ h7 vừa tấn công Hậu h5. Hậu + Tượng d3 nhắm h7 — chỉ cần **loại bỏ Mã f6**.\n\n**Trắng đi trước.**',
    ideas: ['Xác định quân phòng thủ then chốt rồi ăn/đổi nó.'],
    lines: [
      { name: 'Lời giải', pgn: `1.Bxf6! {Ăn quân phòng thủ, đồng thời tấn công Hậu d8.} g6 {Chặn đường chiếu bí.} 2.Bxd8 gxh5 3.Bf6 {Trắng hơn trọn một Hậu.}` },
      { name: 'Nếu 1...gxf6', pgn: `1.Bxf6 gxf6 2.Qxh7# {Không còn Mã bảo vệ h7.}` },
      { name: 'Nếu 1...Qxf6', pgn: `1.Bxf6 Qxf6 2.Qxh7# {Chiếu bí kiểu Hậu + Tượng.}` },
    ],
  },
  // ───── Mẫu chiếu bí ─────
  {
    id: 'mate-back-rank',
    category: 'tactics',
    title: 'Mẫu chiếu bí: Hàng cuối',
    level: 1,
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    intro: 'Vua nhập thành sau ba tốt chưa đẩy không có ô thoát. Một Xe hoặc Hậu lên hàng cuối là chiếu bí.\n\n**Phòng ngừa:** tạo "lỗ thở" bằng h3/h6 khi thế cờ yên tĩnh.',
    lines: [{ name: 'Lời giải', pgn: `1.Rd8# {Vua bị ba tốt nhà vây kín.}` }],
  },
  {
    id: 'mate-smothered',
    category: 'tactics',
    title: 'Mẫu chiếu bí: Bí ngạt (Philidor)',
    level: 2,
    fen: '4r2k/pp4pp/8/4N3/2Q5/8/PP4PP/6K1 w - - 0 1',
    intro: 'Vua bị chính quân nhà bao vây, Mã chiếu bí. Mẫu kinh điển "di sản Philidor": chiếu Mã → chiếu đôi → thí Hậu ở g8 → Mã chiếu bí.',
    lines: [
      {
        name: 'Lời giải',
        pgn: `1.Nf7+ Kg8 2.Nh6+ {Chiếu đôi: Mã h6 và Hậu c4.} Kh8 3.Qg8+!! {Thí Hậu — Vua không ăn được vì Mã h6 bảo vệ.} Rxg8 4.Nf7# {Chiếu bí ngạt.}`,
      },
      { name: 'Nếu 2...Kf8', pgn: `1.Nf7+ Kg8 2.Nh6+ Kf8 3.Qf7# {Hậu được Mã h6 bảo vệ.}` },
    ],
  },
  {
    id: 'mate-anastasia',
    category: 'tactics',
    title: 'Mẫu chiếu bí: Anastasia',
    level: 2,
    fen: 'q4rk1/5ppp/8/3N3Q/8/3R4/5PPP/6K1 w - - 0 1',
    intro: 'Mã e7 khóa g8 và g6, tốt g7 của Đen chặn lối thoát; Xe chiếu bí theo cột h. Thường đi kèm thí Hậu ở h7.',
    lines: [{ name: 'Lời giải', pgn: `1.Ne7+ Kh8 2.Qxh7+!! Kxh7 3.Rh3# {Mã e7 khóa g8 và g6.}` }],
  },
  {
    id: 'mate-arabian',
    category: 'tactics',
    title: 'Mẫu chiếu bí: Ả Rập (Xe + Mã)',
    level: 1,
    fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1',
    intro: 'Vua ở góc, Mã f6 bảo vệ Xe h7 và khóa g8. Một trong những mẫu chiếu bí cổ nhất.',
    lines: [{ name: 'Lời giải', pgn: `1.Rh7# {Mã f6 bảo vệ Xe và khống chế g8.}` }],
  },
  {
    id: 'mate-boden',
    category: 'tactics',
    title: 'Mẫu chiếu bí: Boden (hai Tượng chéo)',
    level: 2,
    fen: '2kr3r/pp1n1ppp/2n5/8/4QB2/8/4BPPP/6K1 w - - 0 1',
    intro: 'Hai Tượng trên hai đường chéo cắt nhau chiếu bí Vua nhập thành dài. Thường bắt đầu bằng thí Hậu để mở đường chéo.',
    lines: [{ name: 'Lời giải', pgn: `1.Qxc6+! {Thí Hậu phá tốt b7.} bxc6 2.Ba6# {Tượng a6 chiếu, Tượng f4 khóa b8 và c7.}` }],
  },
];
