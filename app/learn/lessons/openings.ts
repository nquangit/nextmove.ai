import type { Lesson } from './types';

export const lessons: Lesson[] = [
  // ───────────── 1.e4 e5 ─────────────
  {
    id: 'italian-game',
    category: 'openings',
    title: 'Khai cuộc Ý (Giuoco Piano)',
    tag: 'C50–C54 · 1.e4 e5 2.Nf3 Nc6 3.Bc4',
    level: 1,
    side: 'w',
    intro:
      'Một trong những khai cuộc lâu đời và dễ học nhất. Trắng phát triển nhanh, Tượng c4 nhắm thẳng vào **f7** — ô yếu nhất của Đen vì lúc đầu chỉ có Vua bảo vệ.\n\nKế hoạch điển hình của Trắng: **c3 + d4** để dựng trung tâm tốt lớn, hoặc chơi chậm với **d3**, nhập thành rồi cơ động Mã b1-d2-f1-g3.',
    ideas: [
      'Phát triển Mã trước Tượng, nhập thành sớm.',
      'c3 chuẩn bị d4 — đừng đẩy d4 khi e4 chưa được bảo vệ.',
      'Đen giải phóng thế cờ bằng đòn ...d5 đúng lúc.',
      'Luôn để ý f7 (với Đen) và f2 (với Trắng).',
    ],
    lines: [
      {
        name: 'Biến chính: c3 + d4',
        pgn: `1.e4 {Chiếm trung tâm, mở đường cho Hậu và Tượng f1.} e5 {Đen cũng chiếm trung tâm.}
2.Nf3 {Phát triển Mã và tấn công ngay tốt e5.} Nc6 {Bảo vệ e5 bằng một nước phát triển.}
3.Bc4 {Tượng nhắm vào f7 — ô yếu nhất của Đen.} Bc5 {Đen đáp lại tương tự: Tượng nhắm f2.}
4.c3 {Chuẩn bị d4 để có trung tâm tốt lớn; đồng thời mở ô b3 cho Hậu.} Nf6 {Phản công tốt e4.}
5.d4 {Đúng kế hoạch: tấn công cùng lúc Tượng c5 và tốt e5.} exd4 6.cxd4 Bb4+ {Tượng phải rời c5; chiếu để không mất thời gian.}
7.Bd2 {Chặn chiếu và đề nghị đổi Tượng.} Bxd2+ 8.Nbxd2 d5! {Đòn phá trung tâm điển hình: không cho Trắng kịp củng cố e4-d4.}
9.exd5 Nxd5 10.Qb3 {Tấn công Mã d5 và gây áp lực lên b7.} Nce7 11.O-O O-O 12.Rfe1 c6 {Cân bằng: Trắng có tốt d4 cô lập nhưng quân hoạt động hơn.}`,
      },
      {
        name: 'Nếu Đen đi 3...Nf6 (Phòng thủ Hai Mã) — 4.d3',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 {Phòng thủ Hai Mã: phản công e4 thay vì ra Tượng.}
4.d3 {Cách chơi an toàn, hiện đại: giữ chắc e4, chơi chậm mà chắc.} Be7 5.O-O O-O 6.Re1 d6 7.c3 {Kế hoạch: Nbd2-f1-g3, sau đó d4 hoặc tấn công cánh Vua.}`,
      },
      {
        name: 'Nếu Đen đi 3...Nf6 — 4.Ng5 tấn công f7',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 {Nhắm thẳng f7 cùng Tượng c4.} d5! {Nước đáp đúng: chặn đường Tượng c4.}
5.exd5 Na5! {Đuổi Tượng; chấp nhận mất tốt để đổi lấy tốc độ phát triển. (5...Nxd5? cho phép đòn Fried Liver — xem mục Bẫy.)}
6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6 9.Nf3 e4 10.Ne5 {Đen kém một tốt nhưng có thế chủ động mạnh, Mã Trắng bị đuổi liên tục.}`,
      },
      {
        name: 'Nếu Đen đi 3...Be7 (Phòng thủ Hungary)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 {Thụ động nhưng chắc: tránh mọi đòn nhắm f7.}
4.d4 {Khi Đen thụ động, Trắng mở trung tâm ngay.} exd4 5.Nxd4 d6 6.O-O Nf6 7.Nc3 O-O 8.h3 {Trắng phát triển tự do và có nhiều không gian hơn.}`,
      },
    ],
  },
  {
    id: 'ruy-lopez',
    category: 'openings',
    title: 'Khai cuộc Tây Ban Nha (Ruy López)',
    tag: 'C60–C99 · 1.e4 e5 2.Nf3 Nc6 3.Bb5',
    level: 2,
    side: 'w',
    intro:
      'Khai cuộc "kinh điển nhất" với 1.e4 e5. Tượng b5 tấn công Mã c6 — quân đang bảo vệ e5 — tạo áp lực **gián tiếp** kéo dài suốt ván.\n\nĐiểm tinh tế: 4.Bxc6 rồi Nxe5 **chưa** ăn được tốt ngay (Đen có ...Qd4 hoặc ...Qg5), nhưng áp lực đó luôn treo lơ lửng.',
    ideas: [
      'Tượng lui a4-b3-c2 giữ đường chéo, không vội đổi.',
      'c3 + h3 rồi mới d4 — tránh ...Bg4 ghim Mã f3.',
      'Hành trình Mã b1-d2-f1-g3 hướng về cánh Vua.',
      'Đen chống đỡ bằng ...a6, ...b5, ...d6 và phản công cánh Hậu (...Na5, ...c5).',
    ],
    lines: [
      {
        name: 'Biến đóng (Morphy, Chigorin)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 {Tấn công quân bảo vệ e5.} a6 {Biến Morphy: "hỏi" Tượng ngay.}
4.Ba4 {Giữ đường chéo ghim, không đổi vội.} Nf6 5.O-O {Nhập thành trước: nếu ...Nxe4 thì Re1 lấy lại.} Be7
6.Re1 {Bảo vệ e4, chuẩn bị c3-d4.} b5 7.Bb3 d6 8.c3 {Tạo đường lui c2 cho Tượng và chuẩn bị d4.} O-O
9.h3 {Ngăn ...Bg4 ghim Mã trước khi đẩy d4.} Na5 {Biến Chigorin: đuổi Tượng, chuẩn bị ...c5.}
10.Bc2 c5 11.d4 Qc7 12.Nbd2 {Mã đi d2-f1-g3: hành trình kinh điển hướng về cánh Vua.}`,
      },
      {
        name: 'Nếu Đen đi 3...Nf6 (Phòng thủ Berlin)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 {Phòng thủ Berlin — "bức tường Berlin" cực kỳ vững chắc.}
4.O-O Nxe4 {Ăn tốt, biết Trắng sẽ lấy lại.} 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 {Tàn cuộc Berlin: Đen mất quyền nhập thành nhưng có cặp Tượng và thế rất khó phá.}`,
      },
      {
        name: 'Nếu Trắng đổi: 4.Bxc6 (Biến đổi quân)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 {Biến đổi quân: làm hỏng cấu trúc tốt của Đen.} dxc6 {Ăn về phía ngoài: mở đường cho Tượng c8; Đen có cặp Tượng.}
5.O-O f6 {Giữ e5 thật chắc.} 6.d4 exd4 7.Nxd4 c5 8.Nb3 Qxd1 9.Rxd1 {Trắng có đa số tốt cánh Vua 4 đấu 3 "sạch" — lợi thế dài hạn cho tàn cuộc.}`,
      },
      {
        name: 'Nếu Đen đi 5...Nxe4 (Biến mở)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 {Biến mở: Đen ăn tốt để có thế cờ hoạt động.}
6.d4 b5 7.Bb3 d5 8.dxe5 Be6 {Đen giữ Mã e4 mạnh ở trung tâm; Trắng nhắm vào tốt c6 và cột d.}`,
      },
    ],
  },
  {
    id: 'scotch-game',
    category: 'openings',
    title: 'Khai cuộc Scotland',
    tag: 'C45 · 1.e4 e5 2.Nf3 Nc6 3.d4',
    level: 1,
    side: 'w',
    intro:
      'Trắng mở trung tâm ngay ở nước 3. Ít lý thuyết hơn Tây Ban Nha, thế cờ rõ ràng: Mã Trắng chiếm d4, quân hai bên ra nhanh.',
    ideas: ['Mã d4 mạnh ở trung tâm — bảo vệ nó bằng Be3, c3.', 'Đen phản công d4 bằng ...Bc5, ...Qf6.', 'Biến 4...Nf6 5.Nxc6 bxc6 6.e5 cho Trắng không gian.'],
    lines: [
      {
        name: 'Biến chính 4...Bc5',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.d4 {Mở trung tâm ngay lập tức.} exd4 4.Nxd4 {Mã chiếm trung tâm.} Bc5 {Tấn công Mã d4.}
5.Be3 {Bảo vệ Mã bằng một nước phát triển.} Qf6 {Tăng áp lực lên d4.} 6.c3 Nge7 7.Bc4 {Phát triển và nhắm f7.} O-O 8.O-O Bb6 {Cân bằng, nhiều quân hoạt động.}`,
      },
      {
        name: 'Nếu Đen đi 4...Nf6 (Biến Mieses)',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 {Phản công e4.} 5.Nxc6 bxc6 6.e5 {Đuổi Mã f6, chiếm không gian.} Qe7 7.Qe2 Nd5 8.c4 {Trắng chiếm không gian; Đen có cặp tốt c giữa nhưng quân chủ động.}`,
      },
    ],
  },
  {
    id: 'kings-gambit',
    category: 'openings',
    title: 'Gambit Vua',
    tag: 'C30–C39 · 1.e4 e5 2.f4',
    level: 2,
    side: 'w',
    intro:
      'Khai cuộc lãng mạn của thế kỷ 19: Trắng **hy sinh tốt f** để phá trung tâm của Đen, mở cột f cho Xe và chiếm trung tâm bằng d4. Rủi ro: Vua Trắng bị lộ trên đường chéo e1-h4.',
    ideas: ['Nf3 ngăn ...Qh4+.', 'd4 + Bxf4 lấy lại tốt khi có thể.', 'Đen nên trả tốt đúng lúc để phát triển (...d5, ...d6).', 'Cẩn thận đường chéo e1-h4 và g1-a7.'],
    lines: [
      {
        name: 'Gambit được chấp nhận (Kieseritzky)',
        pgn: `1.e4 e5 2.f4 {Hy sinh tốt f để phá trung tâm và mở cột f.} exf4 {Gambit được chấp nhận.}
3.Nf3 {Ngăn ...Qh4+ và chuẩn bị d4.} g5 {Đen cố giữ tốt thừa.} 4.h4 {Phá chuỗi tốt ngay.} g4 5.Ne5 {Biến Kieseritzky: Mã nhảy vào trung tâm.}
Nf6 6.d4 d6 7.Nd3 Nxe4 8.Bxf4 {Trắng lấy lại tốt, thế cờ sắc bén cho cả hai bên.}`,
      },
      {
        name: 'Từ chối bằng 2...Bc5',
        pgn: `1.e4 e5 2.f4 Bc5 {Gambit từ chối: Tượng khóa đường chéo g1-a7, Trắng khó nhập thành ngắn.}
3.Nf3 d6 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 {Trắng có trung tâm tốt lớn, Đen phát triển tốt.}`,
      },
      {
        name: 'Bẫy: 2...Bc5 3.fxe5?? Qh4+',
        pgn: `1.e4 e5 2.f4 Bc5 3.fxe5?? {Tham ăn tốt.} Qh4+ {Đường chéo e1-h4 bỏ ngỏ!} 4.g3 Qxe4+ {Chiếu đôi tấn công: Vua và Xe h1.} 5.Qe2 Qxh1 {Đen hơn hẳn một Xe.}`,
      },
      {
        name: 'Phản gambit Falkbeer: 2...d5',
        pgn: `1.e4 e5 2.f4 d5 {Phản gambit: đánh vào trung tâm thay vì ăn tốt.} 3.exd5 exf4 {Biến hiện đại: giờ mới ăn tốt f.} 4.Nf3 Nf6 5.Bb5+ c6 6.dxc6 bxc6 7.Bc4 Nd5 {Đen phát triển nhanh, tốt f4 gây khó chịu.}`,
      },
    ],
  },
  {
    id: 'vienna-game',
    category: 'openings',
    title: 'Khai cuộc Vienna',
    tag: 'C25–C29 · 1.e4 e5 2.Nc3',
    level: 2,
    side: 'w',
    intro: 'Trắng ra Mã c3 trước, giữ lựa chọn f4 (như Gambit Vua) nhưng an toàn hơn vì e4 đã được bảo vệ.',
    ideas: ['f4 sau khi Mã c3 đã ra.', 'Đen đáp tốt nhất bằng ...d5 đánh trung tâm.', 'Bc4 nhắm f7 phối hợp với f4.'],
    lines: [
      {
        name: 'Gambit Vienna 3.f4 d5',
        pgn: `1.e4 e5 2.Nc3 {Phát triển Mã, giữ tùy chọn f4.} Nf6 3.f4 {Gambit Vienna.} d5 {Đáp trả đúng: phản công trung tâm.}
4.fxe5 Nxe4 5.Nf3 Be7 6.d4 O-O 7.Bd3 f5 8.exf6 Bxf6 {Bắt tốt qua đường rồi ăn lại: thế cờ mở, cân bằng.}`,
      },
      {
        name: 'Nếu Đen đi 2...Nc6',
        pgn: `1.e4 e5 2.Nc3 Nc6 3.Bc4 Nf6 4.d3 {Giữ e4 chắc, chuẩn bị f4.} Bb4 5.Nf3 d6 6.O-O {Thế cờ yên tĩnh, giống khai cuộc Ý.}`,
      },
    ],
  },
  {
    id: 'petrov-defense',
    category: 'openings',
    title: 'Phòng thủ Petrov (Nga)',
    tag: 'C42 · 1.e4 e5 2.Nf3 Nf6',
    level: 2,
    side: 'b',
    intro:
      'Đen phản công e4 thay vì bảo vệ e5. Rất vững chắc, được các kỳ thủ hàng đầu dùng để cầm hòa. Quy tắc vàng: sau 3.Nxe5 **đừng** ăn lại ngay 3...Nxe4? mà đuổi Mã trước bằng 3...d6.',
    ideas: ['3...d6! trước rồi mới ...Nxe4.', 'Cấu trúc đối xứng, Đen ít khi thua.', 'Mã e4 mạnh nhưng cần được bảo vệ bằng ...d5.'],
    lines: [
      {
        name: 'Biến chính 3.Nxe5 d6',
        pgn: `1.e4 e5 2.Nf3 Nf6 {Phản công đối xứng.} 3.Nxe5 d6 {Quan trọng: đuổi Mã trước! (3...Nxe4? 4.Qe2 — xem mục Bẫy.)}
4.Nf3 Nxe4 5.d4 d5 {Bảo vệ Mã e4 vững chắc.} 6.Bd3 Nc6 7.O-O Be7 8.c4 Nb4 9.Be2 O-O 10.Nc3 Bf5 {Thế cờ vững chắc, cân bằng.}`,
      },
    ],
  },
  // ───────────── Phòng thủ với 1.e4 ─────────────
  {
    id: 'sicilian-najdorf',
    category: 'openings',
    title: 'Phòng thủ Sicilian — Najdorf',
    tag: 'B90–B99 · 1.e4 c5',
    level: 3,
    side: 'b',
    intro:
      'Phòng thủ phổ biến nhất chống 1.e4. Đen kiểm soát d4 **từ cánh** bằng tốt c, tạo thế mất cân bằng: sau ...cxd4, Đen có đa số tốt trung tâm và cột c nửa mở.\n\nNajdorf (5...a6) là biến được Fischer và Kasparov ưa chuộng: linh hoạt, kiểm soát b5 và chuẩn bị ...e5 hoặc ...b5.',
    ideas: [
      'Đổi tốt c lấy tốt d: Đen có trung tâm chắc về lâu dài.',
      'Cột c nửa mở cho Xe Đen; phản công cánh Hậu bằng ...b5-b4.',
      'Ô d5 là điểm yếu tiềm tàng sau ...e5 — Trắng nhắm vào nó.',
      'Nhập thành khác cánh = cuộc đua tấn công.',
    ],
    lines: [
      {
        name: 'Najdorf — Tấn công Anh (6.Be3)',
        pgn: `1.e4 c5 {Kiểm soát d4 từ cánh, tạo thế mất cân bằng.} 2.Nf3 d6 3.d4 {Trắng mở trung tâm.} cxd4 {Đổi tốt cánh lấy tốt trung tâm.}
4.Nxd4 Nf6 {Tấn công e4, buộc Trắng ra Nc3.} 5.Nc3 a6 {Najdorf: kiểm soát b5, chuẩn bị ...e5 hoặc ...b5.}
6.Be3 {Tấn công Anh: Be3, f3, Qd2, O-O-O rồi g4-g5.} e5 {Đuổi Mã, giành không gian trung tâm.} 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7
11.g4 b5 {Nhập thành khác cánh: cuộc đua tấn công — ai nhanh hơn người đó thắng.}`,
      },
      {
        name: 'Nếu Trắng đi 2.c3 (Biến Alapin)',
        pgn: `1.e4 c5 2.c3 {Chuẩn bị d4 để lấy trung tâm tốt.} Nf6 {Tấn công e4 ngay.} 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6 {Đen phá trung tâm tốt của Trắng.}`,
      },
      {
        name: 'Nếu Trắng đi 2.d4 (Gambit Smith-Morra)',
        pgn: `1.e4 c5 2.d4 cxd4 3.c3 {Hy sinh tốt để phát triển nhanh.} dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 e6 {Chặn đường chéo nhắm f7.} 7.O-O Nf6 8.Qe2 Be7 9.Rd1 e5 {Đen đóng cột d, giữ tốt thừa.}`,
      },
      {
        name: 'Nếu Trắng đi 2.Nc3 (Sicilian đóng)',
        pgn: `1.e4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6 6.f4 e6 7.Nf3 Nge7 8.O-O O-O {Trắng tấn công cánh Vua chậm (f5), Đen phản công cánh Hậu (...Rb8, ...b5).}`,
      },
    ],
  },
  {
    id: 'sicilian-dragon',
    category: 'openings',
    title: 'Phòng thủ Sicilian — Rồng',
    tag: 'B70–B79 · 5...g6',
    level: 3,
    side: 'b',
    intro:
      'Tượng g7 như con rồng "phun lửa" trên đường chéo dài a1-h8. Biến sắc bén nhất là **Tấn công Nam Tư** — Trắng nhập thành dài và đẩy h4-h5 mở cột h.',
    ideas: ['Tượng g7 là linh hồn — đừng dễ dàng đổi nó.', 'Đen hy sinh đổi chất ...Rxc3 là motif kinh điển.', 'Trắng: Be3, Qd2, Bh6 đổi Tượng g7 rồi h4-h5.'],
    lines: [
      {
        name: 'Tấn công Nam Tư',
        pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 {Biến Rồng: Tượng sẽ ra g7.} 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6
9.Bc4 {Nhắm g8 và ngăn ...d5.} Bd7 10.O-O-O Rc8 {Xe vào cột c nửa mở.} 11.Bb3 Ne5 12.h4 h5 {Đen chặn tốt h (phòng thủ Soltis).}`,
      },
      {
        name: 'Biến cổ điển 6.Be2',
        pgn: `1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be2 {Yên tĩnh hơn: nhập thành ngắn.} Bg7 7.O-O O-O 8.Be3 Nc6 9.Nb3 Be6 10.f4 Na5 {Đen chơi ở cánh Hậu, nhắm ô c4.}`,
      },
    ],
  },
  {
    id: 'french-defense',
    category: 'openings',
    title: 'Phòng thủ Pháp',
    tag: 'C00–C19 · 1.e4 e6',
    level: 2,
    side: 'b',
    intro:
      'Đen chuẩn bị ...d5 với tốt e6 hỗ trợ. Rất vững chắc, nhưng có nhược điểm nổi tiếng: **Tượng c8 bị nhốt** sau chuỗi tốt e6-d5.\n\nĐòn phá đặc trưng của Đen: **...c5** (đánh đáy chuỗi tốt d4) và **...f6** (đánh đầu chuỗi e5).',
    ideas: ['Tấn công đáy chuỗi tốt: ...c5 vào d4.', 'Qb6 tăng áp lực lên d4 và b2.', 'Tìm cách đổi hoặc giải phóng Tượng c8 (...b6-Ba6, ...Bd7-e8-h5).', 'Trắng thường tấn công cánh Vua nhờ không gian.'],
    lines: [
      {
        name: 'Biến cổ điển 3.Nc3 Nf6',
        pgn: `1.e4 e6 {Chuẩn bị ...d5 với tốt e6 hỗ trợ.} 2.d4 d5 3.Nc3 {Bảo vệ e4.} Nf6 {Biến cổ điển: tấn công e4 lần nữa.}
4.Bg5 Be7 5.e5 Nfd7 6.Bxe7 Qxe7 7.f4 O-O 8.Nf3 c5 {Đòn phá điển hình: tấn công đáy chuỗi tốt d4.}`,
      },
      {
        name: 'Nếu Trắng đi 3.e5 (Biến Tiến)',
        pgn: `1.e4 e6 2.d4 d5 3.e5 {Biến Tiến: chiếm không gian, khóa trung tâm.} c5 {Đánh vào đáy chuỗi tốt.} 4.c3 Nc6 5.Nf3 Qb6 {Tăng áp lực lên d4 và b2.}
6.a3 c4 {Khóa cánh Hậu, ngăn b4.} 7.Nbd2 Na5 8.Be2 Bd7 9.O-O Ne7 {Mã đi f5 tiếp tục ép d4.}`,
      },
      {
        name: 'Nếu Trắng đi 3.exd5 (Biến đổi)',
        pgn: `1.e4 e6 2.d4 d5 3.exd5 exd5 {Tượng c8 được giải phóng — Đen dễ cân bằng.} 4.Bd3 Nc6 5.c3 Bd6 6.Nf3 Nge7 7.O-O Bg4 {Cấu trúc đối xứng, Đen chơi thoải mái.}`,
      },
      {
        name: 'Nếu Đen chọn 3...Bb4 (Biến Winawer)',
        pgn: `1.e4 e6 2.d4 d5 3.Nc3 Bb4 {Biến Winawer: ghim Mã c3.} 4.e5 c5 5.a3 Bxc3+ 6.bxc3 Ne7 7.Qg4 {Trắng tấn công g7 — bù lại tốt chồng cột c.}
Qc7 8.Qxg7 Rg8 9.Qxh7 cxd4 {Cực kỳ sắc bén: Đen mất tốt cánh Vua nhưng phá trung tâm Trắng.}`,
      },
      {
        name: 'Nếu Trắng đi 3.Nd2 (Biến Tarrasch)',
        pgn: `1.e4 e6 2.d4 d5 3.Nd2 c5 4.exd5 exd5 5.Ngf3 Nc6 6.Bb5 Bd6 7.dxc5 Bxc5 8.O-O Ne7 {Đen chơi với tốt d5 cô lập nhưng quân hoạt động.}`,
      },
    ],
  },
  {
    id: 'caro-kann',
    category: 'openings',
    title: 'Phòng thủ Caro-Kann',
    tag: 'B10–B19 · 1.e4 c6',
    level: 2,
    side: 'b',
    intro:
      'Giống Phòng thủ Pháp (chuẩn bị ...d5) nhưng Tượng c8 **không bị nhốt**: Đen ra Tượng trước rồi mới đẩy ...e6. Cấu trúc tốt rất vững, hợp với người thích thế cờ chắc chắn.',
    ideas: ['Ra Tượng c8 ra ngoài chuỗi tốt trước khi ...e6.', 'Đòn phá ...c5 giống Pháp.', 'Trong tàn cuộc, cấu trúc tốt lành mạnh của Đen thường tốt hơn.'],
    lines: [
      {
        name: 'Biến cổ điển 4...Bf5',
        pgn: `1.e4 c6 {Chuẩn bị ...d5 mà không chặn Tượng c8.} 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 {Tượng ra ngoài trước rồi mới ...e6.}
5.Ng3 Bg6 6.h4 h6 {Tạo chỗ lui cho Tượng, không để tốt h đuổi.} 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6
11.Bd2 Ngf6 12.O-O-O Be7 {Cấu trúc vững chắc, Đen có thể nhập thành cả hai cánh.}`,
      },
      {
        name: 'Nếu Trắng đi 3.e5 (Biến Tiến)',
        pgn: `1.e4 c6 2.d4 d5 3.e5 {Biến Tiến.} Bf5 {Tượng ra trước khi khóa bằng ...e6.} 4.Nf3 e6 5.Be2 Nd7 6.O-O Ne7 7.Nbd2 c5 {...c5 phá chuỗi tốt Trắng.}`,
      },
      {
        name: 'Nếu Trắng đi 3.exd5 (Biến đổi)',
        pgn: `1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 {Tượng c8 ra ngoài — lợi thế so với Pháp.} 7.Qb3 Qd7 8.Nd2 e6 {Cân bằng.}`,
      },
    ],
  },
  {
    id: 'scandinavian',
    category: 'openings',
    title: 'Phòng thủ Scandinavia',
    tag: 'B01 · 1.e4 d5',
    level: 1,
    side: 'b',
    intro: 'Đen tấn công e4 ngay nước đầu. Hậu ra sớm nhưng sau ...Qa5 rất khó bị khai thác. Dễ học, ít lý thuyết — lựa chọn tốt cho người mới.',
    ideas: ['Hậu a5 ghim Mã c3 và an toàn.', '...c6 tạo đường lui cho Hậu.', 'Ra Tượng f5/g4 trước ...e6.'],
    lines: [
      {
        name: 'Biến chính 3...Qa5',
        pgn: `1.e4 d5 {Tấn công e4 ngay lập tức.} 2.exd5 Qxd5 {Hậu ra sớm, nhưng Trắng khó khai thác.} 3.Nc3 {Đuổi Hậu, được một nhịp.} Qa5 {Ô an toàn, ghim Mã c3 theo đường chéo a5-e1.}
4.d4 Nf6 5.Nf3 c6 {Tạo đường lui cho Hậu.} 6.Bc4 Bf5 7.Bd2 e6 8.Qe2 Bb4 9.O-O-O Nbd7 {Đen phát triển xong, thế cờ vững.}`,
      },
      {
        name: 'Nếu Đen chọn 2...Nf6',
        pgn: `1.e4 d5 2.exd5 Nf6 {Ăn lại tốt bằng Mã thay vì Hậu.} 3.d4 Nxd5 4.Nf3 g6 5.c4 Nb6 6.Nc3 Bg7 {Đen tấn công trung tâm Trắng từ xa, giống Grünfeld.}`,
      },
    ],
  },
  {
    id: 'pirc-defense',
    category: 'openings',
    title: 'Phòng thủ Pirc',
    tag: 'B07–B09 · 1.e4 d6 2.d4 Nf6 3.Nc3 g6',
    level: 2,
    side: 'b',
    intro: 'Phòng thủ "siêu hiện đại": Đen để Trắng lập trung tâm rồi tấn công nó từ xa bằng Tượng g7 và các đòn ...c5, ...e5.',
    ideas: ['Tượng g7 nhắm trung tâm.', 'Phá trung tâm bằng ...c5 hoặc ...e5.', 'Cẩn thận Tấn công Áo (f4) — rất nguy hiểm.'],
    lines: [
      {
        name: 'Tấn công Áo 4.f4',
        pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 {Tấn công Áo: trung tâm tốt khổng lồ.} Bg7 5.Nf3 O-O 6.Bd3 Na6 7.O-O c5 {Đánh vào trung tâm từ cánh.}`,
      },
      {
        name: 'Nếu Trắng đi 4.Be3',
        pgn: `1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 {Đen phản công cánh Hậu trước khi Trắng kịp tấn công.}`,
      },
    ],
  },
  // ───────────── 1.d4 ─────────────
  {
    id: 'queens-gambit',
    category: 'openings',
    title: 'Gambit Hậu (QGD & QGA)',
    tag: 'D06–D69 · 1.d4 d5 2.c4',
    level: 1,
    side: 'w',
    intro:
      'Khai cuộc cổ điển nhất với 1.d4. Gọi là "gambit" nhưng thực ra Trắng hầu như luôn lấy lại tốt. Mục tiêu: dụ tốt d5 rời trung tâm.\n\nĐen có hai cách chính: **từ chối** (2...e6 — QGD) giữ trung tâm, hoặc **chấp nhận** (2...dxc4 — QGA) rồi trả tốt để phát triển tự do.',
    ideas: ['Bg5 ghim Mã f6 để tăng áp lực lên d5.', 'Cột c nửa mở cho Xe Trắng.', 'Đen giải phóng thế cờ bằng ...dxc4 + ...Nd5 hoặc ...e5/...c5.', 'Cấu trúc Carlsbad → tấn công thiểu số b4-b5.'],
    lines: [
      {
        name: 'Gambit Hậu từ chối — biến chính',
        pgn: `1.d4 d5 2.c4 {Gambit Hậu: dụ tốt d5 rời trung tâm.} e6 {Từ chối: giữ d5 vững.} 3.Nc3 Nf6 4.Bg5 {Ghim Mã f6, tăng áp lực lên d5.} Be7
5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5 {Cơ động giải phóng của Capablanca: đổi quân để giảm áp lực.}
10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 e5 {Đen giải phóng thế cờ bằng ...e5.}`,
      },
      {
        name: 'Nếu Đen chấp nhận 2...dxc4 (QGA)',
        pgn: `1.d4 d5 2.c4 dxc4 {Chấp nhận gambit — nhưng không cố giữ tốt.} 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5 {Đánh vào trung tâm.} 6.O-O a6 {Đen phát triển tự do; Trắng thường có tốt d4 cô lập.}`,
      },
      {
        name: 'Biến đổi — cấu trúc Carlsbad',
        pgn: `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 {Cấu trúc Carlsbad.} 5.Bg5 c6 6.e3 Be7 7.Bd3 Nbd7 8.Qc2 O-O 9.Nf3 Re8 10.O-O Nf8 {Trắng thường chơi tấn công thiểu số b4-b5 (xem mục Trung cuộc).}`,
      },
    ],
  },
  {
    id: 'slav-defense',
    category: 'openings',
    title: 'Phòng thủ Slav',
    tag: 'D10–D19 · 1.d4 d5 2.c4 c6',
    level: 2,
    side: 'b',
    intro: 'Đen giữ d5 bằng tốt c thay vì e6, nên Tượng c8 vẫn tự do ra f5/g4. Vững chắc như QGD nhưng hoạt động hơn.',
    ideas: ['Ra Tượng c8 trước ...e6.', 'Khi Trắng chưa ngăn được ...b5, ...dxc4 có thể giữ tốt.', 'a4 của Trắng ngăn ...b5.'],
    lines: [
      {
        name: 'Biến chính 4...dxc4',
        pgn: `1.d4 d5 2.c4 c6 {Giữ d5 bằng tốt c, Tượng c8 vẫn tự do.} 3.Nf3 Nf6 4.Nc3 dxc4 {Ăn tốt khi đe dọa giữ bằng ...b5.} 5.a4 {Ngăn ...b5.} Bf5 {Tượng ra ngoài trước ...e6.}
6.e3 e6 7.Bxc4 Bb4 8.O-O O-O 9.Qe2 Nbd7 {Đen phát triển xong, thế cờ vững.}`,
      },
      {
        name: 'Nếu Trắng đi 3.cxd5 (Biến đổi)',
        pgn: `1.d4 d5 2.c4 c6 3.cxd5 cxd5 4.Nc3 Nf6 5.Bf4 Nc6 6.e3 Bf5 {Đối xứng, cân bằng — Đen chỉ cần cẩn thận cột c.}`,
      },
    ],
  },
  {
    id: 'london-system',
    category: 'openings',
    title: 'Hệ thống London',
    tag: 'D02 / A46 · 1.d4 + 2.Bf4',
    level: 1,
    side: 'w',
    intro: 'Một **hệ thống** hơn là khai cuộc: Trắng dựng cùng một thế cờ (d4, Bf4, e3, Nf3, c3, Bd3, Nbd2) gần như bất kể Đen đi gì. Ít lý thuyết, rất phổ biến ở mọi trình độ.',
    ideas: ['Bf4 ra trước e3 để không bị nhốt.', 'Tam giác tốt c3-d4-e3 vững chắc.', 'Ne5 + f4 + Qf3 để tấn công cánh Vua.', 'h3 tạo chỗ lui cho Tượng trước ...Nh5.'],
    lines: [
      {
        name: 'Thế dựng chuẩn',
        pgn: `1.d4 d5 2.Bf4 {Tượng ra trước e3 để không bị nhốt.} Nf6 3.e3 e6 4.Nf3 c5 5.c3 {Tam giác tốt c3-d4-e3: nền tảng vững chắc.} Nc6
6.Nbd2 Bd6 7.Bg3 {Giữ Tượng, không đổi.} O-O 8.Bd3 b6 9.Ne5 {Mã tiền đồn e5 — chuẩn bị f4, Qf3 tấn công cánh Vua.} Bb7 10.f4`,
      },
      {
        name: 'Nếu Đen chơi kiểu Ấn Độ (...g6)',
        pgn: `1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 {Tạo chỗ lui cho Tượng f4 trước ...Nh5.} c5 7.c3 Nc6 8.O-O {Thế dựng vẫn y nguyên.}`,
      },
      {
        name: 'Nếu Đen đánh b2 sớm: 2...c5 + ...Qb6',
        pgn: `1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 {Nhắm b2 — điểm yếu khi Tượng c1 đã ra.} 5.Qb3 {Đề nghị đổi Hậu, bảo vệ b2.} c4 6.Qc2 {Trắng vẫn chắc chắn; e4 sẽ là đòn phá sau.}`,
      },
    ],
  },
  {
    id: 'kings-indian',
    category: 'openings',
    title: 'Phòng thủ Ấn Độ cổ (King\'s Indian)',
    tag: 'E60–E99 · 1.d4 Nf6 2.c4 g6',
    level: 3,
    side: 'b',
    intro:
      'Đen nhường trung tâm cho Trắng rồi phản công bằng **...e5** và tấn công cánh Vua bằng ...f5-f4-g5-g4. Trắng thường tấn công cánh Hậu (c5, b4). Khai cuộc yêu thích của Fischer và Kasparov.',
    ideas: ['Khi Trắng đẩy d5, Đen chơi ...Ne8/...Nd7 rồi ...f5.', 'Cuộc đua hai cánh: Đen cánh Vua, Trắng cánh Hậu.', 'Tượng g7 "xấu" sau ...e5 nhưng phòng thủ rất tốt.'],
    lines: [
      {
        name: 'Biến cổ điển',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 {Phá trung tâm từ cánh.} 7.O-O Nc6 8.d5 Ne7 {Trung tâm khóa: Đen tấn công cánh Vua, Trắng cánh Hậu.}
9.Ne1 Nd7 10.Nd3 f5 {Đòn phá đặc trưng.} 11.Bd2 Nf6 12.f3 f4 {Đen chuẩn bị ...g5-g4 tấn công Vua.}`,
      },
      {
        name: 'Nếu Trắng đi 5.f3 (Sämisch)',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 {Sämisch: chắc chắn e4, chuẩn bị Be3-Qd2.} O-O 6.Be3 e5 7.d5 Nh5 8.Qd2 f5 {Đen phản công ngay ở cánh Vua.}`,
      },
      {
        name: 'Nếu Trắng đi 5.f4 (Bốn tốt)',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 {Bốn tốt: trung tâm khổng lồ nhưng dễ bị tấn công.} O-O 6.Nf3 c5 7.d5 e6 8.Be2 exd5 9.exd5 {Đen có cấu trúc Benoni, phản công bằng ...Re8, ...b5.}`,
      },
    ],
  },
  {
    id: 'nimzo-indian',
    category: 'openings',
    title: 'Phòng thủ Nimzo-Ấn',
    tag: 'E20–E59 · 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4',
    level: 3,
    side: 'b',
    intro: 'Đen ghim Mã c3 để kiểm soát ô e4, sẵn sàng đổi Tượng lấy Mã để làm hỏng cấu trúc tốt Trắng. Một trong những phòng thủ tốt nhất chống 1.d4.',
    ideas: ['Kiểm soát e4 là chủ đề chính.', 'Đổi ...Bxc3 tạo tốt chồng c — nhắm tốt c4.', 'Trắng có cặp Tượng, cần mở thế cờ.'],
    lines: [
      {
        name: 'Biến Rubinstein 4.e3',
        pgn: `1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 {Ghim Mã c3, kiểm soát e4.} 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O Nc6 8.a3 Bxc3 9.bxc3 dxc4 10.Bxc4 Qc7 {Đen nhắm ...e5; Trắng có cặp Tượng nhưng tốt c chồng.}`,
      },
      {
        name: 'Nếu Trắng đi 4.Qc2 (Biến cổ điển)',
        pgn: `1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Qc2 {Tránh tốt chồng: ăn lại bằng Hậu.} O-O 5.a3 Bxc3+ 6.Qxc3 b6 7.Bg5 Bb7 {Đen kiểm soát e4, Trắng có cặp Tượng.}`,
      },
    ],
  },
  {
    id: 'grunfeld',
    category: 'openings',
    title: 'Phòng thủ Grünfeld',
    tag: 'D70–D99 · 1.d4 Nf6 2.c4 g6 3.Nc3 d5',
    level: 3,
    side: 'b',
    intro: 'Đen cho Trắng dựng trung tâm tốt lớn rồi tấn công nó bằng Tượng g7, ...c5 và ...Nc6. Rất năng động, nhiều lý thuyết.',
    ideas: ['Áp lực lên d4 từ g7, c5, c6.', 'Trắng phải giữ trung tâm hoặc tấn công trước khi nó sụp.', 'Biến Đổi: Trắng thường hy sinh tốt a2 để phát triển.'],
    lines: [
      {
        name: 'Biến Đổi',
        pgn: `1.d4 Nf6 2.c4 g6 3.Nc3 d5 {Thách thức trung tâm ngay.} 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 {Tượng g7 nhắm d4 và c3.}
7.Nf3 c5 8.Rb1 O-O 9.Be2 cxd4 10.cxd4 Qa5+ 11.Bd2 Qxa2 12.O-O {Trắng hy sinh tốt a để phát triển nhanh và có trung tâm.}`,
      },
    ],
  },
  {
    id: 'dutch-defense',
    category: 'openings',
    title: 'Phòng thủ Hà Lan',
    tag: 'A80–A99 · 1.d4 f5',
    level: 2,
    side: 'b',
    intro: 'Đen kiểm soát e4 bằng tốt f, chuẩn bị tấn công cánh Vua. Cấu trúc Stonewall (tốt c6-d5-e6-f5) tạo ô e4 cực mạnh cho Mã, đổi lại ô e5 yếu.',
    ideas: ['Mã e4 trong Stonewall.', 'Tấn công cánh Vua bằng ...Qe8-h5.', 'Đường chéo e8-h5 yếu sớm — cẩn thận Qh5+.'],
    lines: [
      {
        name: 'Stonewall',
        pgn: `1.d4 f5 {Kiểm soát e4 bằng tốt f.} 2.g3 Nf6 3.Bg2 e6 4.Nf3 d5 5.O-O Bd6 6.c4 c6 {Bức tường đá: ô e4 mạnh cho Mã Đen, đổi lại ô e5 yếu.}
7.b3 Qe7 8.Ne5 O-O 9.Bb2 b6 {Đen giải quyết Tượng c8 bằng ...Bb7 hoặc ...Ba6.}`,
      },
      {
        name: 'Nếu Trắng đi 2.e4 (Gambit Staunton)',
        pgn: `1.d4 f5 2.e4 {Gambit Staunton: mở thế ngay.} fxe4 3.Nc3 Nf6 4.Bg5 e6 5.Nxe4 Be7 {Đen giữ được thế vững, Trắng có phát triển tốt hơn.}`,
      },
    ],
  },
  {
    id: 'catalan',
    category: 'openings',
    title: 'Khai cuộc Catalan',
    tag: 'E00–E09 · 1.d4 Nf6 2.c4 e6 3.g3',
    level: 3,
    side: 'w',
    intro: 'Kết hợp Gambit Hậu với Tượng g2 trên đường chéo dài nhắm b7 và d5. Áp lực tĩnh, lâu dài — phong cách của Kramnik và Carlsen.',
    ideas: ['Tượng g2 là quân quan trọng nhất.', 'Nếu Đen ăn tốt c4, Trắng lấy lại bằng Qa4/Qc2.', 'Áp lực cột c và đường chéo dài.'],
    lines: [
      {
        name: 'Catalan mở',
        pgn: `1.d4 Nf6 2.c4 e6 3.g3 {Tượng sẽ ra g2 nhắm đường chéo dài.} d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O dxc4 {Catalan mở: Đen ăn tốt.}
7.Qc2 a6 8.Qxc4 b5 9.Qc2 Bb7 10.Bd2 {Trắng lấy lại tốt; áp lực đường chéo dài kéo dài.}`,
      },
    ],
  },
  // ───────────── Khai cuộc cánh ─────────────
  {
    id: 'english-opening',
    category: 'openings',
    title: 'Khai cuộc Anh',
    tag: 'A10–A39 · 1.c4',
    level: 2,
    side: 'w',
    intro: 'Kiểm soát d5 từ cánh. Với 1...e5, thế cờ giống **Sicilian đảo ngược** mà Trắng có thêm một nước. Linh hoạt, dễ chuyển sang các khai cuộc d4.',
    ideas: ['Tượng g2 + Mã c3 kiểm soát d5.', 'Mở rộng cánh Hậu bằng a3-b4.', 'Thường không vội đẩy d4.'],
    lines: [
      {
        name: '1...e5 — Sicilian đảo ngược',
        pgn: `1.c4 {Kiểm soát d5 từ cánh.} e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.Nf3 Nc6 7.O-O Be7 8.d3 O-O
9.a3 {Chuẩn bị b4 lấn cánh Hậu — như Sicilian Rồng mà Trắng có thêm một nước.}`,
      },
      {
        name: 'Đối xứng 1...c5',
        pgn: `1.c4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.Nf3 e6 6.O-O Nge7 7.d3 O-O 8.Bd2 d5 {Thế cờ cơ động, hai bên tranh giành ô d5.}`,
      },
    ],
  },
];
