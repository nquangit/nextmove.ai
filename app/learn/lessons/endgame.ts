import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    id: 'endgame-principles',
    category: 'endgame',
    title: 'Nguyên tắc tàn cuộc',
    level: 1,
    intro: `Tàn cuộc là khi phần lớn quân đã được đổi. Các nguyên tắc thay đổi so với trung cuộc:

- **Vua là quân tấn công:** đưa Vua vào trung tâm ngay — nó trị giá khoảng 4 tốt trong tàn cuộc.
- **Tốt thông phải được đẩy** ("tốt thông là tội phạm phải bị nhốt" — Nimzowitsch).
- **Xe đứng sau tốt thông** — của mình hay của đối phương (quy tắc Tarrasch).
- **Tốt thông xa** (outside passed pawn) kéo Vua đối phương ra xa.
- **Đổi quân khi hơn vật chất, đổi tốt khi kém vật chất.**
- **Đừng vội:** nếu đối phương không thể làm gì, hãy cải thiện từng quân trước khi hành động.
- Biết các thế lý thuyết: đối vương, hình vuông, Lucena, Philidor, Tượng sai màu.

**Hòa cơ bản cần nhớ:** Vua + Tượng hoặc Vua + Mã không thể chiếu bí; hai Mã không ép bí được; Tượng khác màu thường hòa.`,
    ideas: ['Vua chủ động = nửa chiến thắng.', 'Đếm nhịp trong cuộc đua tốt.', 'Hậu vs tốt hàng 7: tốt cột a/c thường là hòa, tốt trung tâm thua.'],
    lines: [],
  },
  {
    id: 'mate-kq-vs-k',
    category: 'endgame',
    title: 'Chiếu bí Vua + Hậu vs Vua',
    level: 1,
    fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1',
    intro: 'Kỹ thuật bắt buộc phải biết. Hậu thu hẹp "chiếc hộp" quanh Vua đối phương (thường đứng cách Vua một bước Mã), đẩy nó về mép bàn; sau đó Vua mình tiến lại để hỗ trợ chiếu bí.\n\n**Cẩn thận hòa pat:** luôn kiểm tra Vua đối phương còn nước đi.',
    ideas: ['Hậu cách Vua đối phương một bước Mã để thu hẹp hộp.', 'Khi Vua đối phương ở mép, đưa Vua mình lại gần.', 'Không bao giờ để Vua đối phương hết nước khi chưa chiếu (pat).'],
    lines: [
      {
        name: 'Kỹ thuật',
        pgn: `1.Qd3 {Hậu cắt hộp: Vua Đen bị giới hạn.} Ke6 2.Kf2 {Đưa Vua tham gia.} Kf6 3.Qd6+ {Đẩy Vua về phía mép.} Kf7 4.Kf3 Kg8 5.Qe7 {Khóa hàng 7: Vua Đen chỉ còn hàng 8.}
Kh8 6.Kf4 Kg8 7.Kf5 Kh8 8.Kf6 {Vua Trắng đến hỗ trợ — chú ý không để Đen hết nước.} Kg8 9.Qg7# {Hậu được Vua bảo vệ.}`,
      },
    ],
  },
  {
    id: 'mate-kr-vs-k',
    category: 'endgame',
    title: 'Chiếu bí Vua + Xe vs Vua',
    level: 1,
    fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
    intro: 'Xe cắt Vua đối phương theo hàng/cột, Vua mình tiến lên **đối diện** Vua đối phương (đối vương) rồi Xe chiếu để đẩy lùi từng hàng. Lặp lại cho đến mép bàn.',
    ideas: ['Xe cắt hộp, Vua đẩy.', 'Khi hai Vua đối mặt, Xe chiếu.', 'Nếu Vua đối phương tấn công Xe, đưa Xe sang phía xa.'],
    lines: [
      {
        name: 'Kỹ thuật',
        pgn: `1.Kd2 Kd5 2.Kc2 Ke6 3.Kd3 Ke5 4.Rf1 {Xe cắt cột f.} Ke6 5.Kd4 Kd6 6.Re1 {Cắt cột e.} Kc6 7.Kc4 Kd6 8.Re4 Kc6 9.Rd4 {Cắt cột d.}
Kb6 10.Rd6+ {Chiếu đẩy lùi.} Kb7 11.Kb5 Kc7 12.Rd1 {Nước chờ.} Kb7 13.Rd7+ Kc8 14.Kc6 Kb8 15.Rd8+ Ka7 16.Rc8 {Nước chờ — giữ Vua Đen ở mép.} Ka6 17.Ra8# {Chiếu bí.}`,
      },
    ],
  },
  {
    id: 'opposition',
    category: 'endgame',
    title: 'Đối vương (Opposition)',
    level: 1,
    fen: '8/8/4k3/8/4K3/8/4P3/8 w - - 0 1',
    intro: 'Hai Vua đứng đối diện, cách nhau **một ô**: bên **phải đi** là bên phải nhường đường. Đó là "đối vương" — chìa khóa của mọi tàn cuộc tốt.\n\nỞ đây hai Vua đối diện và Trắng đến lượt — nhưng Trắng có **nước chờ bằng tốt** 1.e3!, chuyển lượt đi cho Đen. Nước chờ đó chỉ dùng được một lần: đừng phí nó.',
    ideas: ['Bên đi sau khi hai Vua đối diện là bên "có" đối vương.', 'Tốt còn ở hàng 2 cho phép một nước chờ quý giá.', 'Vua đứng trước tốt quan trọng hơn tốt.', 'Vua ở hàng 6 trước tốt (không phải cột biên) luôn thắng.'],
    lines: [
      {
        name: 'Nước chờ 1.e3!',
        pgn: `1.e3! {Nước chờ: giờ Đen phải đi và mất đối vương.} Kf6 2.Kd5 {Vua Trắng tiến vào.} Ke7 3.Ke5 {Giành đối vương.} Kf7 4.Kd6 Kf6 5.e4 Kf7 6.e5 Ke8 7.Ke6 {Vua ở hàng 6 trước tốt — chắc chắn thắng.} Kd8 8.Kf7 {Vua chiếm ô phong cấp.} Kd7 9.e6+ Kd8 10.e7+ Kd7 11.e8=Q+ {Phong Hậu.}`,
      },
      {
        name: 'Sai: dùng mất nước chờ — hòa',
        pgn: `1.Kd4 Kd6 2.e4? {Đẩy tốt vội: mất nước chờ bằng tốt (đúng là 2.e3!).} Ke6 {Đen giữ đối vương.} 3.e5 Ke7 4.Kd5 Kd7 5.e6+ Ke7 6.Ke5 Ke8 7.Kd6 Kd8 8.e7+ Ke8 9.Ke6 {Pat — Đen hết nước, hòa.}`,
      },
    ],
  },
  {
    id: 'rule-of-square',
    category: 'endgame',
    title: 'Quy tắc hình vuông',
    level: 1,
    side: 'b',
    fen: '8/8/8/5k2/P7/8/8/7K b - - 0 1',
    intro: 'Vẽ một hình vuông từ tốt đến hàng phong cấp (cạnh = số ô còn lại). Nếu Vua đối phương **vào được hình vuông** (tính cả lượt đi) thì bắt được tốt; nếu không, tốt phong cấp.\n\nTốt a4: hình vuông a4–e4–e8–a8. Đen đi trước: 1...Ke5 vào hình vuông.',
    ideas: ['Không cần tính từng nước — chỉ cần vẽ hình vuông.', 'Tốt ở hàng 2 đi được 2 ô: tính hình vuông từ hàng 3.'],
    lines: [
      { name: 'Đen bắt kịp tốt', pgn: `1...Ke5 {Vào hình vuông.} 2.a5 Kd6 3.a6 Kc7 4.a7 Kb7 5.a8=Q+ Kxa8 {Hòa.}` },
    ],
  },
  {
    id: 'lucena',
    category: 'endgame',
    title: 'Thế Lucena — "Xây cầu"',
    level: 2,
    fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    intro: 'Thế thắng quan trọng nhất trong tàn cuộc Xe. Tốt ở hàng 7, Vua mình ở ô phong cấp, Vua đối phương bị cắt. Kỹ thuật: đưa Xe lên **hàng 4** để làm "cầu" che Vua khỏi các nước chiếu.',
    ideas: ['Bước 1: Xe chiếu đẩy Vua đối phương xa thêm một cột.', 'Bước 2: Xe lên hàng 4 (xây cầu).', 'Bước 3: Vua ra khỏi góc, khi bị chiếu thì Xe chặn.'],
    lines: [
      {
        name: 'Xây cầu',
        pgn: `1.Rd1+ {Đẩy Vua Đen xa thêm một cột.} Ke7 2.Rd4! {Xây cầu ở hàng 4.} Ra1 3.Kc7 Rc1+ 4.Kb6 Rb1+ 5.Kc6 Rc1+ 6.Kb5 Rb1+ 7.Rb4 {Cầu chặn nước chiếu — tốt sẽ phong cấp.}`,
      },
    ],
  },
  {
    id: 'philidor',
    category: 'endgame',
    title: 'Thế Philidor — phòng thủ hòa',
    level: 2,
    side: 'b',
    fen: '4k3/8/r7/4PK2/8/8/8/1R6 b - - 0 1',
    intro: 'Thế phòng thủ cơ bản của Xe vs Xe + Tốt. Vua bên phòng thủ đứng trước tốt; Xe giữ **hàng 6** (hàng thứ 3 tính từ phía mình) để Vua đối phương không vào được. Khi tốt tiến lên hàng 6, Xe lập tức về hàng 1 để **chiếu từ phía sau**.',
    ideas: ['Xe giữ hàng 6 cho đến khi tốt bước lên hàng 6.', 'Sau đó Xe về hàng cuối của đối phương và chiếu liên tục.', 'Vua phòng thủ đứng trên ô phong cấp.'],
    lines: [
      {
        name: 'Phòng thủ',
        pgn: `1...Rc6 {Giữ hàng 6, chờ.} 2.Rb8+ Kd7 3.Rb7+ Ke8 4.e6 {Tốt lên hàng 6 — Vua Trắng không còn chỗ trú.} Rc1! {Xe về sau để chiếu từ xa.} 5.Kf6 Rf1+ 6.Ke5 Re1+ 7.Kd6 Rd1+ {Chiếu liên tục — hòa.}`,
      },
    ],
  },
  {
    id: 'wrong-bishop',
    category: 'endgame',
    title: 'Tốt cột biên + Tượng sai màu',
    level: 2,
    fen: '7k/8/6K1/7P/8/8/4B3/8 w - - 0 1',
    intro: 'Tốt h phong cấp ở h8 (ô **đen**), nhưng Trắng có Tượng **trắng** — không kiểm soát được h8. Nếu Vua Đen chiếm góc, Trắng không thể thắng dù hơn cả Tượng lẫn tốt.\n\nBên phòng thủ nên nhớ: chạy Vua về góc!',
    ideas: ['Tượng "đúng màu" là Tượng cùng màu với ô phong cấp.', 'Bên kém quân có thể đổi về thế này để cầm hòa.'],
    lines: [{ name: 'Không thể thắng', pgn: `1.h6 Kg8 2.Bc4+ Kh8 3.h7 {Pat! Đen hết nước — hòa.}` }],
  },
  {
    id: 'pawn-breakthrough',
    category: 'endgame',
    title: 'Đột phá tốt',
    level: 2,
    fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
    intro: 'Ba tốt đấu ba tốt, Vua ở xa. Trắng thí hai tốt để mở đường cho tốt thứ ba phong cấp. Chìa khóa là **tốt giữa** đi trước.',
    ideas: ['Đột phá khi tốt mình đã tiến sâu hơn.', 'Đếm: Vua đối phương có kịp về không?'],
    lines: [
      { name: 'Lời giải', pgn: `1.b6! axb6 2.c6! bxc6 3.a6 {Không gì cản được.} Kf7 4.a7 Ke7 5.a8=Q {Phong Hậu.}` },
      { name: 'Nếu 1...cxb6', pgn: `1.b6 cxb6 2.a6! bxa6 3.c6 Kf7 4.c7 Ke7 5.c8=Q` },
    ],
  },
];
