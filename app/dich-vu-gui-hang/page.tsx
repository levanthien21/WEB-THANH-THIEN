'use client'

import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaTruck, FaBox, FaMapMarkerAlt, FaCalendarAlt, FaWeightHanging, FaMoneyBillWave, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function DichVuGuiHang() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('gui-hang');

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    switch(tabId) {
      case 'thue-xe':
        router.push('/dich-vu-thue-xe');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Dịch Vụ Gửi Hàng</h1>
          <p className="text-lg text-gray-600">Gửi hàng nhanh chóng, an toàn và tiết kiệm</p>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex bg-white rounded-lg shadow-md overflow-hidden">
            <button
              onClick={() => handleTabClick('gui-hang')}
              className={`flex-1 py-4 px-6 text-center border-b-2 ${
                activeTab === 'gui-hang'
                  ? 'border-[#00A6F4] text-[#00A6F4] font-medium'
                  : 'text-gray-600 hover:text-[#00A6F4] font-medium'
              }`}
            >
              Dịch vụ gửi hàng
            </button>
            <button
              onClick={() => handleTabClick('thue-xe')}
              className={`flex-1 py-4 px-6 text-center border-b-2 ${
                activeTab === 'thue-xe'
                  ? 'border-[#00A6F4] text-[#00A6F4] font-medium'
                  : 'text-gray-600 hover:text-[#00A6F4] font-medium'
              }`}
            >
              Dịch vụ cho thuê xe
            </button>
          </div>
        </div>

        {/* Service Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Service Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <FaTruck className="text-blue-600 mr-3" />
              Đăng ký gửi hàng
            </h2>
            
            <form className="space-y-6">
              {/* Pickup Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Thông tin đón hàng</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ đón hàng *</label>
                    <div className="flex">
                      <FaMapMarkerAlt className="text-red-500 mt-3 mr-2" />
                      <input
                        type="text"
                        placeholder="Nhập địa chỉ đón hàng"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ngày đón *</label>
                      <div className="flex">
                        <FaCalendarAlt className="text-blue-500 mt-3 mr-2" />
                        <input
                          type="date"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Giờ đón *</label>
                      <input
                        type="time"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Thông tin giao hàng</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ giao hàng *</label>
                    <div className="flex">
                      <FaMapMarkerAlt className="text-green-500 mt-3 mr-2" />
                      <input
                        type="text"
                        placeholder="Nhập địa chỉ giao hàng"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ngày giao *</label>
                      <div className="flex">
                        <FaCalendarAlt className="text-green-500 mt-3 mr-2" />
                        <input
                          type="date"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Giờ giao *</label>
                      <input
                        type="time"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Package Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Thông tin hàng hóa</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả hàng hóa *</label>
                    <textarea
                      placeholder="Mô tả chi tiết hàng hóa cần gửi"
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Trọng lượng (kg) *</label>
                      <div className="flex">
                        <FaWeightHanging className="text-orange-500 mt-3 mr-2" />
                        <input
                          type="number"
                          placeholder="0.0"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kích thước (cm³) *</label>
                      <input
                        type="text"
                        placeholder="Dài x Rộng x Cao"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Thông tin liên hệ</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Họ tên người gửi *</label>
                    <input
                      type="text"
                      placeholder="Nhập họ tên"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại *</label>
                      <div className="flex">
                        <FaPhone className="text-blue-500 mt-3 mr-2" />
                        <input
                          type="tel"
                          placeholder="0123456789"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="flex">
                        <FaEnvelope className="text-blue-500 mt-3 mr-2" />
                        <input
                          type="email"
                          placeholder="email@example.com"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
              >
                Đăng ký gửi hàng
              </button>
            </form>
          </div>

          {/* Right Column - Service Info */}
          <div className="space-y-6">
            {/* Service Features */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Tại sao chọn dịch vụ gửi hàng của chúng tôi?</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-4">
                    <FaTruck className="text-blue-600 w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Giao hàng nhanh chóng</h3>
                    <p className="text-gray-600">Thời gian giao hàng từ 2-24 giờ tùy theo khoảng cách</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <FaBox className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Đóng gói an toàn</h3>
                    <p className="text-gray-600">Hàng hóa được đóng gói cẩn thận, đảm bảo an toàn</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-orange-100 p-2 rounded-lg mr-4">
                    <FaMoneyBillWave className="text-orange-600 w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Giá cả hợp lý</h3>
                    <p className="text-gray-600">Cước phí cạnh tranh, không phát sinh chi phí ẩn</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Bảng giá dịch vụ</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">Gửi hàng nội tỉnh</h3>
                    <p className="text-sm text-gray-600">Trong phạm vi tỉnh/thành phố</p>
                  </div>
                  <span className="text-lg font-bold text-blue-600">50.000₫ - 150.000₫</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">Gửi hàng liên tỉnh</h3>
                    <p className="text-sm text-gray-600">Giữa các tỉnh/thành phố</p>
                  </div>
                  <span className="text-lg font-bold text-blue-600">100.000₫ - 500.000₫</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">Gửi hàng toàn quốc</h3>
                    <p className="text-sm text-gray-600">Mọi tỉnh thành trên cả nước</p>
                  </div>
                  <span className="text-lg font-bold text-blue-600">200.000₫ - 1.000.000₫</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-blue-600 text-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Liên hệ hỗ trợ</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <FaPhone className="mr-3" />
                  <span>Hotline: 1900 6067</span>
                </div>
                <div className="flex items-center">
                  <FaEnvelope className="mr-3" />
                  <span>Email: guihang@thanhthien.com</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-3" />
                  <span>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
} 