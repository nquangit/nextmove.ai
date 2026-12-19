# NextMove.ai ♟️🤖

![Project Banner](public/website.png)

---

**NextMove.ai** là một nền tảng cờ vua hiện đại, tích hợp trí tuệ nhân tạo để mang lại trải nghiệm chơi, phân tích và học tập vượt trội. Dự án kết hợp sức mạnh tính toán của **Stockfish** với khả năng ngôn ngữ tự nhiên của **Google Gemini 2.5**, giúp giải thích các nước đi phức tạp một cách dễ hiểu như một huấn luyện viên thực thụ.

Được xây dựng với **Next.js 16**, **React 19**, và **Tailwind CSS 4**.

## ✨ Tính Năng Nổi Bật

### 🧠 Trí Tuệ Nhân Tạo Kép
* **Stockfish Engine:** Phân tích nước đi, tính toán lợi thế và gợi ý nước đi tốt nhất theo thời gian thực ngay trên trình duyệt (WebAssembly).
* **Gemini Assistant (2.5 Pro/Flash):** Tương tác trò chuyện với AI. Gemini không chỉ đưa ra nước đi mà còn giải thích *tại sao* nước đi đó lại tốt, phân tích chiến thuật và sai lầm bằng ngôn ngữ tự nhiên (Tiếng Việt & Tiếng Anh).

### 🎮 Trải Nghiệm Người Dùng
* **Giao diện Hiện đại:** Thiết kế Responsive, Dark mode, hiệu ứng mượt mà với Animated Modal.
* **Đa Ngôn Ngữ (i18n):** Hỗ trợ hoàn toàn Tiếng Việt và Tiếng Anh.
* **Cấu hình Linh hoạt:** Tùy chỉnh bàn cờ, thời gian, độ khó và chế độ chơi.
* **Bảo Mật:** Quản lý API Key cá nhân an toàn với mã hóa client-side (Secure Storage).

### 🛠️ Kỹ Thuật
* Tối ưu hóa hiệu năng với Next.js App Router và Server Components.
* Xử lý bất đồng bộ mượt mà (Delayed Content, Streaming AI response).

## 🚀 Công Nghệ Sử Dụng

Dự án sử dụng các thư viện và công nghệ mới nhất:

* **Core:** [Next.js 16](https://nextjs.org/), [React 19](https://react.dev/), TypeScript.
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/), Lucide React (Icons).
* **Chess Logic:**
    * `chess.js`: Xử lý logic luật cờ vua.
    * `react-chessboard`: Hiển thị bàn cờ tương tác.
    * `stockfish` (Stockfish 19, bản lite single-threaded): Engine cờ vua chạy trên WebAssembly.
* **AI Integration:**
    * `@google/genai`: SDK kết nối với Google Gemini Models.
* **State & Utils:** `html-to-image`, `react-markdown`.

## 📦 Cài Đặt & Chạy Dự Án

Đảm bảo máy của bạn đã cài đặt **Node.js** (khuyến nghị v20+).

1.  **Clone repository:**
    ```bash
    git clone [https://github.com/nquangit/nextmove.ai.git](https://github.com/nquangit/nextmove.ai.git)
    cd nextmove.ai
    ```

2.  **Cài đặt dependencies:**
    ```bash
    npm install
    # hoặc
    yarn install
    # hoặc
    pnpm install
    ```

3.  **Cấu hình Stockfish (nếu cần):**
    Dự án có script hỗ trợ setup Stockfish.
    ```bash
    node scripts/setup-stockfish.js
    ```

4.  **Chạy môi trường phát triển:**
    ```bash
    npm run dev
    ```

5.  **Truy cập ứng dụng:**
    Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000).

## 🔑 Hướng Dẫn Cấu Hình API

Để sử dụng tính năng "Trò chuyện với AI" và phân tích sâu bằng ngôn ngữ tự nhiên, bạn cần có API Key của Google Gemini.

1.  Truy cập ứng dụng, nhấn vào biểu tượng **Cài đặt** hoặc **API Key** trên giao diện.
2.  Nhập Google Gemini API Key của bạn (Lấy tại [Google AI Studio](https://aistudio.google.com/apikey)).
3.  Chọn Model mong muốn (Gemini 2.5 Pro, Flash, hoặc Flash Lite).
4.  Nhấn **Lưu**. Key sẽ được mã hóa và lưu trữ cục bộ trên trình duyệt của bạn.

## 📂 Cấu Trúc Dự Án

```bash
nextmove.ai/
├── app/
│   ├── about/                 # Trang giới thiệu (/about)
│   ├── components/            # Các UI Components tái sử dụng
│   │   ├── AIChatBox.tsx      # Giao diện chat với Gemini AI
│   │   ├── ChessGame.tsx      # Bàn cờ chính và logic hiển thị
│   │   ├── Dashboard.tsx      # Bảng điều khiển trang chủ
│   │   ├── GameModeModal.tsx  # Modal chọn chế độ chơi
│   │   └── ... (Footer, Navbar, Settings, v.v.)
│   ├── contexts/              # Quản lý Global State
│   │   └── LanguageContext.tsx # Xử lý đa ngôn ngữ (i18n)
│   ├── hooks/                 # Custom Hooks (Logic cốt lõi)
│   │   ├── useChessGame.ts    # Logic điều khiển bàn cờ
│   │   ├── useGeminiChat.ts   # Kết nối Gemini 2.5 API
│   │   ├── useStockfish.ts    # Giao tiếp với Stockfish Engine
│   │   └── ... (useMoveAnalysis, useSecureStorage, v.v.)
│   ├── i18n/                  # Tài nguyên ngôn ngữ
│   │   ├── en.json            # Tiếng Anh
│   │   └── vi.json            # Tiếng Việt
│   ├── play/                  # Trang chơi game chính (/play)
│   ├── utils/                 # Hàm tiện ích (xử lý âm thanh, v.v.)
│   ├── globals.css            # Tailwind directives & Global styles
│   ├── layout.tsx             # Root Layout
│   └── page.tsx               # Trang chủ (Landing Page)
├── public/                    # Tài nguyên tĩnh (Static Assets)
│   ├── stockfish-19-lite-single.js    # Stockfish 19 Engine Worker
│   ├── stockfish-19-lite-single.wasm  # WebAssembly Binary cho Stockfish
│   └── ... (images, icons)
├── scripts/                   # Scripts hỗ trợ phát triển
│   └── setup-stockfish.js     # Chép bản build Stockfish từ node_modules vào public/
├── next.config.ts             # Cấu hình Next.js
├── tailwind.config.ts         # Cấu hình Tailwind CSS (tích hợp trong CSS v4)
└── package.json               # Dependencies và Scripts
```

## 🤝 Đóng Góp

Mọi sự đóng góp đều được hoan nghênh! Vui lòng thực hiện theo các bước sau:

1.  Fork dự án.
2.  Tạo branch tính năng mới (`git checkout -b feature/TinhNangMoi`).
3.  Commit thay đổi của bạn (`git commit -m 'Thêm tính năng mới'`).
4.  Push lên branch (`git push origin feature/TinhNangMoi`).
5.  Tạo Pull Request.

## 📜 Giấy Phép

Dự án này được phân phối dưới giấy phép MIT. Xem file `LICENSE` để biết thêm chi tiết.

---

<p align="center">
  Developed by <b>nquangit</b> with ❤️ and ☕
</p>