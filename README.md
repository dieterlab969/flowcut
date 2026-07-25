# FlowCut — Asynchronous Video Production System

FlowCut là hệ thống quản lý quy trình sản xuất video bất đồng bộ (Asynchronous Video Production Pipeline) dựa trên mô hình State Machine Engine. Hệ thống đóng gói tài nguyên, lưu trữ lịch sử bối cảnh (Context Payload) và tự động hóa quá trình chuyển giao công việc giữa các ca làm việc.

---

## 🏗️ Cấu Trúc Dự Án Standard Laravel

Dự án được xây dựng theo kiến trúc Laravel App tiêu chuẩn, tích hợp sẵn React TypeScript ở tầng Frontend Engine:

```
flowcut/
├── app/                  # Business Logic, Controllers, Models, Enums & State Machine Services
├── config/               # Cấu hình hệ thống
├── database/             # Migrations, Seeders & Factories
│   └── migrations/       # Schema cho projects, state_histories, shots...
├── public/               # Asset công khai sau khi build
├── resources/            # Frontend Source Code
│   ├── js/               # React TypeScript Codebase
│   │   ├── Components/   # React Components (HandoverCard, KanbanBoard, ShiftModal...)
│   │   ├── Pages/        # React Pages (Dashboard, ProjectDetail...)
│   │   ├── Types/        # TypeScript Definitions (ProjectState, ContextPayload...)
│   │   └── app.tsx       # Entry point cho React App
│   └── views/            # Blade template chính (app.blade.php)
├── routes/
│   ├── api.php           # API Endpoints cho React Frontend
│   └── web.php           # Web Routes (Render Blade Entry Point)
├── .env.example
├── composer.json         # PHP Dependencies
├── package.json          # Node.js Dependencies (React, TS, Vite, Tailwind)
├── tsconfig.json         # TypeScript Configuration
└── vite.config.js        # Vite Config (Laravel + React plugin)
```

---

## 🛠️ Công Nghệ Sử Dụng (Tech Stack)

| Layer | Technology |
|---|---|
| **Backend** | Laravel 11/12 (PHP 8.2+) |
| **Frontend** | React 18, TypeScript, Tailwind CSS, Lucide Icons |
| **Asset Bundler** | Vite (Laravel Vite Plugin) |
| **Authentication** | Laravel JWT |
| **Database** | MySQL 8.0+ / PostgreSQL |
| **Architecture** | State Machine Design Pattern, Context Payload Event Sourcing |

---

## 🚀 Hướng Dẫn Cài Đặt & Khởi Chạy (Getting Started)

### Yêu Cầu Hệ Thống (Prerequisites)

- **PHP**: >= 8.2
- **Composer**: >= 2.x
- **Node.js**: >= 18.x & npm / pnpm
- **Database**: MySQL / PostgreSQL

---

## 📌 Luồng Vận Hành Trạng Thái (State Machine Workflow)

Mỗi dự án Video sẽ dịch chuyển tuần tự qua các Trạng Thái (States) khách quan. Mỗi lần dịch chuyển bắt buộc phải gắn kèm Bối Cảnh (Context Payload):

```
[DRAFT]
  │
  ├──► [SCRIPT_READY]          (Xong Kịch bản + Voiceover + 120 Prompts)
  ├──► [GEN_IMAGE_DAY_1]       (Hoàn thành 40/120 ảnh AI đầu tiên)
  ├──► [GEN_IMAGE_DAY_2]       (Hoàn thành 80/120 ảnh AI)
  ├──► [GEN_IMAGE_DAY_3]       (Hoàn thành 120/120 ảnh AI - Assets Ready)
  ├──► [EDITING_SUBTITLE]      (Khớp Audio Timeline + Ghép Phụ đề)
  ├──► [REVIEWING]             (Kiểm duyệt bản Render Nháp)
  └──► [PUBLISHED]             (Đã xuất file Final / Đăng tải YouTube)
```

---

## 📋 Cấu Trúc Bối Cảnh Bàn Giao (Context Payload Schema)

Khi người vận hành (Operator) hoàn thành ca làm việc và bấm nút **Nộp Ca (Submit Shift)**, hệ thống sẽ lưu vết cấu trúc dữ liệu JSON vào bảng `state_histories`:

```json
{
  "project_id": "VID_2607_ANIME01",
  "from_state": "GEN_IMAGE_DAY_1",
  "to_state": "GEN_IMAGE_DAY_2",
  "time_spent_minutes": 60,
  "context_payload": {
    "work_done": "Đã tạo xong 40 ảnh từ Shot_01 đến Shot_40 bằng Leonardo.ai",
    "output_url": "https://drive.google.com/drive/folders/xyz...",
    "notes_for_next": "Nhân vật chính đang giữ style Anime XL. Đoạn Shot 12 bị lỗi tay trái đã fix lại ở file Shot_12_v2.png. Ca sau bắt đầu từ Prompt số 41."
  }
}
```

---

## 📡 Danh Sách API Cốt Lõi (API Endpoints Overview)

| Method | Endpoint | Mô Tả |
|---|---|---|
| `GET` | `/api/v1/projects` | Lấy danh sách dự án (Kanban / List View) |
| `POST` | `/api/v1/projects` | Khởi tạo dự án video mới |
| `GET` | `/api/v1/projects/{id}` | Chi tiết dự án + Bối cảnh ca làm việc gần nhất |
| `POST` | `/api/v1/projects/{id}/claim` | Nhận ca làm việc (Lock task chống đụng hàng) |
| `POST` | `/api/v1/projects/{id}/shift-submit` | Nộp ca, lưu Context Payload và Chuyển Trạng Thái |
| `GET` | `/api/v1/projects/{id}/histories` | Xem toàn bộ nhật ký bàn giao (State Logs / Timeline) |

---

## 📦 Build Cho Production

Khi triển khai lên server thật (Ubuntu / VPS):

```bash
# 1. Build assets frontend bằng Vite
npm run build

# 2. Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 📄 Giấy Phép (License)

Dự án này được bảo hộ theo giấy phép **MIT License**. Chi tiết xem tại file `LICENSE`.
