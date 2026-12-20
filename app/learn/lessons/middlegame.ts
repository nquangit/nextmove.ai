import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    id: 'evaluate-position',
    category: 'middlegame',
    title: 'Đánh giá thế cờ & lập kế hoạch',
    level: 1,
    intro: `Khi không có đòn chiến thuật, hãy đánh giá thế cờ theo các yếu tố rồi chọn kế hoạch nhắm vào điểm yếu của đối phương:

1. **Vật chất** — ai hơn quân? (Hậu 9, Xe 5, Tượng 3, Mã 3, Tốt 1)
2. **An toàn Vua** — Vua đã nhập thành chưa, tốt che chắn còn nguyên không?
3. **Hoạt động của quân** — quân nào đứng tốt, quân nào thụ động? Ai kiểm soát cột mở, đường chéo dài?
4. **Cấu trúc tốt** — tốt cô lập, tốt chồng, tốt lạc hậu, tốt thông.
5. **Không gian & trung tâm** — ai kiểm soát nhiều ô hơn?

**Lập kế hoạch:** tìm quân kém nhất của mình và cải thiện nó; tìm điểm yếu của đối phương và dồn quân vào đó; đẩy tốt ở cánh mình có ưu thế (thường là cánh mà chuỗi tốt hướng tới).

**Hỏi trước mỗi nước:** Đối phương vừa đi nhằm mục đích gì? Nước mình có để lại quân không được bảo vệ không?`,
    ideas: ['Cải thiện quân tệ nhất.', 'Chơi ở cánh mà mình mạnh hơn.', 'Một kế hoạch tầm thường vẫn tốt hơn không có kế hoạch.'],
    lines: [],
  },
  {
    id: 'opera-game',
    category: 'middlegame',
    title: 'Ván Opera: Morphy – Brunswick & Isouard (1858)',
    level: 1,
    side: 'w',
    intro: 'Ván cờ dạy học nổi tiếng nhất mọi thời đại. Morphy minh họa hoàn hảo: **phát triển nhanh, mở thế cờ khi đối phương chậm phát triển, ghim quân, tập trung lực lượng vào Vua** rồi kết thúc bằng thí Hậu.',
    ideas: ['Đổi Tượng lấy Mã để dẫn trước phát triển.', 'Nhập thành dài đưa Xe vào cột d mở.', 'Đòn kết thúc: thí Hậu thu hút Mã rồi Xe chiếu bí.'],
    lines: [
      {
        name: 'Ván đấu',
        pgn: `1.e4 e5 2.Nf3 d6 {Phòng thủ Philidor — hơi thụ động.} 3.d4 Bg4?! {Ghim Mã nhưng sẽ phải đổi Tượng.} 4.dxe5 Bxf3 {(4...dxe5 5.Qxd8+ mất tốt e5.)} 5.Qxf3 dxe5
6.Bc4 {Đe dọa Qxf7#.} Nf6 7.Qb3! {Tấn công cùng lúc f7 và b7.} Qe7 {Bảo vệ f7, chấp nhận chặn Tượng f8.} 8.Nc3 {Morphy tiếp tục phát triển thay vì ăn tốt b7.}
c6 9.Bg5 {Ghim Mã f6.} b5? 10.Nxb5! {Thí Mã mở đường tấn công.} cxb5 11.Bxb5+ Nbd7 12.O-O-O {Xe vào cột d, Mã d7 bị ghim đôi.} Rd8
13.Rxd7! Rxd7 14.Rd1 {Thêm áp lực lên Xe d7 bị ghim.} Qe6 15.Bxd7+ Nxd7 16.Qb8+!! {Thí Hậu thu hút Mã d7.} Nxb8 17.Rd8# {Chiếu bí.}`,
      },
    ],
  },
  {
    id: 'pawn-structure',
    category: 'middlegame',
    title: 'Cấu trúc tốt',
    level: 2,
    fen: 'r1bqk2r/pp2nppp/2n5/1Bbp4/8/5N2/PPPN1PPP/R1BQ1RK1 w kq - 2 9',
    intro: `Tốt không thể đi lùi, nên cấu trúc tốt quyết định kế hoạch dài hạn.

- **Tốt cô lập** (như d5 ở thế này): không có tốt cùng phe ở cột bên cạnh bảo vệ. *Ưu:* không gian, cột nửa mở, ô tiền đồn e4/c4. *Nhược:* ô phía trước (d4) là ô chặn tuyệt vời cho Mã đối phương; yếu trong tàn cuộc.
- **Tốt chồng:** hai tốt cùng cột — khó bảo vệ, nhưng mở thêm cột cho Xe.
- **Tốt lạc hậu:** bị tụt lại, không được tốt khác bảo vệ và không tiến được an toàn.
- **Tốt thông:** không có tốt đối phương cản ở cột đó và hai cột bên cạnh — càng về cuối ván càng mạnh.
- **Chuỗi tốt:** tấn công **đáy** chuỗi (ví dụ ...c5 vào d4 trong Phòng thủ Pháp).

**Với tốt cô lập:** bên có nó nên chơi chủ động, tấn công (đẩy d5 đúng lúc); bên kia nên **phong tỏa** ô phía trước và đổi quân.`,
    ideas: ['Phong tỏa tốt cô lập bằng Mã.', 'Đổi quân nhẹ khi chống lại tốt cô lập.', 'Đừng tạo điểm yếu tốt không cần thiết.'],
    arrows: ['d2b3', 'b3d4'],
    lines: [
      {
        name: 'Phong tỏa ô d4',
        pgn: `9.Nb3 {Mã hướng về d4 — ô phong tỏa lý tưởng trước tốt cô lập.} Bd6 10.Nbd4 O-O 11.c3 {Củng cố Mã d4.} Bg4 {Đen dùng sự hoạt động của quân để bù lại điểm yếu.}`,
      },
    ],
  },
  {
    id: 'outposts',
    category: 'middlegame',
    title: 'Ô mạnh & tiền đồn',
    level: 2,
    fen: 'rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1B3/PPP1BPPP/R2Q1RK1 w - - 6 10',
    intro: 'Một **ô mạnh (tiền đồn)** là ô không thể bị tốt đối phương đuổi, lý tưởng ở trung tâm hoặc trong lãnh thổ đối phương, được tốt mình bảo vệ. Mã đứng ở tiền đồn thường mạnh ngang Xe.\n\nỞ thế Najdorf này, sau ...e5 ô **d5** không còn tốt Đen nào kiểm soát được — trận chiến xoay quanh ô d5.',
    ideas: ['Mã cần tiền đồn; Tượng cần đường chéo mở.', 'Đổi quân phòng thủ ô mạnh (ví dụ Tượng e6) để chiếm nó.', 'Bên có ô yếu thường giữ Tượng cùng màu để bảo vệ.'],
    arrows: ['c3d5', 'e2g4'],
    lines: [
      {
        name: 'Giữ chặt ô d5',
        pgn: `10.Qd2 Nbd7 11.a4 {Ngăn ...b5 — Đen không thể đuổi Mã c3 khỏi việc kiểm soát d5.} Rc8 12.a5 {Cố định tốt b7 của Đen. Kế hoạch tiếp: Rfd1, Bf3, Nd5.}`,
      },
    ],
  },
  {
    id: 'good-bad-bishop',
    category: 'middlegame',
    title: 'Tượng tốt, Tượng xấu & cặp Tượng',
    level: 2,
    side: 'b',
    fen: 'r1b1kb1r/pp2nppp/1qn1p3/3pP3/3P4/5N2/PP2BPPP/RNBQK2R w KQkq - 1 8',
    intro: `**Tượng xấu** là Tượng bị chính tốt nhà (cùng màu ô) chặn đường. Ở Phòng thủ Pháp, Tượng c8 của Đen bị chuỗi e6-d5 nhốt.

**Quy tắc:** đặt tốt trên ô **khác màu** với Tượng của mình. Tìm cách đổi Tượng xấu (ví dụ ...b6 + ...Ba6) hoặc đưa nó ra ngoài chuỗi tốt.

**Cặp Tượng** trong thế cờ mở mạnh hơn Tượng + Mã hoặc hai Mã khoảng nửa tốt. Ngược lại, trong thế đóng, Mã thường tốt hơn.`,
    ideas: ['Mở thế cờ khi có cặp Tượng.', 'Đóng thế cờ khi có Mã đấu Tượng.', 'Tượng khác màu: hòa trong tàn cuộc, nhưng mạnh cho bên tấn công trong trung cuộc.'],
    lines: [
      {
        name: 'Đen chơi với Tượng c8 xấu',
        pgn: `8.Na3 Nf5 {Mã ép d4.} 9.Nc2 Bb4+ {Đổi Tượng "tốt" (f8) thì Tượng c8 càng xấu — Đen cân nhắc.} 10.Kf1 Bd7 {Tượng c8 chỉ đi được d7 — đúng là Tượng xấu.}`,
      },
    ],
  },
  {
    id: 'open-files',
    category: 'middlegame',
    title: 'Cột mở, Xe trên hàng 7',
    level: 1,
    fen: '3r2k1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 1',
    intro: `Xe cần **cột mở** (không có tốt) hoặc nửa mở. Kế hoạch điển hình:

1. Chiếm cột mở (thường cột c, d hoặc e).
2. Chồng Xe (hai Xe cùng cột) hoặc Hậu + Xe.
3. Xâm nhập **hàng 7** (hàng 2 với Đen): Xe ở hàng 7 tấn công tốt và nhốt Vua đối phương.

Hai Xe trên hàng 7 ("lợn trên hàng 7") thường đủ để chiếu bí hoặc chiếu hòa.`,
    ideas: ['Ai chiếm cột mở trước thường có lợi.', 'Đổi Xe trên cột mở để giành quyền kiểm soát.', 'Vua chủ động khi đã đổi Hậu.'],
    lines: [
      {
        name: 'Xâm nhập hàng 7',
        pgn: `1.Rc7! {Xe Đen bị kẹt sau tốt d5 — Xe Trắng chiếm cột c mở và lên hàng 7.} b5 2.Rxa7 Rb8 3.Kf1 {Hơn tốt, Xe hàng 7 vẫn trói Đen; tiếp theo Vua vào trung tâm.}`,
      },
    ],
  },
  {
    id: 'minority-attack',
    category: 'middlegame',
    title: 'Tấn công thiểu số (cấu trúc Carlsbad)',
    level: 3,
    fen: 'r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 9 11',
    intro: 'Trong cấu trúc Carlsbad (Gambit Hậu biến đổi), Trắng có 2 tốt cánh Hậu (a, b) đấu 3 tốt của Đen (a, b, c). Nghe vô lý nhưng Trắng đẩy **b4-b5** để đổi tốt và **tạo điểm yếu** ở c6 hoặc tốt d5 cô lập cho Đen.',
    ideas: ['Mục tiêu: tạo tốt c6 lạc hậu hoặc tốt d5 cô lập.', 'Xe b1, tốt a3/a4 hỗ trợ b4-b5.', 'Đen phản công cánh Vua (...Ne4, ...Ng6, ...f5).'],
    arrows: ['b2b4', 'b4b5'],
    lines: [
      {
        name: 'Kế hoạch b4-b5',
        pgn: `11.Rab1 {Xe hỗ trợ tốt b.} Ng6 {Đen chuyển quân sang cánh Vua.} 12.b4 a6 13.a4 Bd6 14.b5 axb5 15.axb5 {Đen sắp phải chọn: ...cxb5 để lại tốt d5 cô lập, hoặc để Trắng bxc6 tạo tốt c6 lạc hậu.}`,
      },
    ],
  },
  {
    id: 'greek-gift',
    category: 'middlegame',
    title: 'Thí Tượng h7 ("Món quà Hy Lạp")',
    level: 3,
    fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8',
    intro: `Hy sinh kinh điển: **Bxh7+**, rồi **Ng5+** và **Qh5** (hoặc Qd3/Qg4) tấn công Vua đã nhập thành.

**Điều kiện thường cần:** Tượng d3 nhắm h7, Mã f3 nhảy được g5 mà Đen không ăn được bằng Tượng e7, Hậu tới h5 nhanh, tốt e5 lấy mất ô f6 của Mã phòng thủ, Đen không có Mã f6.

Ở đây Tượng Đen ở b4 (không kiểm soát g5) và tốt e5 đuổi Mã khỏi f6 — thời điểm hoàn hảo.`,
    ideas: ['Kiểm tra các điều kiện trước khi thí.', 'Nếu Vua lui g8, Qh5 đe dọa Qh7#.', 'Nếu Vua ra g6/h6, Hậu + Mã + tốt h tiếp tục săn Vua.'],
    arrows: ['d3h7'],
    lines: [
      {
        name: 'Đòn thí',
        pgn: `8.Bxh7+! Kxh7 9.Ng5+ {Mã chiếu, Tượng b4 không quay về kịp.} Kg8 10.Qh5 {Đe dọa Qh7#.} Qxg5 {Đen buộc trả Hậu.} 11.Bxg5 {Trắng hơn Hậu đổi Mã + Tượng và vẫn tấn công.}`,
      },
    ],
  },
  {
    id: 'opposite-castling',
    category: 'middlegame',
    title: 'Tấn công hai cánh & đẩy tốt vào Vua',
    level: 3,
    side: 'b',
    fen: 'r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9',
    intro: `Khi trung tâm **bị khóa**, hai bên tấn công ở hai cánh khác nhau. Quy tắc: **tấn công ở cánh mà chuỗi tốt của mình hướng tới.**

Ở Ấn Độ cổ: chuỗi tốt Đen d6-e5 hướng về cánh Vua → Đen đẩy ...f5-f4, ...g5-g4. Chuỗi Trắng d5-e4 hướng về cánh Hậu → Trắng đẩy c5, b4.

Khi **nhập thành khác cánh**, đẩy tốt vào Vua đối phương không làm yếu Vua mình — đó là cuộc đua tốc độ, mỗi nhịp đều quý.`,
    ideas: ['Trung tâm đóng → tấn công cánh; trung tâm mở → tấn công cánh nguy hiểm.', 'Đếm nhịp: ai mở được cột vào Vua trước?', 'Đừng phòng thủ thụ động khi đang đua tấn công.'],
    lines: [
      {
        name: 'Cuộc đua hai cánh',
        pgn: `9.Ne1 {Chuẩn bị f3 và c5.} Nd7 {Mở đường cho tốt f.} 10.Be3 f5 11.f3 f4 {Tốt f đuổi Tượng, mở đường cho ...g5-g4.} 12.Bf2 g5 13.c5 Ng6 {Đen dồn quân về cánh Vua, Trắng phá cánh Hậu — ai nhanh hơn sẽ thắng.}`,
      },
    ],
  },
  {
    id: 'exchanges-prophylaxis',
    category: 'middlegame',
    title: 'Khi nào đổi quân & tư duy phòng ngừa',
    level: 2,
    intro: `**Nên đổi quân khi:**
- Mình hơn vật chất (đổi quân, không đổi tốt).
- Mình **thiếu** không gian: mỗi lần đổi quân giúp các quân còn lại có chỗ đứng (ngược lại, bên có nhiều không gian nên tránh đổi).
- Đổi quân tấn công nguy hiểm nhất của đối phương, hoặc quân phòng thủ tốt nhất của họ.
- Đổi để đi vào tàn cuộc thắng (ví dụ có tốt thông xa).

**Không nên đổi khi:** mình đang tấn công, quân mình hoạt động hơn, hoặc đổi làm mình mất ô mạnh/cặp Tượng.

**Tư duy phòng ngừa (prophylaxis — Nimzowitsch, Petrosian, Karpov):** trước khi thực hiện kế hoạch của mình, hãy hỏi *"đối phương muốn làm gì?"* rồi ngăn chặn nó. Ví dụ: h3 ngăn ...Bg4, a4 ngăn ...b5, Kh1 tránh chiếu trên đường chéo g1-a7.`,
    ideas: ['Bên thiếu không gian nên đổi quân.', 'Một nước phòng ngừa đúng lúc có thể đáng giá hơn một đòn tấn công.', '"Quân tệ nhất" — cải thiện hoặc đổi nó.'],
    lines: [],
  },
];
