import type { Lesson } from './types';

export const lessons: Lesson[] = [
  {
    id: 'learning-path',
    category: 'basics',
    title: 'Lộ trình học cờ vua',
    level: 1,
    intro: `Gợi ý thứ tự học trong mục này:

1. **Kiến thức nền:** bàn cờ, ký hiệu, giá trị quân, nước đi đặc biệt, luật hòa.
2. **Mẫu chiếu bí & chiến thuật cơ bản** (mục *Chiến thuật*) — quan trọng nhất ở mọi trình độ dưới 1800.
3. **Nguyên tắc khai cuộc** + **bẫy khai cuộc** để không thua sớm.
4. **Tàn cuộc cơ bản:** chiếu bí Hậu/Xe, đối vương, hình vuông, Lucena, Philidor.
5. **Một khai cuộc cho Trắng và hai phòng thủ cho Đen** (một chống 1.e4, một chống 1.d4) — hiểu ý tưởng, không học thuộc.
6. **Trung cuộc:** đánh giá thế cờ, cấu trúc tốt, ô mạnh, kế hoạch.

**Cách học hiệu quả:** mỗi bài dùng chế độ **Luyện tập** để tự đi các nước của bên mình; sau đó chơi với máy từ thế cờ đó (nút *Đấu với máy*). Chơi ván cờ chậm, tự phân tích ván thua của mình.`,
    ideas: ['Chiến thuật trước, chiến lược sau.', 'Hiểu "tại sao" quan trọng hơn thuộc nước.', 'Mỗi ngày giải vài bài chiến thuật.'],
    lines: [],
  },
  {
    id: 'board-notation',
    category: 'basics',
    title: 'Bàn cờ & ký hiệu ván cờ',
    level: 1,
    arrows: ['e2e4', 'g1f3'],
    intro: `Bàn cờ 8×8, ô **trắng ở góc dưới bên phải** mỗi người. **Cột** (file) đánh chữ a–h từ trái sang phải (phía Trắng), **hàng** (rank) đánh số 1–8 từ phía Trắng.

**Ký hiệu đại số (SAN):**
- Quân: **K** Vua, **Q** Hậu, **R** Xe, **B** Tượng, **N** Mã; tốt không có chữ. Ví dụ \`Nf3\` = Mã đi f3, \`e4\` = tốt đi e4.
- \`x\` = ăn quân (\`Bxc6\`, \`exd5\`), \`+\` = chiếu, \`#\` = chiếu bí.
- \`O-O\` nhập thành ngắn, \`O-O-O\` nhập thành dài, \`e8=Q\` phong cấp.
- Khi hai quân cùng loại đi được tới một ô, thêm cột/hàng xuất phát: \`Nbd7\`, \`R1e2\`.

**Ký hiệu đánh giá:** \`!\` nước hay, \`!!\` nước tuyệt hay, \`?\` nước kém, \`??\` sai lầm nghiêm trọng, \`!?\` nước đáng chú ý, \`?!\` nước đáng ngờ.

Mũi tên trên bàn: \`1.e4\` và \`Nf3\`.`,
    ideas: ['Đọc ký hiệu thành thạo để học từ sách và video.', 'Ghi lại ván cờ của mình để phân tích.'],
    lines: [],
  },
  {
    id: 'piece-values',
    category: 'basics',
    title: 'Cách đi & giá trị các quân',
    level: 1,
    intro: `- **Tốt (1):** tiến 1 ô (2 ô ở nước đầu tiên), ăn chéo 1 ô về phía trước.
- **Mã (3):** đi hình chữ L (2 ô + 1 ô), là quân duy nhất nhảy qua được quân khác.
- **Tượng (3):** đi chéo bao xa cũng được; mỗi Tượng chỉ ở một màu ô suốt ván.
- **Xe (5):** đi ngang và dọc bao xa cũng được.
- **Hậu (9):** kết hợp Xe + Tượng — quân mạnh nhất.
- **Vua (vô giá):** đi 1 ô mọi hướng, không được đi vào ô bị tấn công. Trong tàn cuộc Vua chiến đấu như một quân trị giá khoảng 4 tốt.

**Trao đổi:** đổi Tượng lấy Mã thường ngang nhau; mất Xe lấy Mã/Tượng là **mất chất** (thiệt khoảng 2 điểm). Hai quân nhẹ thường mạnh hơn một Xe + một tốt ở trung cuộc.

Giá trị chỉ là hướng dẫn: một quân hoạt động có thể đáng giá hơn quân "lớn" hơn nhưng thụ động.`,
    ideas: ['Luôn đếm vật chất trước và sau khi đổi quân.', 'Cặp Tượng ≈ +0.5 tốt trong thế mở.'],
    lines: [],
  },
  {
    id: 'special-moves',
    category: 'basics',
    title: 'Nước đi đặc biệt: nhập thành, bắt tốt qua đường, phong cấp',
    level: 1,
    intro: `**Nhập thành:** Vua đi 2 ô về phía Xe, Xe nhảy qua đứng cạnh Vua. Điều kiện: Vua và Xe chưa từng di chuyển, giữa chúng không có quân, Vua **không đang bị chiếu**, không đi qua hoặc đến ô bị tấn công.

**Bắt tốt qua đường (en passant):** khi tốt đối phương tiến 2 ô và đứng ngay cạnh tốt của mình (ở hàng 5 với Trắng), mình được ăn nó như thể nó chỉ đi 1 ô — **chỉ ngay nước kế tiếp**.

**Phong cấp:** tốt đến hàng cuối phải đổi thành Hậu, Xe, Tượng hoặc Mã (thường là Hậu; đôi khi phong Mã để chiếu hoặc phong thấp để tránh hòa pat).

Chọn từng biến bên dưới để xem minh họa.`,
    lines: [
      { name: 'Nhập thành ngắn', pgn: `1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.O-O {Vua e1→g1, Xe h1→f1.} Nf6 5.d3 O-O {Đen cũng nhập thành ngắn.}` },
      { name: 'Nhập thành dài', pgn: `1.d4 d5 2.Nc3 Nc6 3.Bf4 Bf5 4.Qd2 Qd7 5.O-O-O {Vua e1→c1, Xe a1→d1.} O-O-O` },
      { name: 'Bắt tốt qua đường', pgn: `1.e4 Nf6 2.e5 d5 {Tốt d tiến 2 ô, đứng cạnh tốt e5.} 3.exd6 {Bắt qua đường: tốt e5 ăn sang d6.}` },
      { name: 'Phong cấp', pgn: `1.e4 d5 2.exd5 c6 3.dxc6 Nf6 4.cxb7 Bf5 5.bxa8=Q {Tốt lên hàng 8 và trở thành Hậu.}` },
    ],
  },
  {
    id: 'check-mate-draw',
    category: 'basics',
    title: 'Chiếu, chiếu bí, hòa pat & các luật hòa',
    level: 1,
    fen: 'k7/8/8/2Q5/8/8/8/7K w - - 0 1',
    intro: `- **Chiếu:** Vua bị tấn công — bắt buộc phải xử lý (chạy, chặn, hoặc ăn quân chiếu).
- **Chiếu bí:** bị chiếu mà không có cách thoát → thua.
- **Hòa pat (stalemate):** bên đến lượt **không bị chiếu** nhưng không có nước đi hợp lệ → **hòa**. Đây là cái bẫy lớn khi đang thắng!

**Các trường hợp hòa khác:** lặp lại thế cờ 3 lần; 50 nước liên tiếp không ăn quân và không đi tốt; không đủ quân chiếu bí (Vua vs Vua, Vua + Tượng, Vua + Mã); hai bên thỏa thuận.

**Thế cờ:** Trắng hơn Hậu, nhưng 1.Qc7?? là hòa pat!`,
    ideas: ['Khi đang hơn nhiều, luôn để lại cho đối phương ít nhất một nước đi.', 'Bên thua có thể cố tình tìm pat hoặc chiếu vĩnh viễn.'],
    lines: [
      { name: 'Sai lầm: hòa pat', pgn: `1.Qc7?? {Vua Đen không bị chiếu nhưng không còn nước đi — hòa!}` },
      { name: 'Đúng: đưa Vua lại gần', pgn: `1.Kg2 {Để Vua Đen còn chỗ đi, đưa Vua Trắng lại gần.} Kb7 2.Kf2 Kb8 3.Qc6 {Hậu cách Vua Đen một bước Mã — vẫn chừa ô a7/b8.} Ka7 4.Ke3 Kb8 5.Kd4 Ka7 6.Kc5 Kb8 7.Qd7 Ka8 8.Kc6 Kb8 9.Qb7# {Chiếu bí.}` },
    ],
  },
  {
    id: 'opening-principles',
    category: 'basics',
    title: '10 nguyên tắc khai cuộc',
    level: 1,
    intro: `1. **Chiếm trung tâm** (e4, d4, e5, d5) bằng tốt.
2. **Phát triển quân nhẹ** (Mã, Tượng) nhanh, Mã trước Tượng.
3. **Nhập thành sớm** để Vua an toàn và nối Xe.
4. Không đi **một quân hai lần** nếu không có lý do.
5. Không ra **Hậu quá sớm** — nó sẽ bị đuổi, mất thời gian.
6. Không đẩy quá nhiều tốt (đặc biệt tốt f và tốt trước Vua).
7. **Nối hai Xe** và đưa Xe vào cột mở/nửa mở.
8. Đừng tham ăn tốt nếu phải trả giá bằng phát triển.
9. Mỗi nước nên làm ít nhất một việc: phát triển, kiểm soát trung tâm hoặc đe dọa.
10. Luôn hỏi: **đối phương đang đe dọa gì?**`,
    ideas: ['Đếm số quân đã phát triển của mỗi bên.', 'Thời gian (nhịp) là tài nguyên quan trọng nhất ở khai cuộc.'],
    lines: [
      {
        name: 'Khai cuộc mẫu (đúng nguyên tắc)',
        pgn: `1.e4 {Chiếm trung tâm, mở đường cho Hậu và Tượng.} e5 2.Nf3 {Phát triển + tấn công e5.} Nc6 {Phát triển + bảo vệ.} 3.Bc4 {Phát triển, nhắm f7.} Bc5
4.O-O {Nhập thành sớm.} Nf6 5.d3 {Củng cố e4, mở đường Tượng c1.} d6 6.c3 O-O 7.Re1 {Mọi quân đều có vai trò; Xe hỗ trợ trung tâm.}`,
      },
      {
        name: 'Phản ví dụ: ra Hậu sớm',
        pgn: `1.e4 e5 2.Qh5?! {Ra Hậu quá sớm.} Nc6 3.Bc4 g6 4.Qf3 Nf6 {Phát triển kèm chặn đường.} 5.Qb3 Qe7 6.Nc3 Nd4 {Đen phát triển kèm tấn công Hậu và c2 — Hậu Trắng mất thời gian liên tục.}`,
      },
    ],
  },
  {
    id: 'thinking-process',
    category: 'basics',
    title: 'Quy trình suy nghĩ mỗi nước',
    level: 1,
    intro: `Một quy trình đơn giản giúp giảm sai lầm ngớ ngẩn:

1. **Đối phương vừa đi gì, nhằm làm gì?** Có đe dọa ăn quân, chiếu bí không?
2. **Kiểm tra quân không được bảo vệ** của cả hai bên.
3. **Chiếu – ăn quân – đe dọa (CCT):** liệt kê mọi nước chiếu, ăn quân, đe dọa của mình và của đối phương.
4. Nếu không có chiến thuật → **kế hoạch:** cải thiện quân kém nhất, nhắm điểm yếu.
5. Chọn 2–3 nước ứng viên, tính ngắn gọn từng nước.
6. **Kiểm tra sai lầm (blunder check):** trước khi đi, hỏi "sau nước này, đối phương có đòn gì?"

Ở thời gian ngắn, ít nhất hãy làm bước 1 và bước 6.`,
    ideas: ['Ngồi trên tay: viết/nghĩ xong rồi mới chạm quân.', 'Khi thấy nước hay, hãy tìm nước hay hơn.'],
    lines: [],
  },
];
