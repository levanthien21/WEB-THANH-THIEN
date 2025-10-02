'use client'

import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import * as React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaCar, FaUsers, FaMapMarkerAlt, FaCalendarAlt, FaPhone, FaEnvelope, FaStar, FaClock, FaShieldAlt, FaWifi, FaSnowflake, FaMusic, FaCheckCircle, FaArrowRight, FaFileAlt, FaHeart, FaEye, FaUserTie, FaGasPump, FaCogs, FaTv, FaChair, FaMapMarkedAlt } from 'react-icons/fa';
import Link from 'next/link';

export default function DichVuThueXe() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('thue-xe');

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    switch(tabId) {
      case 'gui-hang':
        router.push('/dich-vu-gui-hang');
        break;
      default:
        break;
    }
  };

  // Dữ liệu xe cho thuê có tài xế (chỉ 7 chỗ và 9 chỗ, Isuzu và Limousine, tuyến Đà Nẵng - Núi Thành)
  const carData = [
    {
      id: 1,
      name: 'Isuzu 7 chỗ Limousine',
      type: 'Xe 7 chỗ Limousine',
      price: 'Liên hệ',
      image: 'https://isuzuvietnam.net/wp-content/uploads/2022/09/xe-limousine-7-cho-isuzu.jpg',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Isuzu_logo.png',
      rating: 4.9,
      reviews: 120,
      capacity: '7 chỗ',
      location: 'Đà Nẵng - Núi Thành',
    },
    {
      id: 2,
      name: 'Isuzu 9 chỗ Limousine',
      type: 'Xe 9 chỗ Limousine',
      price: 'Liên hệ',
      image: 'https://isuzuvietnam.net/wp-content/uploads/2022/09/xe-limousine-9-cho-isuzu.jpg',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Isuzu_logo.png',
      rating: 4.8,
      reviews: 98,
      capacity: '9 chỗ',
      location: 'Núi Thành - Đà Nẵng',
    }
  ];

  // State cho mô tả từng xe
  const [showFullDesc, setShowFullDesc] = useState(Array(carData.length).fill(false));

  // Mapping feature to icon
  const featureIcons: Record<string, React.ReactNode> = {
    'WiFi': <FaWifi className="text-blue-500 w-4 h-4" title="WiFi" />,
    'WiFi tốc độ cao': <FaWifi className="text-blue-500 w-4 h-4" title="WiFi tốc độ cao" />,
    'Bảo hiểm toàn diện': <FaShieldAlt className="text-green-600 w-4 h-4" title="Bảo hiểm toàn diện" />,
    'Bảo hiểm': <FaShieldAlt className="text-green-600 w-4 h-4" title="Bảo hiểm" />,
    'Điều hòa tự động': <FaSnowflake className="text-cyan-500 w-4 h-4" title="Điều hòa tự động" />,
    'Điều hòa 2 dàn': <FaSnowflake className="text-cyan-500 w-4 h-4" title="Điều hòa 2 dàn" />,
    'Điều hòa': <FaSnowflake className="text-cyan-500 w-4 h-4" title="Điều hòa" />,
    'GPS': <FaMapMarkedAlt className="text-purple-500 w-4 h-4" title="GPS" />,
    'TV': <FaTv className="text-yellow-500 w-4 h-4" title="TV" />,
    'TV giải trí': <FaTv className="text-yellow-500 w-4 h-4" title="TV giải trí" />,
    'Ghế da cao cấp': <FaChair className="text-orange-500 w-4 h-4" title="Ghế da cao cấp" />,
    'Ghế da': <FaChair className="text-orange-500 w-4 h-4" title="Ghế da" />,
    'Tài xế chuyên nghiệp': <FaUserTie className="text-blue-600 w-4 h-4" title="Tài xế chuyên nghiệp" />,
    'Âm nhạc': <FaMusic className="text-pink-500 w-4 h-4" title="Âm nhạc" />
  };

  return (
    <div className="min-h-screen bg-[#f7fafd] font-sans">
      <Header />
      
      {/* Banner Section */}
      <div className="relative bg-gradient-to-br from-[#00A6F4] via-[#e6f7fd] to-white rounded-2xl shadow-xl mx-4 mb-12 mt-6 overflow-hidden">
        {/* Nền phụ gradient xanh nhạt */}
        <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-gradient-to-br from-[#e6f7fd] via-[#f7fafd] to-[#00A6F4]/30 rounded-tl-full opacity-80 pointer-events-none select-none"></div>
        {/* Pattern dots góc trên trái */}
        <div className="absolute top-0 left-0 w-32 h-24 opacity-40 pointer-events-none select-none">
          <div className="absolute top-3 left-4 w-1.5 h-1.5 bg-[#00A6F4] rounded-full"></div>
          <div className="absolute top-8 left-12 w-1 h-1 bg-[#00A6F4] rounded-full"></div>
          <div className="absolute top-14 left-6 w-0.5 h-0.5 bg-[#00A6F4] rounded-full"></div>
          <div className="absolute top-6 left-20 w-1 h-1 bg-[#00A6F4] rounded-full"></div>
        </div>
        {/* Đường line mảnh cong nhẹ góc trên phải */}
        <svg className="absolute top-0 right-0 w-36 h-12 opacity-20 pointer-events-none select-none" viewBox="0 0 144 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,36 Q72,0 144,24" stroke="#00A6F4" strokeWidth="1.5" fill="none" />
        </svg>
        {/* Họa tiết gợn sóng phía dưới */}
        <svg className="absolute bottom-0 left-0 w-full h-16 md:h-20 opacity-90 pointer-events-none select-none" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#00A6F4" fillOpacity="0.18" d="M0,60 C360,90 1080,20 1440,60 L1440,80 L0,80 Z" />
          <path fill="#e6f7fd" fillOpacity="1" d="M0,50 C360,70 1080,10 1440,50 L1440,80 L0,80 Z" />
        </svg>
        <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Left: Logo & Badge */}
            <div className="flex flex-col items-center md:items-start flex-shrink-0">
              <div className="w-32 h-32 bg-white rounded-xl flex items-center justify-center mb-3 shadow-xl drop-shadow-[0_0_24px_rgba(0,166,244,0.15)] overflow-hidden">
                <img src="/asset/image/Logo.png" alt="Logo" className="w-28 h-28 object-contain" />
              </div>
              <div className="inline-flex items-center gap-2 bg-[#00A6F4]/20 px-3 py-1.5 rounded-full shadow-sm">
                <span className="w-2 h-2 bg-[#00A6F4] rounded-full"></span>
                <span className="text-[#00A6F4] font-semibold text-xs">Thương hiệu uy tín</span>
              </div>
            </div>
            {/* Right: Content */}
            <div className="flex-1 w-full">
              <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-3 leading-tight tracking-tight drop-shadow-md">
                <span className="bg-gradient-to-r from-[#00A6F4] via-[#0090d1] to-[#0077b3] bg-clip-text text-transparent">Dịch Vụ Cho Thuê Xe</span>
              </h1>
              <p className="text-base md:text-lg text-gray-700 mb-8 max-w-lg">Có tài xế chuyên nghiệp, an toàn & tiện nghi. Đội xe đa dạng phù hợp mọi nhu cầu.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <a 
                   href="tel:19006067"
                   className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#00A6F4] to-[#0090d1] text-white font-bold text-base rounded-xl shadow-lg hover:from-[#0090d1] hover:to-[#0077b3] hover:scale-105 transition-all duration-300"
                 >
                   <FaPhone className="mr-2 w-5 h-5" />
                    Gọi ngay: 1900 6067
                 </a>
                <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#00A6F4] text-[#00A6F4] font-bold text-base rounded-xl bg-white shadow-lg hover:bg-[#00A6F4] hover:text-white hover:scale-105 transition-all duration-300">
                   Xem đội xe
                   <FaArrowRight className="ml-2 w-5 h-5 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-4xl mx-auto px-4 mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="flex">
            <button
              onClick={() => handleTabClick('gui-hang')}
              className={`flex-1 py-4 px-6 text-center transition-all duration-300 text-base font-medium ${activeTab === 'gui-hang' ? 'bg-[#00A6F4] text-white' : 'text-gray-600 hover:text-[#00A6F4] hover:bg-gray-50'}`}
            >
              <div className="flex items-center justify-center gap-2">
                <FaCar className="w-4 h-4" />
                Dịch vụ gửi hàng
              </div>
            </button>
            <button
              onClick={() => handleTabClick('thue-xe')}
              className={`flex-1 py-4 px-6 text-center transition-all duration-300 text-base font-medium ${activeTab === 'thue-xe' ? 'bg-[#00A6F4] text-white' : 'text-gray-600 hover:text-[#00A6F4] hover:bg-gray-50'}`}
            >
              <div className="flex items-center justify-center gap-2">
                <FaUsers className="w-4 h-4" />
                Dịch vụ cho thuê xe
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Tại sao chọn chúng tôi? */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Tại sao chọn chúng tôi?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#00A6F4] to-[#0090d1] p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaCar className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Đa dạng xe</h3>
              <p className="text-gray-600 text-sm">80+ xe từ 4-45 chỗ, đáp ứng mọi nhu cầu</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaUsers className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Tài xế chuyên nghiệp</h3>
              <p className="text-gray-600 text-sm">Kinh nghiệm 5+ năm, thân thiện, đúng giờ</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaShieldAlt className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">An toàn tuyệt đối</h3>
              <p className="text-gray-600 text-sm">100% xe có bảo hiểm, kiểm tra định kỳ</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaClock className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Phục vụ 24/7</h3>
              <p className="text-gray-600 text-sm">Đặt xe nhanh, hỗ trợ mọi lúc</p>
            </div>
          </div>
        </div>

        {/* Đội xe của chúng tôi - MODERN DESIGN */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Đội xe của chúng tôi
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chọn xe phù hợp với nhu cầu của bạn. Tất cả xe đều có tài xế chuyên nghiệp và bảo hiểm đầy đủ.
            </p>
          </div>
          {/* Car Grid - Modern Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {carData.map((car) => (
              <div key={car.id} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                  {/* Logo hãng xe */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                    <img src={car.logo} alt="logo" className="w-8 h-5 object-contain" />
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-4 text-center leading-tight">{car.name}</h3>
                  
                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
                        <FaUsers className="w-6 h-6 text-blue-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Số chỗ</p>
                      <p className="font-semibold text-gray-900">{car.capacity}</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
                        <FaMapMarkerAlt className="w-6 h-6 text-purple-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Tuyến đi</p>
                      <p className="font-semibold text-gray-900 text-sm leading-tight">{car.location}</p>
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(car.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">({car.reviews} đánh giá)</span>
                  </div>
                  
                  {/* CTA Button */}
                  <Link 
                    href={`/dich-vu-thue-xe/${car.id}`} 
                    className="block w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold py-3 px-4 rounded-xl text-center transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <FaFileAlt className="w-4 h-4" />
                      Xem chi tiết
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Liên hệ đặt xe */}
        <div className="bg-gradient-to-r from-[#00A6F4] to-[#0090d1] rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Liên hệ đặt xe</h2>
          <p className="text-lg mb-6">Đội ngũ tư vấn chuyên nghiệp sẵn sàng hỗ trợ bạn 24/7</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="tel:19006067"
              className="bg-white text-[#00A6F4] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300 flex items-center gap-3"
            >
              <FaPhone className="w-5 h-5" />
              1900 6067
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-[#00A6F4] transition-colors duration-300">
              Chat với tư vấn
            </button>
          </div>
        </div>

        {/* Cam kết chất lượng */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Cam kết chất lượng</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaCheckCircle className="text-green-600 w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Xe mới, sạch sẽ</h3>
              <p className="text-gray-600 text-sm">100% xe được vệ sinh và kiểm tra trước mỗi chuyến</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaShieldAlt className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Bảo hiểm đầy đủ</h3>
              <p className="text-gray-600 text-sm">Bảo hiểm hành khách và tài sản theo quy định</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FaClock className="text-orange-600 w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Đúng giờ</h3>
              <p className="text-gray-600 text-sm">Cam kết đón khách đúng giờ, không để khách chờ đợi</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
} 