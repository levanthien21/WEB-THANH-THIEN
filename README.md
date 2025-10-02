# 🚌 App Thanh Thiện - Hệ thống đặt vé xe khách

![Next.js](https://img.shields.io/badge/Next.js-15.4.4-black)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6.20.0-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-cyan)

## 📋 Tổng quan

**App Thanh Thiện** là một hệ thống đặt vé xe khách hiện đại được xây dựng với Next.js 15, React 19 và MongoDB. Ứng dụng cung cấp giao diện thân thiện, dễ sử dụng cho việc tìm kiếm, đặt vé và quản lý thông tin khách hàng.

## ✨ Tính năng chính

### 🎫 Đặt vé xe khách
- **Tìm kiếm tuyến đường**: Tìm kiếm linh hoạt theo điểm đi, điểm đến và ngày khởi hành
- **Chọn ghế**: Giao diện trực quan để chọn ghế ngồi
- **Thanh toán**: Quy trình thanh toán đơn giản và an toàn

### 🔍 Tra cứu thông tin
- **Tra cứu vé xe**: Kiểm tra thông tin vé đã đặt
- **Tra cứu hàng hóa**: Theo dõi vận chuyển hàng hóa
- **Tra cứu biển số**: Tìm kiếm thông tin xe theo biển số

### 🚛 Dịch vụ bổ sung
- **Dịch vụ gửi hàng**: Đặt dịch vụ vận chuyển hàng hóa
- **Dịch vụ thuê xe**: Thuê xe cho các chuyến đi riêng

### 👤 Quản lý tài khoản
- **Đăng ký/Đăng nhập**: Hệ thống xác thực an toàn
- **Thông tin cá nhân**: Quản lý hồ sơ khách hàng

## 🛠️ Công nghệ sử dụng

### Frontend
- **Next.js 15.4.4**: Framework React với SSR/SSG
- **React 19.1.0**: Thư viện UI hiện đại
- **TypeScript 5.0**: Type safety và developer experience
- **Tailwind CSS 4.0**: Utility-first CSS framework

### Backend & Database
- **MongoDB 6.20.0**: NoSQL database cho dữ liệu linh hoạt
- **Next.js API Routes**: Serverless API endpoints

### UI/UX
- **React Icons**: Icon library phong phú
- **Responsive Design**: Tối ưu cho mọi thiết bị

## 🚀 Cài đặt và chạy dự án

### Yêu cầu hệ thống
- Node.js 18+ 
- MongoDB
- npm hoặc yarn

### Các bước cài đặt

1. **Clone repository**
```bash
git clone https://github.com/levanthien21/WEB-THANH-THIEN.git
cd WEB-THANH-THIEN
```

2. **Cài đặt dependencies**
```bash
npm install
# hoặc
yarn install
```

3. **Cấu hình MongoDB**
- Tạo file `.env.local` trong thư mục gốc
- Thêm connection string MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/appthanhthien
```

4. **Chạy dự án**
```bash
npm run dev
# hoặc
yarn dev
```

5. **Truy cập ứng dụng**
Mở trình duyệt và truy cập: `http://localhost:3000`

## 📁 Cấu trúc dự án

```
WEB-THANH-THIEN/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── findticket/        # Trang tìm vé
│   ├── select-seats/      # Trang chọn ghế
│   ├── tra-cuu-*/         # Các trang tra cứu
│   └── ...
├── src/
│   ├── components/        # React components
│   │   ├── features/      # Feature-specific components
│   │   ├── layout/        # Layout components
│   │   └── ui/           # UI components
│   ├── lib/              # Utility libraries
│   ├── styles/           # Global styles
│   └── types/            # TypeScript type definitions
├── config/               # Configuration files
├── public/               # Static assets
└── lib/                  # Database connection
```

## 🎯 Các trang chính

- **Trang chủ** (`/`): Giao diện chính với form tìm kiếm
- **Tìm vé** (`/findticket`): Kết quả tìm kiếm và lọc
- **Chọn ghế** (`/select-seats`): Giao diện chọn ghế ngồi
- **Tra cứu vé** (`/tra-cuu-ve-xe`): Kiểm tra thông tin vé
- **Tra cứu hàng hóa** (`/tra-cuu-hang-hoa`): Theo dõi vận chuyển
- **Dịch vụ** (`/dich-vu-*`): Các dịch vụ bổ sung
- **Liên hệ** (`/lien-he`): Thông tin liên hệ

## 🔧 Scripts có sẵn

```bash
npm run dev      # Chạy development server
npm run build    # Build production
npm run start    # Chạy production server
npm run lint     # Kiểm tra code quality
```

## 🤝 Đóng góp

Chúng tôi hoan nghênh mọi đóng góp! Để đóng góp:

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📞 Liên hệ

- **Tác giả**: Le Van Thien
- **Email**: levanthien21052004@gmail.com
- **GitHub**: [@levanthien21](https://github.com/levanthien21)

## 📄 License

Dự án này được phân phối dưới MIT License. Xem file `LICENSE` để biết thêm thông tin.

---

⭐ **Nếu dự án hữu ích, hãy cho chúng tôi một star!** ⭐