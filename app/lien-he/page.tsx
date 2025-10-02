import Image from 'next/image'
import Link from 'next/link'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Company Info */}
            <div className="flex items-center space-x-4">
              <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden w-24 h-24 flex items-center justify-center">
                <img 
                  src="/asset/image/Logo.png" 
                  alt="Logo Thanh Thiện" 
                  className="w-24 h-24 object-contain" 
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CTY TNHH MTV THANH THIỆN</h1>
                <p className="text-lg font-semibold text-[#00A6F4]">HOTLINE: 0867 75 79 75</p>
              </div>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-3">
              <div className="w-10 h-10 bg-[#00A6F4] rounded-lg flex items-center justify-center">
                <Image src="/asset/image/zalo.png" alt="Zalo" width={20} height={20} className="object-contain" />
              </div>
              <div className="w-10 h-10 bg-[#00A6F4] rounded-lg flex items-center justify-center">
                <Image src="/asset/image/facebookIcon.png" alt="Facebook" width={20} height={20} className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Company Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Công ty Thanh Thiện</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Giấy chứng nhận ĐKKD</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Số đăng ký: 0123456789</p>
                  <p>Ngày cấp lần đầu: 01/01/2020</p>
                  <p>Ngày thay đổi gần nhất: 01/01/2025</p>
                  <p>Nơi cấp: Sở KHĐT tỉnh xxx</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Địa chỉ ĐKKD</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Số 123, Đường ABC</p>
                  <p>Phường XYZ, Quận 1</p>
                  <p>TP. Hồ Chí Minh</p>
                  <p>Việt Nam</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">CSKH</h3>
                <p className="text-lg font-bold text-[#00A6F4]">0123456789</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-[#00A6F4] font-medium">support@thanhthien.com</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Theo dõi chúng tôi tại:</h3>
              <div className="flex space-x-3">
                <div className="w-12 h-12 bg-[#00A6F4] rounded-lg flex items-center justify-center">
                  <Image src="/asset/image/zalo.png" alt="Zalo" width={24} height={24} className="object-contain" />
                </div>
                <div className="w-12 h-12 bg-[#00A6F4] rounded-lg flex items-center justify-center">
                  <Image src="/asset/image/facebookIcon.png" alt="Facebook" width={24} height={24} className="object-contain" />
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <button className="w-full bg-[#00A6F4] hover:bg-[#0095e0] text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span>Tổng đài đặt vé: 0912342151</span>
              </button>
            </div>
          </div>
          
          {/* Middle Column - Hotline and Address */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Hotline</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Giấy chứng nhận ĐKKD</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Số đăng ký: 0123456789</p>
                  <p>Ngày cấp lần đầu: 01/01/2020</p>
                  <p>Ngày thay đổi gần nhất: 01/01/2025</p>
                  <p>Nơi cấp: Sở KHĐT tỉnh xxx</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Địa chỉ ĐKKD</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Số 123, Đường ABC</p>
                  <p>Phường XYZ, Quận 1</p>
                  <p>TP. Hồ Chí Minh</p>
                  <p>Việt Nam</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">CSKH</h3>
                <p className="text-lg font-bold text-[#00A6F4]">0123456789</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-[#00A6F4] font-medium">support@thanhthien.com</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Địa chỉ</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Số 123, Đường ABC</p>
                <p>Phường XYZ, Quận 1</p>
                <p>TP. Hồ Chí Minh</p>
                <p>Việt Nam</p>
              </div>
            </div>
            
            {/* Google Maps Placeholder */}
            <div className="mt-6">
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <p className="text-gray-500">Google Maps sẽ được nhúng tại đây</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Facebook Page */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Theo dõi trang Facebook của Thanh Thiện để nhận khuyến mãi và tin tức mới nhất.
            </h2>
            
            {/* Facebook Page Preview */}
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              {/* Banner Image */}
              <div className="h-32 bg-gradient-to-r from-[#00A6F4] to-[#0095e0] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-lg font-bold">XE DỊCH VỤ THANH THIỆN</h3>
                    <div className="flex space-x-4 mt-2">
                      <div>
                        <p className="text-sm font-semibold">SÁNG</p>
                        <p className="text-xs">5H-6H</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">CHIỀU</p>
                        <p className="text-xs">13H-14H</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Profile Section */}
              <div className="p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden w-20 h-20 flex items-center justify-center">
                    <img 
                      src="/asset/image/Logo.png" 
                      alt="Logo Thanh Thiện" 
                      className="w-20 h-20 object-contain" 
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">CTY TNHH MTV THANH THIỆN</h3>
                    <p className="text-sm text-[#00A6F4] font-semibold">HOTLINE: 0867 75 79 75</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-bold text-gray-900 mb-1">Xe DV Thiện Thanh</h4>
                  <p className="text-sm text-gray-600">2,1K người bạn</p>
                </div>
                
                <div className="flex space-x-2 mb-4">
                  <button className="flex-1 bg-[#00A6F4] hover:bg-[#0095e0] text-white font-semibold py-2 px-3 rounded text-sm transition-colors">
                    Thêm bạn bè
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-2 px-3 rounded text-sm transition-colors">
                    Nhắn tin
                  </button>
                </div>
                
                {/* Navigation Tabs */}
                <div className="flex border-b border-gray-200 mb-4">
                  <button className="px-4 py-2 text-[#00A6F4] font-semibold border-b-2 border-[#00A6F4]">
                    Bài viết
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Giới thiệu
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Bạn bè
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Ảnh
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Reels
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                    Xem thêm
                  </button>
                </div>
                
                {/* About Section */}
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Giới thiệu</h5>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>THANH THIỆN LIMOUSINE DV XE ĐƯA ĐÓN TẬN NƠI</p>
                    <p>ĐÀ NẴNG &lt;=&gt; CHU LAI</p>
                    <p className="font-semibold text-[#00A6F4]">LH: 0862.75.79.75 - 0867.75.79.75</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-[#00A6F4] mt-8">
        <div className="container mx-auto px-4 py-4">
          <p className="text-white text-center font-medium">
            Bản quyền © 2025 ThanhThien
          </p>
        </div>
      </div>
    </div>
  )
} 