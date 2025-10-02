'use client'

import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import SearchForm from '../../components/home/SearchForm';
import Banner from '../../components/home/Banner';
import TripDetailModal from '../../components/trip/TripDetailModal';
import { 
  FaWifi, 
  FaMusic, 
  FaSnowflake, 
  FaFan, 
  FaCoffee,
  FaWater,
  FaToilet,
  FaBaby,
  FaWheelchair,
  FaWifi as FaWifiIcon
} from 'react-icons/fa';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FindTicketPage() {
  const [seatCount, setSeatCount] = useState(1);
  const [openTripIndex, setOpenTripIndex] = useState<number | null>(null);
  const router = useRouter();

  // Dữ liệu chuyến xe
  const tripData = [
    {
      id: 1,
      route: 'Đà Nẵng - Núi Thành',
      departureTime: '06:00',
      arrivalTime: '18:00',
      duration: '12h 0m',
      price: '345.000₫',
      availableSeats: '20 ghế',
      vehicleType: 'Xe Limosine - 10 chỗ',
      vehiclePlate: '49A1-14124',
      image: '/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg',
      isHot: true
    },
    {
      id: 2,
      route: 'Đà Nẵng - Núi Thành',
      departureTime: '08:30',
      arrivalTime: '20:30',
      duration: '12h 0m',
      price: '320.000₫',
      availableSeats: '15 ghế',
      vehicleType: 'Xe Isuzu - 7 chỗ',
      vehiclePlate: '49A1-14125',
      image: '/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg',
      isHot: false
    },
    {
      id: 3,
      route: 'Đà Nẵng - Núi Thành',
      departureTime: '14:00',
      arrivalTime: '02:00',
      duration: '12h 0m',
      price: '355.000₫',
      availableSeats: '18 ghế',
      vehicleType: 'Xe Limosine - 10 chỗ',
      vehiclePlate: '49A1-14126',
      image: '/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg',
      isHot: false
    }
  ];

  const handleSeatIncrement = () => {
    setSeatCount(prev => prev + 1);
  };

  const handleSeatDecrement = () => {
    setSeatCount(prev => Math.max(0, prev - 1));
  };

  // Thay thế hàm handleSelectTrip để nhận vehicleType
  const handleSelectTrip = (vehicleType: string) => {
    const typeParam = vehicleType.includes('7') ? '7-seat' : '10-seat';
    router.push(`/select-seats?vehicleType=${typeParam}`);
  };

  const handleViewDetails = (tripIndex: number) => {
    setOpenTripIndex(openTripIndex === tripIndex ? null : tripIndex);
  };

  const handleCloseModal = () => {
    setOpenTripIndex(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Banner Section */}
      <Banner />
      
      {/* Main Content with Centered Layout */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Form - Using the same SearchForm component as home page with adjusted positioning */}
        <div className="mb-12">
          <SearchForm />
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-800">Bộ lọc tìm kiếm</h3>
                <button className="text-[#00A6F4] text-sm hover:underline">Xóa lọc</button>
              </div>
              
              {/* Sort Section */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Sắp xếp</h4>
                <div className="space-y-2">
                  {[
                    { id: 'default', label: 'Mặc định', checked: true },
                    { id: 'earliest', label: 'Giờ đi sớm nhất' },
                    { id: 'latest', label: 'Giờ đi muộn nhất' },
                    { id: 'rating', label: 'Đánh giá cao nhất' },
                    { id: 'price-asc', label: 'Giá tăng dần' },
                    { id: 'price-desc', label: 'Giá giảm dần' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="sort"
                        defaultChecked={option.checked}
                        className="mr-2 text-[#00A6F4]"
                      />
                      <span className="text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter Section */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Lọc</h4>
                
                {/* Departure Time */}
                <div className="mb-4">
                  <h5 className="font-medium text-gray-700 mb-2">Giờ đi</h5>
                  <div className="space-y-1">
                    {[
                      { label: 'Sáng sớm (0)', time: '00:00-06:00' },
                      { label: 'Buổi sáng (14)', time: '06:01-12:00' },
                      { label: 'Buổi chiều (49)', time: '12:01-18:00' },
                      { label: 'Buổi tối (50)', time: '18:01-00:00' }
                    ].map((item, index) => (
                      <label key={index} className="flex items-center justify-between cursor-pointer p-2 rounded-lg border border-gray-200 hover:border-[#00A6F4] hover:bg-[#f0f9ff] transition-colors">
                        <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-medium">{item.time}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Vehicle Type */}
                <div className="mb-4">
                  <h5 className="font-medium text-gray-700 mb-2">Loại xe</h5>
                  <div className="space-y-1">
                    {['Xe Limosine - 10C', 'Xe Isuzu - 7C'].map((type) => (
                      <label key={type} className="flex items-center cursor-pointer">
                        <input type="checkbox" className="mr-2 text-[#00A6F4]" />
                        <span className="text-sm text-gray-600">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Seat Position */}
                <div>
                  <h5 className="font-medium text-gray-700 mb-2">Vị trí ghế</h5>
                  <div className="mb-3">
                    <label className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Số ghế trống</span>
                      <div className="flex items-center border rounded">
                        <button 
                          onClick={handleSeatDecrement}
                          disabled={seatCount === 0}
                          className={`px-2 py-1 text-gray-500 hover:bg-gray-100 transition-colors ${
                            seatCount === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:text-gray-700'
                          }`}
                        >
                          -
                        </button>
                        <span className="w-12 text-center text-sm font-medium">{seatCount}</span>
                        <button 
                          onClick={handleSeatIncrement}
                          className="px-2 py-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </label>
                  </div>
                  <div className="space-y-1">
                    {['Hàng ghế đầu', 'Hàng ghế giữa', 'Hàng ghế cuối'].map((position) => (
                      <label key={position} className="flex items-center cursor-pointer">
                        <input type="checkbox" className="mr-2 text-[#00A6F4]" />
                        <span className="text-sm text-gray-600">{position}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Main Content - Trip Results */}
          <div className="lg:w-3/4">
            {/* Date Tabs */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex justify-center space-x-1">
                {[
                  { date: 'T7 12/7/2025', selected: true },
                  { date: 'CN 13/7/2025' },
                  { date: 'T2 14/7/2025' },
                  { date: 'T3 15/7/2025' },
                  { date: 'T4 16/7/2025' },
                  { date: 'T5 17/7/2025' }
                ].map((tab) => (
                  <button
                    key={tab.date}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      tab.selected
                        ? 'bg-[#00A6F4] text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {tab.date}
                  </button>
                ))}
              </div>
            </div>

            {/* Trip Cards */}
            <div className="space-y-4">
              {tripData.map((trip, index) => (
                <div key={trip.id} className={`bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300 ${
                  openTripIndex === index 
                    ? 'shadow-2xl border-2 border-blue-200 ring-4 ring-blue-100' 
                    : 'border border-gray-200 hover:shadow-md'
                }`}>
                  <div className="flex flex-col lg:flex-row">
                    {/* Left - Square Image Frame */}
                    <div className="lg:w-1/4 p-4">
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm">
                        <img
                          src={trip.image}
                          alt={trip.route}
                          className="w-full h-full object-cover"
                        />
                        {/* Optional overlay or badge */}
                        {trip.isHot && (
                          <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                            HOT
                          </div>
                        )}
                        {/* Vehicle type badge */}
                        <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                          {trip.vehicleType.includes('10') ? '10 chỗ' : '7 chỗ'}
                        </div>
                      </div>
                    </div>

                    {/* Right - Content */}
                    <div className="lg:w-3/4 p-6">
                      <div className="flex flex-col h-full justify-between">
                        <div className="flex-1">
                          {/* Route Title */}
                          <h3 className="text-xl font-bold text-gray-800 mb-3">
                            {trip.route}
                          </h3>
                          
                          {/* Time and Price Row */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                              <svg className="w-4 h-4 text-gray-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              <span className="text-lg font-medium text-gray-700">{trip.departureTime}</span>
                              <span className="text-sm text-gray-500 mx-2">{trip.duration}</span>
                              <div className="flex items-center mx-2">
                                <div className="w-8 h-px bg-gray-300"></div>
                                <svg className="w-3 h-3 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                <div className="w-8 h-px bg-gray-300"></div>
                              </div>
                              <svg className="w-4 h-4 text-gray-400 ml-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              <span className="text-lg font-medium text-gray-700">{trip.arrivalTime}</span>
                            </div>
                            <div className="text-2xl font-bold text-red-600">
                              Từ {trip.price}
                            </div>
                          </div>

                          {/* Service Description and Availability Row */}
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-[#00A6F4] font-medium">
                              Đón trả tận nơi | Phục vụ tận tình
                            </p>
                            <p className="text-sm text-gray-700">
                              Chỗ trống: <span className="text-green-600 font-medium">{trip.availableSeats}</span>
                            </p>
                          </div>

                          {/* Vehicle Type Info */}
                          <div className="mb-3">
                            <p className="text-sm text-gray-600">
                              <span className="font-medium">Loại xe:</span> {trip.vehicleType}
                            </p>
                          </div>

                          {/* Amenities and Actions Row */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <span className="text-sm text-gray-700 mr-2">Các tiện ích:</span>
                              <div className="flex space-x-2">
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Wi-Fi miễn phí">
                                  <FaWifi className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Điều hòa">
                                  <FaSnowflake className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Nhạc giải trí">
                                  <FaMusic className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Thông gió">
                                  <FaFan className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Nước uống">
                                  <FaWater className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Nhà vệ sinh">
                                  <FaToilet className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Ghế trẻ em">
                                  <FaBaby className="w-4 h-4 text-gray-500" />
                                </div>
                                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center" title="Ghế xe lăn">
                                  <FaWheelchair className="w-4 h-4 text-gray-500" />
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <button 
                                onClick={() => handleViewDetails(index)}
                                className="text-[#00A6F4] underline hover:text-[#0095e0] transition-colors font-medium text-sm flex items-center space-x-1"
                              >
                                <span>Xem chi tiết</span>
                                <svg 
                                  className={`w-4 h-4 transition-transform duration-200 ${
                                    openTripIndex === index ? 'rotate-180' : 'rotate-0'
                                  }`} 
                                  fill="currentColor" 
                                  viewBox="0 0 20 20"
                                >
                                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                              </button>
                              <button 
                                onClick={() => handleSelectTrip(trip.vehicleType)}
                                className="px-4 py-2 bg-[#00A6F4] text-white rounded-lg hover:bg-[#0095e0] transition-colors font-medium text-sm"
                              >
                                Chọn Chuyến
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trip Detail Dropdown - Inside the same card */}
                  {openTripIndex === index && (
                    <div className="border-t border-gray-200 bg-gray-50">
                      <TripDetailModal 
                        isOpen={openTripIndex === index}
                        onClose={handleCloseModal}
                        tripData={{
                          route: trip.route,
                          date: 'Thứ Bảy, 12/07 23:00 - 06:30',
                          time: 'VP Đà Nẵng - VP Núi Thành',
                          vehiclePlate: trip.vehiclePlate,
                          vehicleType: trip.vehicleType,
                          price: trip.price,
                          availableSeats: trip.availableSeats
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
} 