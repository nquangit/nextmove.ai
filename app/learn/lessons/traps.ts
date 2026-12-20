import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    id: 'fools-mate',
    category: 'traps',
    title: 'Chiếu bí kẻ ngốc (2 nước)',
    tag: '1.f3 e5 2.g4 Qh4#',
    level: 1,
    side: 'b',
    intro: 'Ván cờ ngắn nhất có thể: Trắng đẩy hai tốt f và g, mở toang đường chéo e1-h4.\n\n**Bài học:** đừng làm yếu các tốt trước Vua ở đầu ván, đặc biệt tốt f.',
    ideas: ['Tốt f2/f7 là "lá chắn" của Vua — đừng đẩy sớm vô cớ.', 'Đường chéo e1-h4 (e8-h5 cho Đen) rất nguy hiểm.'],
    lines: [
      {
        name: 'Chiếu bí 2 nước',
        pgn: `1.f3? {Làm yếu đường chéo e1-h4.} e5 2.g4?? {Mở hoàn toàn đường chéo.} Qh4# {Không thể chặn, không thể chạy — chiếu bí.}`,
      },
    ],
  },
  {
    id: 'scholars-mate',
    category: 'traps',
    title: 'Chiếu bí học trò (4 nước) & cách phòng thủ',
    tag: 'Hậu + Tượng nhắm f7',
    level: 1,
    side: 'w',
    intro:
      'Hậu và Tượng cùng tấn công **f7** — ô chỉ có Vua bảo vệ. Rất phổ biến ở người mới chơi.\n\n**Cách phòng thủ:** chặn đường Hậu bằng ...g6, ...Qe7 hoặc ...Qf6, rồi đuổi Hậu bằng ...Nf6 để được tempo. Hậu ra sớm thực ra là **lỗi** nếu Đen phòng thủ đúng.',
    ideas: ['Luôn kiểm tra: đối phương đang đe dọa gì?', 'f7/f2 là ô yếu nhất đầu ván.', 'Hậu ra sớm dễ bị đuổi mất thời gian.'],
    lines: [
      {
        name: 'Chiếu bí học trò',
        pgn: `1.e4 e5 2.Bc4 {Tượng nhắm f7.} Nc6 3.Qh5 {Hậu cũng nhắm f7 (và tấn công e5).} Nf6?? {Đuổi Hậu nhưng quên mối đe dọa chính!} 4.Qxf7# {Hậu được Tượng bảo vệ — chiếu bí.}`,
      },
      {
        name: 'Phòng thủ đúng: 3...g6!',
        pgn: `1.e4 e5 2.Bc4 Nc6 3.Qh5 g6! {Chặn đường Hậu tới f7.} 4.Qf3 {Lại đe dọa f7.} Nf6 {Chặn đường f3-f7 và phát triển.}
5.Ne2 Bg7 6.Nbc3 d6 {Đen phát triển tốt hơn; Hậu Trắng ra sớm sẽ trở thành mục tiêu.}`,
      },
      {
        name: 'Phòng thủ khác: 3...Qe7',
        pgn: `1.e4 e5 2.Bc4 Nc6 3.Qh5 Qe7 {Bảo vệ cả f7 và e5.} 4.Nf3 Nf6 5.Qh4 d6 {Đen sẽ ...Bg4/...Be6 đuổi tiếp và đuổi kịp phát triển.}`,
      },
    ],
  },
  {
    id: 'legal-mate',
    category: 'traps',
    title: 'Bẫy Légal (hy sinh Hậu)',
    tag: 'Philidor · 1.e4 e5 2.Nf3 d6 3.Bc4 Bg4',
    level: 1,
    side: 'w',
    intro: 'Đen ghim Mã f3 vào Hậu và nghĩ Mã không thể đi. Nhưng **ghim tương đối** (vào Hậu) không phải ghim tuyệt đối — Trắng thí Hậu để chiếu bí bằng ba quân nhẹ.',
    ideas: ['Ghim vào Hậu ≠ ghim vào Vua: quân bị ghim vẫn được đi.', 'Đừng tham ăn Hậu khi Vua chưa an toàn.'],
    lines: [
      {
        name: 'Chiếu bí Légal',
        pgn: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 {Ghim Mã f3 vào Hậu d1.} 4.Nc3 g6? {Chậm chạp, bỏ ngỏ f7.} 5.Nxe5! {Mã "bị ghim" vẫn đi!} Bxd1?? {Tham ăn Hậu.}
6.Bxf7+ Ke7 7.Nd5# {Ba quân nhẹ chiếu bí.}`,
      },
      {
        name: 'Nếu Đen không ăn Hậu: 5...dxe5',
        pgn: `1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 dxe5 6.Qxg4 {Trắng vẫn hơn một tốt và thế tốt hơn.}`,
      },
    ],
  },
  {
    id: 'fried-liver',
    category: 'traps',
    title: 'Tấn công "Gan rán" (Fried Liver)',
    tag: 'Hai Mã · 4.Ng5 d5 5.exd5 Nxd5?',
    level: 2,
    side: 'w',
    intro: 'Trong Phòng thủ Hai Mã, nếu Đen ăn lại 5...Nxd5? một cách "tự nhiên", Trắng thí Mã ở f7 kéo Vua Đen ra giữa bàn và tấn công dữ dội.\n\nNước đúng của Đen là **5...Na5!** (xem Khai cuộc Ý).',
    ideas: ['Thí quân để kéo Vua ra giữa bàn.', 'Ghim Mã d5 vào Vua là chìa khóa.', 'Phòng thủ: 5...Na5! hoặc tránh 4.Ng5 bằng 3...Bc5.'],
    lines: [
      {
        name: 'Thí Mã f7',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5? {Tự nhiên nhưng sai.} 6.Nxf7! {Thí Mã!} Kxf7
7.Qf3+ {Chiếu và tấn công Mã d5 bị ghim.} Ke6 {Vua phải ra giữa để giữ Mã.} 8.Nc3 {Thêm quân tấn công Mã d5 bị ghim; Vua Đen gặp nguy hiểm lớn.}`,
      },
      {
        name: 'Phòng thủ đúng: 5...Na5!',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5! {Đuổi Tượng thay vì ăn lại.} 6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6 {Đen kém tốt nhưng phát triển nhanh và chủ động.}`,
      },
    ],
  },
  {
    id: 'blackburne-shilling',
    category: 'traps',
    title: 'Bẫy Blackburne Shilling',
    tag: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4?!',
    level: 1,
    side: 'b',
    intro: 'Đen bỏ ngỏ tốt e5 làm mồi. Nếu Trắng tham ăn bằng Mã, Hậu Đen lao ra g5 và chiếu bí rất nhanh.\n\n**Lưu ý:** đây là nước đi kém nếu Trắng đáp đúng (4.Nxd4! hoặc 4.c3) — chỉ nên biết để không bị lừa.',
    ideas: ['Khi đối phương "cho không" quân, hãy hỏi: tại sao?', 'Hậu g5 tấn công cùng lúc Mã e5 và tốt g2.'],
    lines: [
      {
        name: 'Bẫy hoạt động',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4?! {Bỏ ngỏ e5 làm mồi.} 4.Nxe5? Qg5! {Tấn công Mã e5 và g2.} 5.Nxf7? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3# {Chiếu bí ngạt kiểu "Mã + Hậu".}`,
      },
      {
        name: 'Cách đáp đúng: 4.Nxd4!',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxd4! exd4 5.c3 {Trắng phá tốt d4, phát triển tốt — Đen đã mất thời gian.}`,
      },
    ],
  },
  {
    id: 'stafford-gambit',
    category: 'traps',
    title: 'Gambit Stafford — bẫy 6.Bg5??',
    tag: 'Petrov · 3.Nxe5 Nc6',
    level: 2,
    side: 'b',
    intro: 'Gambit kém nhưng chứa rất nhiều bẫy. Bẫy nổi tiếng nhất: Trắng ghim Mã f6 vào Hậu, Đen thí Hậu để chiếu bí bằng hai Tượng.',
    ideas: ['Ghim vào Hậu không giữ được quân.', 'Tượng c5 + Tượng g4 tạo lưới bí quanh Vua giữa bàn.', 'Cách chống: chơi đơn giản 5.d3 + 6.Be2 hoặc 5.Nc3.'],
    lines: [
      {
        name: 'Bẫy chiếu bí',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 {Gambit Stafford.} 4.Nxc6 dxc6 5.d3 Bc5 {Nhắm f2.} 6.Bg5?? {Ghim Mã f6 vào Hậu.} Nxe4! {Thí Hậu! (Nếu 7.dxe4 Bxf2+ 8.Ke2 Bg4+ ăn lại Hậu Trắng.)}
7.Bxd8 Bxf2+ 8.Ke2 Bg4# {Hai Tượng và Mã chiếu bí.}`,
      },
      {
        name: 'Cách chơi đúng: 6.Be2',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6 4.Nxc6 dxc6 5.d3 Bc5 6.Be2 {Chặn đường chéo e-file và chuẩn bị nhập thành.} h5 7.Nc3 {Bình tĩnh: Trắng hơn tốt, sẽ nhập thành và đẩy lùi đòn tấn công.}`,
      },
    ],
  },
  {
    id: 'caro-kann-smothered',
    category: 'traps',
    title: 'Chiếu bí ngạt trong Caro-Kann',
    tag: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2',
    level: 1,
    side: 'w',
    intro: 'Hậu Trắng lên e2 ghim tốt e7. Nếu Đen phát triển "tự nhiên" 5...Ngf6??, Mã nhảy d6 chiếu bí — tốt e7 bị ghim nên không ăn được.',
    ideas: ['Tốt bị ghim tuyệt đối không thể ăn quân.', 'Khi Vua bị các quân nhà vây kín, coi chừng chiếu bí ngạt bằng Mã.'],
    lines: [
      {
        name: 'Chiếu bí 6 nước',
        pgn: `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 {Một cái bẫy tinh tế.} Ngf6?? {Phát triển tự nhiên nhưng thua ngay.} 6.Nd6# {Tốt e7 bị Hậu ghim nên không ăn được Mã.}`,
      },
    ],
  },
  {
    id: 'petrov-trap',
    category: 'traps',
    title: 'Bẫy Petrov: 3...Nxe4? 4.Qe2',
    tag: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4?',
    level: 1,
    side: 'w',
    intro: 'Sao chép nước đi của đối phương không phải lúc nào cũng an toàn. Sau 4.Qe2, nếu Mã e4 lui 4...Nf6??, Mã Trắng chiếu mở và ăn Hậu.',
    ideas: ['Chiếu mở: quân di chuyển tấn công thứ khác trong khi quân phía sau chiếu.', 'Đáp đúng: 4...Qe7 5.Qxe4 d6 — Đen chỉ kém một tốt.'],
    lines: [
      {
        name: 'Chiếu mở ăn Hậu',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4? {Sao chép nước đi — sai.} 4.Qe2! {Ghim Mã e4 và đe dọa chiếu mở.} Nf6?? 5.Nc6+ {Chiếu mở bởi Hậu e2 — và Mã c6 tấn công Hậu d8.} Qe7 6.Nxe7 {Trắng ăn Hậu.}`,
      },
      {
        name: 'Hạn chế thiệt hại: 4...Qe7',
        pgn: `1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Qe7 5.Qxe4 d6 6.d4 dxe5 7.dxe5 {Trắng hơn một tốt.}`,
      },
    ],
  },
  {
    id: 'englund-trap',
    category: 'traps',
    title: 'Bẫy Englund',
    tag: '1.d4 e5?! 2.dxe5 Nc6 3.Nf3 Qe7',
    level: 2,
    side: 'b',
    intro: 'Gambit kém của Đen chống 1.d4 nhưng có một cái bẫy nổi tiếng: Hậu Đen ăn tốt b2 rồi chiếu bí ở c1.',
    ideas: ['Đếm kỹ trước khi đổi quân gần Vua.', 'Cách tránh: 4.Qd5! hoặc 4.Nc3.'],
    lines: [
      {
        name: 'Bẫy chiếu bí c1',
        pgn: `1.d4 e5?! 2.dxe5 Nc6 3.Nf3 Qe7 {Tấn công tốt e5.} 4.Bf4? Qb4+! {Chiếu đôi tấn công: Vua và tốt b2.} 5.Bd2 Qxb2 6.Bc3? Bb4! {Phản ghim!}
7.Qd2 Bxc3 8.Qxc3?? Qc1# {Hậu c1 chiếu bí — Vua không có ô thoát.}`,
      },
      {
        name: 'Cách đáp đúng: 4.Qd5!',
        pgn: `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Qd5! {Bảo vệ e5 bằng Hậu.} f6 5.exf6 Nxf6 6.Qb5 {Trắng hơn tốt và an toàn.}`,
      },
    ],
  },
  {
    id: 'lasker-trap',
    category: 'traps',
    title: 'Bẫy Lasker (phong cấp thành Mã!)',
    tag: 'Phản gambit Albin · 1.d4 d5 2.c4 e5',
    level: 2,
    side: 'b',
    intro: 'Một trong những bẫy đẹp nhất: tốt Đen tiến liên tục và **phong cấp thành Mã** kèm nước chiếu — phong Hậu thì không được.',
    ideas: ['Phong cấp dưới (thành Mã) đôi khi mạnh hơn phong Hậu.', 'Tốt tiến sâu luôn nguy hiểm.'],
    lines: [
      {
        name: 'Bẫy Lasker',
        pgn: `1.d4 d5 2.c4 e5 {Phản gambit Albin.} 3.dxe5 d4 {Tốt d4 cản trở Trắng phát triển.} 4.e3? Bb4+ 5.Bd2 dxe3! 6.Bxb4?? exf2+ 7.Ke2
fxg1=N+! {Phong Mã kèm chiếu! (Nếu 8.Rxg1 Bg4+ ăn Hậu.)} 8.Ke1 Qh4+ 9.Kd2 Nc6 10.Bc3 Bg4 {Đen thắng: thêm quân và đòn tấn công vào Vua.}`,
      },
    ],
  },
  {
    id: 'elephant-trap',
    category: 'traps',
    title: 'Bẫy Voi (Elephant Trap)',
    tag: 'QGD · 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5??',
    level: 1,
    side: 'b',
    intro: 'Mã f6 trông như bị ghim vào Hậu, nên Trắng tưởng ăn được tốt d5. Nhưng Đen thí Hậu rồi chiếu bằng Tượng để lấy lại nhiều hơn.',
    ideas: ['Ghim tương đối có thể bị phá bằng một nước chiếu.', 'Kiểm tra mọi nước chiếu của đối phương trước khi ăn quân.'],
    lines: [
      {
        name: 'Bẫy Voi',
        pgn: `1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 {Đặt bẫy.} 5.cxd5 exd5 6.Nxd5?? {Tưởng Mã f6 bị ghim.} Nxd5! 7.Bxd8 Bb4+ {Chiếu — Trắng phải trả Hậu.}
8.Qd2 Bxd2+ 9.Kxd2 Kxd8 {Đen hơn một Mã.}`,
      },
    ],
  },
  {
    id: 'noahs-ark-trap',
    category: 'traps',
    title: 'Bẫy Thuyền Noah',
    tag: 'Tây Ban Nha · ...b5 ...c5 ...c4',
    level: 2,
    side: 'b',
    intro: 'Tượng Trắng ở b3 bị các tốt a6-b5-c5-c4 vây kín và bị bắt sống — một cái bẫy rất cổ ("từ thời Noah").',
    ideas: ['Tượng lui vào góc có thể bị tốt nhốt.', 'Đừng ăn quân bằng Hậu khi Hậu có thể bị đuổi.'],
    lines: [
      {
        name: 'Nhốt Tượng b3',
        pgn: `1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4?? c5! {Đuổi Hậu.} 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4 {Tượng b3 bị nhốt và sẽ mất.}`,
      },
    ],
  },
  {
    id: 'budapest-trap',
    category: 'traps',
    title: 'Bẫy Budapest (chiếu bí ở d3)',
    tag: '1.d4 Nf6 2.c4 e5',
    level: 2,
    side: 'b',
    intro: 'Trong Gambit Budapest, nếu Trắng tham ăn Tượng b4, Mã Đen nhảy d3 chiếu bí — tốt e2 bị Hậu e7 ghim.',
    ideas: ['Ăn quân "miễn phí" có thể là thuốc độc.', 'Mã nhảy vào ô yếu cạnh Vua khi các quân nhà chặn lối thoát.'],
    lines: [
      {
        name: 'Chiếu bí d3',
        pgn: `1.d4 Nf6 2.c4 e5 {Gambit Budapest.} 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4?? Nd3# {Tốt e2 bị ghim, Vua bị vây kín.}`,
      },
    ],
  },
  {
    id: 'siberian-trap',
    category: 'traps',
    title: 'Bẫy Siberia',
    tag: 'Smith-Morra · ...Qc7 ...Ng4 ...Nd4',
    level: 2,
    side: 'b',
    intro: 'Trong Gambit Smith-Morra, Đen dùng Hậu c7 nhắm h2 và Mã g4. Đòn ...Nd4! đuổi Hậu Trắng; nếu Trắng ăn Mã, Hậu Đen chiếu bí ở h2.',
    ideas: ['Đường chéo b8-h2 cùng Mã g4 nhắm h2.', 'Một quân đánh lạc hướng (Nd4) mở đường cho đòn chiếu bí.'],
    lines: [
      {
        name: 'Bẫy Siberia',
        pgn: `1.e4 c5 2.d4 cxd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 e6 6.Bc4 Qc7 7.O-O Nf6 8.Qe2 Ng4 {Nhắm h2.} 9.h3?? Nd4! {Tấn công Hậu e2.} 10.Nxd4 Qh2# {Mã g4 bảo vệ Hậu.}`,
      },
    ],
  },
  {
    id: 'qga-trap',
    category: 'traps',
    title: 'Bẫy Gambit Hậu chấp nhận',
    tag: '1.d4 d5 2.c4 dxc4 3.e3 b5?',
    level: 1,
    side: 'w',
    intro: 'Đen cố giữ tốt thừa bằng ...b5 — một lỗi phổ biến. Trắng phá chuỗi tốt rồi tấn công Xe a8 theo đường chéo dài.',
    ideas: ['Đừng cố giữ tốt gambit bằng mọi giá.', 'Xe ở góc dễ bị tấn công theo đường chéo dài.'],
    lines: [
      {
        name: 'Ăn Xe a8',
        pgn: `1.d4 d5 2.c4 dxc4 3.e3 b5? {Cố giữ tốt.} 4.a4 c6 5.axb5 cxb5 6.Qf3 {Đánh đôi Xe a8 (từ Hậu f3 và Xe a1) — Đen sẽ mất quân.}`,
      },
    ],
  },
  {
    id: 'damiano-defense',
    category: 'traps',
    title: 'Trừng phạt Phòng thủ Damiano (2...f6?)',
    tag: '1.e4 e5 2.Nf3 f6?',
    level: 1,
    side: 'w',
    intro: 'Bảo vệ e5 bằng tốt f6 là sai lầm: nó làm yếu đường chéo e8-h5 và lấy mất ô tốt nhất của Mã g8. Trắng thí Mã ngay.',
    ideas: ['Đừng bảo vệ tốt bằng ...f6/f3 ở đầu ván.', 'Thí quân để kéo Vua ra giữa bàn.'],
    lines: [
      {
        name: 'Thí Mã e5',
        pgn: `1.e4 e5 2.Nf3 f6? 3.Nxe5! fxe5? 4.Qh5+ Ke7 {(4...g6 5.Qxe5+ rồi ăn Xe h8.)} 5.Qxe5+ Kf7 6.Bc4+ d5 7.Bxd5+ Kg6 8.h4! {Vua Đen bị kéo ra ngoài, Trắng có đòn tấn công thắng.}`,
      },
      {
        name: 'Nếu 4...g6',
        pgn: `1.e4 e5 2.Nf3 f6 3.Nxe5 fxe5 4.Qh5+ g6 5.Qxe5+ Qe7 6.Qxh8 {Trắng ăn Xe.}`,
      },
      {
        name: 'Đen hạn chế thiệt hại: 3...Qe7',
        pgn: `1.e4 e5 2.Nf3 f6 3.Nxe5 Qe7! 4.Nf3 Qxe4+ 5.Be2 {Đen lấy lại tốt nhưng tụt phát triển, Hậu ra sớm.}`,
      },
    ],
  },
];
