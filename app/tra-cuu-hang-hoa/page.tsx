"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

interface Goods {
  id: string;
  trackingNumber: string;
  status: string;
  origin: string;
  destination: string;
  date: string;
}

export default function GoodsLookupPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('hang-hoa');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [goods, setGoods] = useState<Goods[]>([]);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    switch(tabId) {
      case 've-xe':
        router.push('/tra-cuu-ve-xe');
        break;
      case 'bien-so':
        router.push('/tra-cuu-bien-so');
        break;
      default:
        // Stay on current page for 'hang-hoa'
        break;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Ở đây sẽ gọi API để tra cứu hàng hóa
    console.log('Tra cứu hàng hóa cho mã:', trackingNumber);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tra cứu hàng hóa</h1>
            <p className="text-xl text-gray-600">Tra cứu thông tin hàng hóa của bạn một cách nhanh chóng và dễ dàng</p>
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
                  <label htmlFor="trackingNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Mã vận đơn
                  </label>
                  <input
                    type="text"
                    id="trackingNumber"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A6F4] focus:border-transparent"
                    placeholder="Nhập mã vận đơn hàng hóa"
                    required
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

          {/* Results Section */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin hàng hóa</h3>
              
              {goods.length > 0 ? (
                <div className="space-y-4">
                  {goods.map((item) => (
                    <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="text-lg font-semibold text-gray-800 mb-1">
                            Mã vận đơn: {item.trackingNumber}
                          </div>
                          <div className="text-gray-600 mb-1">
                            Trạng thái: {item.status}
                          </div>
                          <div className="text-gray-600">
                            {item.origin} → {item.destination}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-gray-600 mb-2">
                            Ngày: {item.date}
                          </div>
                          <Link 
                            href={`/chi-tiet-hang-hoa/${item.id}`}
                            className="text-[#00A6F4] hover:text-[#0095e0] font-medium"
                          >
                            Xem chi tiết
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Nhập mã vận đơn để tra cứu thông tin hàng hóa
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
} 