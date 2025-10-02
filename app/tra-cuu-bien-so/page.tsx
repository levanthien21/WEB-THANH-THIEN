"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

interface Vehicle {
  id: string;
  licensePlate: string;
  route: string;
  departureTime: string;
  arrivalTime: string;
  status: string;
}

export default function LicensePlateLookupPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('bien-so');
  const [licensePlate, setLicensePlate] = useState('');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    switch(tabId) {
      case 've-xe':
        router.push('/tra-cuu-ve-xe');
        break;
      case 'hang-hoa':
        router.push('/tra-cuu-hang-hoa');
        break;
      default:
        // Stay on current page for 'bien-so'
        break;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Ở đây sẽ gọi API để tra cứu biển số xe
    console.log('Tra cứu biển số xe:', licensePlate);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tra cứu biển số xe</h1>
            <p className="text-xl text-gray-600">Tra cứu thông tin xe của bạn một cách nhanh chóng và dễ dàng</p>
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
                  <label htmlFor="licensePlate" className="block text-sm font-medium text-gray-700 mb-2">
                    Biển số xe
                  </label>
                  <input
                    type="text"
                    id="licensePlate"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A6F4] focus:border-transparent"
                    placeholder="Nhập biển số xe (VD: 51A-12345)"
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin xe</h3>
              
              {vehicles.length > 0 ? (
                <div className="space-y-4">
                  {vehicles.map((vehicle) => (
                    <div key={vehicle.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="text-lg font-semibold text-gray-800 mb-1">
                            Biển số: {vehicle.licensePlate}
                          </div>
                          <div className="text-gray-600 mb-1">
                            Tuyến đường: {vehicle.route}
                          </div>
                          <div className="text-gray-600">
                            Giờ khởi hành: {vehicle.departureTime}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-gray-600 mb-1">
                            Giờ đến: {vehicle.arrivalTime}
                          </div>
                          <div className="text-gray-600 mb-2">
                            Trạng thái: {vehicle.status}
                          </div>
                          <Link 
                            href={`/chi-tiet-xe/${vehicle.id}`}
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
                  Nhập biển số xe để tra cứu thông tin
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