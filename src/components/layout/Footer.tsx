import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white">
      {/* Main Footer Content */}
      <div className="bg-white text-black border-t border-gray-200">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info - Enhanced */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                {/* Professional Logo Container */}
                <div className="relative bg-white rounded-xl shadow-lg inline-block mb-4 p-4 border-2 border-gray-100 hover:border-[#00A6F4] transition-all duration-300">
                  <div className="w-20 h-16 flex items-center justify-center">
                    <Image 
                      src="/asset/image/Logo.png" 
                      alt="Logo Thanh Thiện" 
                      width={80} 
                      height={64} 
                      className="object-contain w-full h-full" 
                    />
                  </div>
                </div>
                
                {/* Company Description */}
                <div className="mb-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-3 h-3 bg-[#00A6F4] rounded-full animate-pulse"></div>
                    <p className="text-gray-700 text-base font-semibold">Hãng xe khách chất lượng cao hàng đầu Việt Nam</p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Với hơn 15 năm kinh nghiệm, chúng tôi cam kết mang đến dịch vụ vận chuyển an toàn, 
                    tiện nghi và đúng giờ cho hàng triệu hành khách.
                  </p>
                </div>
              </div>
              
              {/* Enhanced Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tổng đài hỗ trợ 24/7</p>
                    <p className="font-bold text-gray-900 text-lg">1900 6067</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email liên hệ</p>
                    <p className="font-medium text-gray-900">info@thanhthienbus.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Giờ làm việc</p>
                    <p className="font-medium text-gray-900">6:00 - 22:00 (T2-CN)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-[#00A6F4] pb-2">Dịch vụ chính</h4>
              <div className="space-y-4">
                <Link href="/" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Trang chủ</span>
                    <p className="text-xs text-gray-500">Khám phá dịch vụ của chúng tôi</p>
                  </div>
                </Link>
                
                <Link href="/tra-cuu-ve-xe" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Tra cứu vé xe</span>
                    <p className="text-xs text-gray-500">Kiểm tra thông tin vé đã đặt</p>
                  </div>
                </Link>
                
                <Link href="/tra-cuu-hang-hoa" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Vận chuyển hàng hóa</span>
                    <p className="text-xs text-gray-500">Dịch vụ vận chuyển an toàn</p>
                  </div>
                </Link>
                
                <Link href="/tra-cuu-bien-so" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Tra cứu biển số xe</span>
                    <p className="text-xs text-gray-500">Theo dõi xe của bạn</p>
                  </div>
                </Link>
                
                <Link href="#" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Thuê xe du lịch</span>
                    <p className="text-xs text-gray-500">Dịch vụ thuê xe cao cấp</p>
                  </div>
                </Link>

                <Link href="#" className="flex items-center space-x-4 text-gray-700 hover:text-[#00A6F4] transition-all duration-300 group p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center group-hover:bg-[#0095e0] transition-colors shadow-md">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold text-base">Đặt vé trực tuyến</span>
                    <p className="text-xs text-gray-500">Đặt vé nhanh chóng và tiện lợi</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Enhanced Address and Map */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-[#00A6F4] pb-2">Địa chỉ & Bản đồ</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">Trụ sở chính TP.HCM</p>
                    <p className="text-sm text-gray-600 mb-1">123 Đường ABC, Q.1, TP.HCM</p>
                    <p className="text-xs text-gray-500">Điện thoại: (028) 1234 5678</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">Chi nhánh Hà Nội</p>
                    <p className="text-sm text-gray-600 mb-1">456 Đường XYZ, Q.Ba Đình, HN</p>
                    <p className="text-xs text-gray-500">Điện thoại: (024) 9876 5432</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-[#00A6F4] rounded-full flex items-center justify-center shadow-md mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">Chi nhánh Đà Nẵng</p>
                    <p className="text-sm text-gray-600 mb-1">789 Đường DEF, Q.Hải Châu, ĐN</p>
                    <p className="text-xs text-gray-500">Điện thoại: (0236) 1111 2222</p>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Google Maps Embed */}
              <div className="mt-6">
                <div className="w-full h-40 bg-gray-200 rounded-xl overflow-hidden shadow-lg border-2 border-gray-100 hover:border-[#00A6F4] transition-colors">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4241841813023!2d106.6983153152608!3d10.776755992319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f46f64b933f%3A0xf8a6e5b2a5a4f1f4!2zVHLGsOG7nW5nIMSQ4bqhaSBo4buNYyBDw7RuZyBuZ2jhu4cgVGjDtG5nIHRpbiB2aWV0!5e0!3m2!1svi!2s!4v1629789456789!5m2!1svi!2s"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">Xem bản đồ chi tiết</p>
              </div>
            </div>

            {/* Enhanced Social Media and Contact */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-gray-900 border-b-2 border-[#00A6F4] pb-2">Kết nối với chúng tôi</h4>
              
              {/* Enhanced Facebook Page Embed */}
              <div className="mb-6">
                <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden shadow-lg hover:border-[#00A6F4] transition-all duration-300">
                  <div className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-[#00A6F4]">
                        <Image src="/asset/image/Logo.png" alt="Logo Thanh Thiện" width={40} height={40} className="object-contain" />
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900 text-base">Thanh Thiện Bus Lines</h5>
                        <p className="text-sm text-gray-600">2,1K người theo dõi • 156 bài viết</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                      Theo dõi để nhận khuyến mãi, tin tức mới nhất và thông tin lịch trình xe.
                    </p>
                    <button className="w-full bg-[#00A6F4] hover:bg-[#0095e0] text-white font-semibold py-3 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-md">
                      <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      Theo dõi Facebook
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Social Media Icons */}
              <div className="mb-6">
                <h5 className="font-bold mb-3 text-base text-gray-900">Mạng xã hội</h5>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg bg-white border-2 border-gray-200 hover:border-[#00A6F4]">
                    <Image src="/asset/image/icons8-zalo-50.png" alt="Zalo" width={48} height={48} className="object-contain" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg bg-white border-2 border-gray-200 hover:border-[#00A6F4]">
                    <Image src="/asset/image/icons8-fb-50.png" alt="Facebook" width={48} height={48} className="object-contain" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg bg-white border-2 border-gray-200 hover:border-[#00A6F4]">
                    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg bg-white border-2 border-gray-200 hover:border-[#00A6F4]">
                    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </a>
                </div>
              </div>
              
              {/* Enhanced Policy Links */}
              <div className="mb-6">
                <h5 className="font-bold mb-3 text-base text-gray-900">Chính sách & Điều khoản</h5>
                <div className="space-y-2">
                  <Link href="#" className="flex items-center space-x-2 text-gray-700 hover:text-[#00A6F4] transition-colors text-sm p-2 rounded hover:bg-gray-50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span>Chính sách bảo mật</span>
                  </Link>
                  <Link href="#" className="flex items-center space-x-2 text-gray-700 hover:text-[#00A6F4] transition-colors text-sm p-2 rounded hover:bg-gray-50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span>Điều khoản sử dụng</span>
                  </Link>
                  <Link href="#" className="flex items-center space-x-2 text-gray-700 hover:text-[#00A6F4] transition-colors text-sm p-2 rounded hover:bg-gray-50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span>Chính sách hoàn vé</span>
                  </Link>
                  <Link href="#" className="flex items-center space-x-2 text-gray-700 hover:text-[#00A6F4] transition-colors text-sm p-2 rounded hover:bg-gray-50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span>Liên hệ hỗ trợ</span>
                  </Link>
                </div>
              </div>

              {/* Newsletter Subscription */}
              <div className="bg-gradient-to-r from-[#00A6F4] to-[#0095e0] rounded-xl p-4 text-white">
                <h5 className="font-bold mb-2 text-base">Đăng ký nhận tin</h5>
                <p className="text-sm mb-3 opacity-90">Nhận thông tin khuyến mãi và tin tức mới nhất</p>
                <div className="flex space-x-2">
                  <input 
                    type="email" 
                    placeholder="Email của bạn" 
                    className="flex-1 px-3 py-2 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="bg-white text-[#00A6F4] px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
                    Đăng ký
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Bottom Bar */}
      <div className="bg-gradient-to-r from-[#00A6F4] to-[#0095e0] border-t border-[#0095e0]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-white text-sm font-medium">
                © 2025 Thanh Thiện Car. Tất cả quyền được bảo lưu.
              </p>
              <span className="text-white/80 text-xs">|</span>
              <p className="text-white/80 text-xs">Mã số thuế: 0123456789</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-white/80 text-xs">Đã đăng ký Bộ Công Thương</span>
              </div>
              <span className="text-white/80 text-xs">|</span>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-white/80 text-xs">SSL Bảo mật</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
