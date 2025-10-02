'use client'

import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { FaMapMarkerAlt } from 'react-icons/fa';
import React from 'react';

export default function SelectSeatsPage() {
  const searchParams = useSearchParams();
  const vehicleType = searchParams.get('vehicleType') || '10-seat';

  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [pickupPoint, setPickupPoint] = useState('22:20 Văn Phòng Phạm Ngũ Lão');
  const [dropoffPoint, setDropoffPoint] = useState('06:05 (08/07) Bán kính 3km tính từ văn phòng 19 đường 13 khu đô thị Hà Quang 2');
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Giá vé cơ bản
  const basePrice = 350000; // 350.000₫

  // Tính tổng tiền
  const subtotal = selectedSeats.length * basePrice;
  const totalPrice = subtotal - appliedDiscount;

  // Xử lý áp dụng mã giảm giá
  const handleApplyDiscount = () => {
    if (discountCode.trim() === '') {
      alert('Vui lòng nhập mã giảm giá');
      return;
    }
    
    // Kiểm tra mã giảm giá
    if (discountCode.toLowerCase() === 'thanhthien123') {
      setAppliedDiscount(100000);
      setIsDiscountApplied(true);
      alert('Áp dụng mã giảm giá thành công!');
    } else {
      setAppliedDiscount(0);
      setIsDiscountApplied(false);
      alert('Mã giảm giá không hợp lệ');
    }
  };

  // Xử lý xóa mã giảm giá
  const handleRemoveDiscount = () => {
    setDiscountCode('');
    setAppliedDiscount(0);
    setIsDiscountApplied(false);
  };

  // Sơ đồ ghế động theo loại xe
  const seatLayout10 = [
    [0, 2, 0], // Row 1: 3 seats (driver, sold, empty)
    [0, 0],    // Row 2: 2 seats (empty, empty)
    [2, 0],    // Row 3: 2 seats (sold, empty)
    [0, 0, 0]  // Row 4: 3 seats (empty, empty, empty)
  ];
  const seatLayout7 = [
    [0, 0],     // Hàng đầu: 2 ghế
    [0, 0, 0], // Hàng 2: 3 ghế
    [0, 0]     // Hàng cuối: 2 ghế
  ];
  const [seats, setSeats] = useState(vehicleType === '7-seat' ? seatLayout7 : seatLayout10);

  // Nếu chuyển loại xe khi đã vào trang, cập nhật lại layout ghế
  React.useEffect(() => {
    setSeats(vehicleType === '7-seat' ? seatLayout7 : seatLayout10);
    setSelectedSeats([]);
  }, [vehicleType]);

  const handleSeatClick = (rowIndex: number, seatIndex: number) => {
    if (seats[rowIndex][seatIndex] === 2) return; // Can't select sold seats
    
    const newSeats = [...seats];
    if (seats[rowIndex][seatIndex] === 0) {
      newSeats[rowIndex][seatIndex] = 1;
      // Calculate seat number based on row structure
      let seatNumber = 1;
      for (let i = 0; i < rowIndex; i++) {
        seatNumber += seats[i].length;
      }
      seatNumber += seatIndex;
      setSelectedSeats([...selectedSeats, seatNumber]);
    } else {
      newSeats[rowIndex][seatIndex] = 0;
      // Calculate seat number to remove
      let seatNumber = 1;
      for (let i = 0; i < rowIndex; i++) {
        seatNumber += seats[i].length;
      }
      seatNumber += seatIndex;
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatNumber));
    }
    setSeats(newSeats);
  };

  const getSeatIcon = (seatType: number, rowIndex: number, seatIndex: number) => {
    // Ghế tài xế ở vị trí đầu tiên của hàng đầu tiên
    if (rowIndex === 0 && seatIndex === 0) {
      return (
        <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center relative shadow-xl hover:shadow-2xl transition-all duration-200">
          <img 
            src="/asset/image/ghế tài.png" 
            alt="Ghế tài xế" 
            className="w-14 h-14 object-contain"
          />
        </div>
      );
    }
    
    switch (seatType) {
      case 0: // Empty - ghế trống
        return (
          <div 
            onClick={() => handleSeatClick(rowIndex, seatIndex)}
            className="w-16 h-12 flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-200 shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-blue-300 bg-white rounded-lg"
          >
            <img 
              src="/asset/image/Ghế trống.png" 
              alt="Ghế trống" 
              className="w-full h-full object-contain"
            />
          </div>
        );
      case 1: // Selected - ghế đã chọn
        return (
          <div 
            onClick={() => handleSeatClick(rowIndex, seatIndex)}
            className="w-16 h-12 flex items-center justify-center cursor-pointer relative hover:scale-110 transition-all duration-200 shadow-xl border-2 border-green-400 bg-green-50 rounded-lg"
          >
            <img 
              src="/asset/image/icon ghế ngồi được chọn-Photoroom 1.png" 
              alt="Ghế đã chọn" 
              className="w-full h-full object-contain"
            />
          </div>
        );
      case 2: // Sold - ghế đã bán (sử dụng hình ảnh mới)
        return (
          <div className="w-16 h-12 flex items-center justify-center relative opacity-50">
            <img 
              src="/asset/image/Ghế đã bán.png" 
              alt="Ghế đã bán" 
              className="w-full h-full object-contain"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hiển thị loại xe đang chọn */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <div className="mb-4 text-right">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
            {vehicleType === '7-seat' ? 'Sơ đồ ghế: Xe 7 chỗ' : 'Sơ đồ ghế: Xe 10 chỗ'}
          </span>
        </div>
      </div>
      <Header />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title and Image */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">
              Đặt vé: Hồ Chí Minh – Nha Trang
            </h1>
            <p className="text-gray-700">Chọn chỗ mong muốn:</p>
          </div>
          <div className="w-64 h-40 rounded-lg overflow-hidden">
            <img
              src="/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg"
              alt="Nha Trang"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Seat Selection */}
          <div className="lg:col-span-2">
            {/* Legend and Seat Map - Side by Side */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
              <div className="flex gap-10">
                {/* Left - Legend */}
                <div className="w-1/3">
                  <h3 className="font-bold text-gray-800 mb-6 text-lg">Chú thích</h3>
                  <div className="space-y-4">
                    <div className="flex items-center bg-white rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow">
                      <div className="w-16 h-12 flex items-center justify-center mr-3">
                        <img 
                          src="/asset/image/Ghế trống.png" 
                          alt="Ghế trống" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Ghế trống</span>
                    </div>
                    <div className="flex items-center bg-white rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow">
                      <div className="w-16 h-12 flex items-center justify-center mr-3">
                        <img 
                          src="/asset/image/icon ghế ngồi được chọn-Photoroom 1.png" 
                          alt="Ghế đã chọn" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {selectedSeats.length > 0 ? 'Ghế đang chọn' : 'Ghế đang chọn'}
                      </span>
                    </div>
                    <div className="flex items-center bg-white rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow">
                      <div className="w-16 h-12 flex items-center justify-center mr-3">
                        <img 
                          src="/asset/image/Ghế đã bán.png" 
                          alt="Ghế đã bán" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Ghế đã bán</span>
                    </div>
                  </div>
                </div>

                {/* Right - Seat Map with Seat Counter */}
                <div className="flex-1 relative">
                  {/* Seat Counter - Top Right */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full px-4 py-2 shadow-lg z-10">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">Ghế đã chọn:</span>
                      <span className="text-lg font-bold">{selectedSeats.length}</span>
                      {selectedSeats.length > 0 && (
                        <span className="text-xs bg-white text-blue-600 px-2 py-1 rounded-full font-medium">
                          {selectedSeats.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 shadow-inner border border-gray-300">
                    <div className="flex flex-col items-center space-y-6">
                      {/* Passenger Seats - Variable columns per row */}
                      <div className="flex flex-col space-y-6">
                        {seats.map((row, rowIndex) => (
                          <div
                            key={rowIndex}
                            className={`grid gap-6 ${
                              row.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                            }`}
                          >
                            {row.map((seat, seatIndex) => (
                              <div
                                key={`${rowIndex}-${seatIndex}`}
                                className="flex items-center justify-center"
                              >
                                {getSeatIcon(seat, rowIndex, seatIndex)}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pickup and Dropoff Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/* Pickup Point */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Điểm đón</h3>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Tìm trong danh sách"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-3">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sắp xếp theo Sớm nhất</option>
                  </select>
                </div>
                <div className="mb-3">
                  <a href="#" className="text-blue-600 text-sm hover:underline">Nhập địa chỉ của bạn</a>
                </div>
                <div className="space-y-2">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="radio"
                      name="pickup"
                      checked={pickupPoint === '22:20 Văn Phòng Phạm Ngũ Lão'}
                      onChange={() => setPickupPoint('22:20 Văn Phòng Phạm Ngũ Lão')}
                      className="mt-1 mr-3 text-blue-600"
                    />
                    <div>
                      <div className="font-medium text-gray-800">22:20 Văn Phòng Phạm Ngũ Lão</div>
                      <div className="text-sm text-gray-600">229 Phạm Ngũ Lão, Phường Phạm Ngũ Lão, Quận 1, Hồ Chí Minh</div>
                      <a href="#" className="text-blue-600 text-sm hover:underline">Bản đồ</a>
                    </div>
                  </label>
                </div>
              </div>

              {/* Dropoff Point */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Điểm trả</h3>
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Tìm trong danh sách"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-3">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sắp xếp theo Sớm nhất</option>
                  </select>
                </div>
                <div className="mb-3">
                  <a href="#" className="text-blue-600 text-sm hover:underline">Nhập địa chỉ của bạn</a>
                </div>
                <div className="space-y-2">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="radio"
                      name="dropoff"
                      checked={dropoffPoint === '06:05 (08/07) Bán kính 3km tính từ văn phòng 19 đường 13 khu đô thị Hà Quang 2'}
                      onChange={() => setDropoffPoint('06:05 (08/07) Bán kính 3km tính từ văn phòng 19 đường 13 khu đô thị Hà Quang 2')}
                      className="mt-1 mr-3 text-blue-600"
                    />
                    <div>
                      <div className="font-medium text-gray-800">06:05 (08/07) Bán kính 3km tính từ văn phòng 19 đường 13 khu đô thị Hà Quang 2</div>
                      <div className="text-sm text-gray-600">Phường Phước Hải, Nha Trang, Khánh Hòa</div>
                      <a href="#" className="text-blue-600 text-sm hover:underline">Bản đồ</a>
                    </div>
                  </label>
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="radio"
                      name="dropoff"
                      checked={dropoffPoint === '06:20 (08/07) Văn Phòng Nha Trang'}
                      onChange={() => setDropoffPoint('06:20 (08/07) Văn Phòng Nha Trang')}
                      className="mt-1 mr-3 text-blue-600"
                    />
                    <div>
                      <div className="font-medium text-gray-800">06:20 (08/07) Văn Phòng Nha Trang</div>
                      <div className="text-sm text-gray-600">STH 35a- 24 Đường Tố Hữu, Phường Phước Hải, Nha Trang, Khánh Hòa</div>
                      <a href="#" className="text-blue-600 text-sm hover:underline">Bản đồ</a>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Personal Info and Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              {/* Booking Information */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Thông tin đặt vé</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tuyến đường:</span>
                    <span className="font-medium">Hồ Chí Minh - Nha Trang</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ngày đi:</span>
                    <span className="font-medium">07/07/2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Giờ đi:</span>
                    <span className="font-medium">22:20</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Giờ đến:</span>
                    <span className="font-medium">06:05 (08/07/2025)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Loại xe:</span>
                    <span className="font-medium">Limousine 10 chỗ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nhà xe:</span>
                    <span className="font-medium">Thanh Thiện</span>
                  </div>
                </div>
              </div>

              {/* Ticket Summary */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Tóm tắt vé</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Số ghế:</span>
                    <span className="font-medium">{selectedSeats.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vị trí ghế:</span>
                    <span className="font-medium">{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Chưa chọn ghế'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Giá vé:</span>
                    <span className="font-medium">{basePrice.toLocaleString('vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Số lượng:</span>
                    <span className="font-medium">x {selectedSeats.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tạm tính:</span>
                    <span className="font-medium">{subtotal.toLocaleString('vi-VN')}₫</span>
                  </div>

                  {/* Mã giảm giá */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 font-medium">Mã giảm giá</span>
                      {isDiscountApplied && (
                        <button 
                          onClick={handleRemoveDiscount}
                          className="text-red-500 text-xs hover:text-red-700"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                    {!isDiscountApplied ? (
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="Nhập mã giảm giá"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        <button
                          onClick={handleApplyDiscount}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          Áp dụng
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center">
                          <span className="text-green-600 text-sm font-medium">ThanhThien123</span>
                          <span className="ml-2 text-green-500 text-xs">✓ Đã áp dụng</span>
                        </div>
                        <span className="text-green-600 font-medium">-100.000₫</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Giảm giá:</span>
                      <span className="font-medium text-green-600">-{appliedDiscount.toLocaleString('vi-VN')}₫</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Tổng tiền:</span>
                      <span className="text-red-600">{totalPrice.toLocaleString('vi-VN')}₫</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Information */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Thông tin khách hàng</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên *</label>
                    <input
                      type="text"
                      defaultValue="Đặng Mai Trung Nhật"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                    <input
                      type="tel"
                      defaultValue="0789872405"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      defaultValue="trungnhat1509@gmail.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="mb-6">
                <h3 className="font-semibold text-blue-600 mb-4 text-lg">ĐIỀU KHOẢN & LƯU Ý</h3>
                <div className="space-y-3 text-sm text-gray-700 mb-4">
                  <div>
                    <p className="mb-2">
                      <span className="text-blue-600 font-medium">(*)</span> Quý khách vui lòng có mặt tại bến xe ít nhất 30 phút trước giờ khởi hành. Mang theo xác nhận thanh toán có mã vé từ Thanh Thiện Bus Lines. Hotline hỗ trợ: <span className="font-medium">1900 6067</span>
                    </p>
                  </div>
                  <div>
                    <p>
                      <span className="text-blue-600 font-medium">(*)</span> Quý khách cần chuyển xe vui lòng liên hệ hotline chuyển xe <span className="font-medium">1900 6918</span> trước khi đặt vé. Không hỗ trợ chuyển xe tại các điểm không thể tiếp cận.
                    </p>
                  </div>
                </div>
                
                {/* Terms Acceptance */}
                <div className="pt-4 border-t border-gray-200">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-1 mr-3 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">
                      Tôi đã đọc và đồng ý với <span className="text-blue-600 underline hover:text-blue-700">điều khoản sử dụng</span> và <span className="text-blue-600 underline hover:text-blue-700">chính sách bảo mật</span> của nhà xe
                    </span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  Hủy
                </button>
                <button
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${
                    acceptedTerms && selectedSeats.length > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!acceptedTerms || selectedSeats.length === 0}
                >
                  Xác nhận đặt vé
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
} 