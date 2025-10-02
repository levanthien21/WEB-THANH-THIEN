"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

export default function TraCuuVeXe() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('ve-xe');
  const [searchData, setSearchData] = useState({
    ticketCode: '',
    phoneNumber: ''
  });

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    switch(tabId) {
      case 'hang-hoa':
        router.push('/tra-cuu-hang-hoa');
        break;
      case 'bien-so':
        router.push('/tra-cuu-bien-so');
        break;
      default:
        // Stay on current page for 've-xe'
        break;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Searching for:', searchData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tra cứu vé xe</h1>
            <p className="text-xl text-gray-600">Tra cứu thông tin vé xe của bạn một cách nhanh chóng và dễ dàng</p>
          </div>

          {/* Tab Navigation */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => handleTabClick('ve-xe')}
                className={`flex-1 py-4 px-6 text-center border-b-2 ${
                  activeTab === 've-xe'
                    ? 'border-[#00A6F4] text-[#00A6F4] font-medium'
                    : 'text-gray-600 hover:text-[#00A6F4] font-medium'
                }`}
              >
                Tra cứu vé xe
              </button>
              <button
                onClick={() => handleTabClick('hang-hoa')}
                className={`flex-1 py-4 px-6 text-center border-b-2 ${
                  activeTab === 'hang-hoa'
                    ? 'border-[#00A6F4] text-[#00A6F4] font-medium'
                    : 'text-gray-600 hover:text-[#00A6F4] font-medium'
                }`}
              >
                Tra cứu hàng hóa
              </button>
              <button
                onClick={() => handleTabClick('bien-so')}
                className={`flex-1 py-4 px-6 text-center border-b-2 ${
                  activeTab === 'bien-so'
                    ? 'border-[#00A6F4] text-[#00A6F4] font-medium'
                    : 'text-gray-600 hover:text-[#00A6F4] font-medium'
                }`}
              >
                Tra cứu biển số xe
              </button>
            </div>
          </div>

          {/* Search Form */}
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6">
              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label htmlFor="ticketCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Mã vé xe
                  </label>
                  <input
                    type="text"
                    id="ticketCode"
                    value={searchData.ticketCode}
                    onChange={(e) => setSearchData({ ...searchData, ticketCode: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A6F4] focus:border-transparent"
                    placeholder="Nhập mã vé xe của bạn"
                  />
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    value={searchData.phoneNumber}
                    onChange={(e) => setSearchData({ ...searchData, phoneNumber: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A6F4] focus:border-transparent"
                    placeholder="Nhập số điện thoại đặt vé"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-[#00A6F4] text-white font-medium rounded-lg hover:bg-[#0095e0] transition-colors"
                >
                  Tra cứu
                </button>
              </form>
            </div>
          </div>

          {/* Instructions */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hướng dẫn tra cứu</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-[#00A6F4] mr-2">•</span>
                  Nhập mã vé xe được cung cấp khi đặt vé
                </li>
                <li className="flex items-start">
                  <span className="text-[#00A6F4] mr-2">•</span>
                  Hoặc nhập số điện thoại đã sử dụng để đặt vé
                </li>
                <li className="flex items-start">
                  <span className="text-[#00A6F4] mr-2">•</span>
                  Hệ thống sẽ hiển thị thông tin chi tiết về chuyến xe của bạn
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
} 