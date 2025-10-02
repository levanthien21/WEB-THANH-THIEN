'use client'

import { useState, useEffect } from 'react';
import { 
  FaWifi, 
  FaMusic, 
  FaSnowflake, 
  FaFan, 
  FaWater,
  FaPlug,
  FaTimes,
  FaChair,
  FaThermometerHalf,
  FaChevronDown,
  FaChevronUp,
  FaMapMarkerAlt,
  FaClock,
  FaBus,
  FaUsers,
  FaStar,
  FaCheck
} from 'react-icons/fa';

interface TripDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripData?: {
    route: string;
    date: string;
    time: string;
    vehiclePlate: string;
    vehicleType: string;
    price: string;
    availableSeats: string;
  } | null;
}

export default function TripDetailModal({ isOpen, onClose, tripData }: TripDetailModalProps) {
  const [activeTab, setActiveTab] = useState('lo-trinh');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const defaultTripData = {
    route: 'Đà Nẵng - Núi Thành',
    date: 'Thứ Bảy, 12/07 23:00 - 06:30',
    time: 'VP Đà Nẵng - VP Núi Thành',
    vehiclePlate: '49A1-14124',
    vehicleType: 'Xe limosine - 10 chỗ',
    price: '345.000₫',
    availableSeats: '20 ghế'
  };

  const trip = tripData || defaultTripData;

  const amenities = [
    { icon: FaWifi, name: 'Wifi' },
    { icon: FaWater, name: 'Nước lọc' },
    { icon: FaThermometerHalf, name: 'Khăn mát' },
    { icon: FaFan, name: 'Quạt điện' },
    { icon: FaPlug, name: 'Ổ điện' }
  ];

  const detailedAmenities = [
    {
      icon: FaSnowflake,
      title: 'Máy điều hòa',
      description: 'Mang lại cảm giác tuyệt vời sảng khoái trong những ngày nóng nực'
    },
    {
      icon: FaWifi,
      title: 'Wifi',
      description: 'Giúp quý khách giải trí, cập nhật thông tin nhanh chóng, kịp thời'
    },
    {
      icon: FaMusic,
      title: 'Âm nhạc',
      description: 'Với những giai điệu du dương đưa trải nghiệm của quý khách lên một tầm cao mới'
    },
    {
      icon: FaFan,
      title: 'Quạt mát',
      description: 'Dùng để giải tỏa cơn nóng trong những chuyến đi trong hè'
    },
    {
      icon: FaChair,
      title: 'Ghế mát xa',
      description: 'Trong những chuyến đi xa, một chiếc ghế mát xa sẽ có thể giúp quý khách thư giãn'
    },
    {
      icon: FaWater,
      title: 'Nước lọc',
      description: 'Loại đồ uống hạ nhiệt giải khát tuyệt vời, và vô cùng dinh dưỡng'
    },
    {
      icon: FaPlug,
      title: 'Ổ cắm',
      description: 'Giúp các thiết bị điện tử của quý khách luôn hoạt động không lo hết pin'
    },
    {
      icon: FaThermometerHalf,
      title: 'Khăn lạnh',
      description: 'Hạ nhiệt cực nhanh, thư giãn mát lạnh, ai cũng thích mê'
    }
  ];

  if (!isVisible) return null;

  return (
    <div className={`transition-all duration-300 ease-in-out ${
      isOpen 
        ? 'opacity-100 max-h-[2000px] translate-y-0' 
        : 'opacity-0 max-h-0 translate-y-[-20px]'
    }`}>
      <div className="overflow-hidden">
        {/* Navigation Tabs with better design */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
          <div className="flex">
            {[
              { id: 'lo-trinh', label: 'Lộ trình', icon: FaMapMarkerAlt },
              { id: 'chinh-sach', label: 'Chính sách', icon: FaStar },
              { id: 'tien-ich', label: 'Tiện ích', icon: FaWifi },
              { id: 'anh', label: 'Ảnh', icon: FaChair }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 text-center font-medium transition-all duration-200 flex items-center justify-center space-x-2 relative ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-white shadow-sm border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-white/70'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${
                  activeTab === tab.id ? 'text-blue-600' : 'text-gray-500'
                }`} />
                <span className="font-semibold">{tab.label}</span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-600"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content with improved styling */}
        <div className="p-6 bg-white">
          {activeTab === 'lo-trinh' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <FaMapMarkerAlt className="text-blue-600 w-4 h-4" />
                  </div>
                  <span>Điểm đón</span>
                </h3>
                <div className="space-y-4">
                  {[1, 2].map((index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 shadow-sm">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="bg-blue-500 text-white p-2 rounded-lg shadow-sm">
                          <FaClock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-lg font-medium text-gray-900">23:00</div>
                          <div className="text-sm text-gray-600">12/07/2025</div>
                        </div>
                      </div>
                      <div className="font-medium text-gray-900 mb-1">VP Đà Nẵng</div>
                      <div className="text-sm text-gray-600">XX Ngô Gia Tự, XXX, XXX, XXX, Thành phố Đà Nẵng.</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <FaMapMarkerAlt className="text-red-600 w-4 h-4" />
                  </div>
                  <span>Điểm trả</span>
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((index) => (
                    <div key={index} className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-lg border border-red-200 shadow-sm">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="bg-red-500 text-white p-2 rounded-lg shadow-sm">
                          <FaClock className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-lg font-medium text-gray-900">23:00</div>
                          <div className="text-sm text-gray-600">12/07/2025</div>
                        </div>
                      </div>
                      <div className="font-medium text-gray-900 mb-1">VP Đà Nẵng</div>
                      <div className="text-sm text-gray-600">XX Ngô Gia Tự, XXX, XXX, XXX, Thành phố Đà Nẵng.</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chinh-sach' && (
            <div className="space-y-6">
              {[
                {
                  title: 'Yêu cầu khi lên xe',
                  items: [
                    'Phải có mặt tại văn phòng/ quầy vé/ bến xe trước giờ khởi hành 30 phút để làm thủ tục lên xe.',
                    'Đổi vé giấy trước khi lên xe.',
                    'Xuất trình SMS/Email xác nhận đặt vé trước khi lên xe.',
                    'Không mang thức ăn hoặc đồ ăn có mùi lên xe.',
                    'Không hút thuốc, uống rượu bia, sử dụng chất kích thích trên xe.',
                    'Không mang vật dễ cháy nổ lên xe.',
                    'Không vứt rác trên xe.',
                    'Không gây ồn ào, làm phiền người khác trên xe.',
                    'Không mang giày dép lên xe.'
                  ]
                },
                {
                  title: 'Hành lý xách tay',
                  items: [
                    'Tổng trọng lượng hành lý không quá 20 kg.',
                    'Không vận chuyển hàng hóa cồng kềnh.',
                    'Không hoàn tiền trong trường hợp hủy đơn do vi phạm quy định hành lý.'
                  ]
                },
                {
                  title: 'Trẻ em và phụ nữ có thai',
                  items: [
                    'Phụ nữ có thai phải đảm bảo sức khỏe trong suốt chuyến đi.',
                    'Công ty xe buýt có quyền từ chối phục vụ nếu hành khách không tuân thủ quy định về trẻ em và phụ nữ có thai.',
                    'Trẻ em dưới 3 tuổi miễn phí nếu ngồi chung ghế/giường với bố mẹ.',
                    'Trẻ em từ 3 tuổi trở lên mua vé như người lớn.'
                  ]
                },
                {
                  title: 'Động vật cảnh/Thú cưng',
                  items: [
                    'Công ty xe buýt không nhận thú cưng/động vật cảnh.'
                  ]
                },
                {
                  title: 'Xuất đơn GTGT',
                  items: [
                    'Công ty xe buýt không cung cấp hóa đơn GTGT.'
                  ]
                }
              ].map((section, sectionIndex) => (
                <div key={sectionIndex} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <div className="bg-blue-500 text-white p-2 rounded-lg shadow-sm">
                      <FaStar className="w-4 h-4" />
                    </div>
                    <span>{section.title}</span>
                  </h3>
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3 text-gray-700">
                        <div className="bg-blue-500 text-white p-1 rounded-full mt-1 flex-shrink-0 shadow-sm">
                          <FaCheck className="w-2 h-2" />
                        </div>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'tien-ich' && (
            <div className="grid md:grid-cols-2 gap-6">
              {detailedAmenities.map((amenity, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 hover:scale-105">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-500 text-white p-3 rounded-lg shadow-sm">
                      <amenity.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-3 text-lg">{amenity.title}</h4>
                      <p className="text-gray-700 leading-relaxed">{amenity.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'anh' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
                <div key={index} className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 group">
                  <img
                    src="/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg"
                    alt={`Ảnh xe ${index}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 