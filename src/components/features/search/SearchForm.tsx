'use client'

import { FaLocationArrow, FaExchangeAlt, FaMapMarkerAlt, FaCalendarAlt, FaPlus } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { useState, useRef } from 'react';

export default function SearchForm() {
  const router = useRouter();
  const dateInputRef = useRef<HTMLInputElement>(null);
  const returnDateInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    departure: '',
    destination: '',
    departureDate: '',
    returnDate: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Có thể thêm validation ở đây
    router.push('/findticket');
  };

  const swapLocations = () => {
    setFormData(prev => ({
      ...prev,
      departure: prev.destination,
      destination: prev.departure
    }));
  };

  const handleDateClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  const handleReturnDateClick = () => {
    if (returnDateInputRef.current) {
      returnDateInputRef.current.showPicker();
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  };

  return (
    <div className="w-full flex justify-center items-center mt-[-50px] mb-8 z-20 relative px-4">
      <div className="flex flex-col lg:flex-row w-full max-w-[1200px] gap-4">
        {/* Group input */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row flex-1 min-w-0 items-stretch bg-white rounded-2xl shadow-lg border border-gray-300 overflow-hidden">
          {/* Điểm đi */}
          <div className="flex items-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-lg sm:text-xl lg:text-2xl min-w-[180px] sm:min-w-[200px] lg:min-w-[220px] bg-white">
            <FaLocationArrow className="text-sky-500 mr-2 sm:mr-3 lg:mr-4 text-xl sm:text-2xl lg:text-3xl flex-shrink-0" />
            <div className="flex-1 min-w-0">
              {formData.departure ? (
                <div className="flex flex-col">
                  <div className="text-gray-500 text-xs mb-1">Điểm đi</div>
                  <input
                    type="text"
                    placeholder="Chọn điểm đi"
                    value={formData.departure}
                    onChange={(e) => handleInputChange('departure', e.target.value)}
                    className="w-full text-gray-900 font-semibold text-sm sm:text-base lg:text-lg bg-transparent border-none outline-none placeholder-gray-500"
                  />
                </div>
              ) : (
                <input
                  type="text"
                  placeholder="Chọn điểm đi"
                  value={formData.departure}
                  onChange={(e) => handleInputChange('departure', e.target.value)}
                  className="w-full text-gray-900 font-semibold text-sm sm:text-base lg:text-lg bg-transparent border-none outline-none placeholder-gray-500"
                />
              )}
            </div>
          </div>
          
          {/* Icon đối chiếu - có thể click để đổi vị trí */}
          <div 
            className="flex items-center px-3 sm:px-4 lg:px-6 border-l border-gray-200 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={swapLocations}
            title="Đổi vị trí"
          >
            <FaExchangeAlt className="text-gray-400 text-xl sm:text-2xl lg:text-3xl hover:text-sky-500 transition-colors" />
          </div>
          
          {/* Điểm đến */}
          <div className="flex items-center px-4 sm:px-6 lg:px-6 py-4 sm:py-6 border-l border-gray-200 min-w-[180px] sm:min-w-[200px] lg:min-w-[220px] bg-white">
            <FaMapMarkerAlt className="text-red-500 mr-2 sm:mr-3 lg:mr-4 text-xl sm:text-2xl lg:text-3xl flex-shrink-0" />
            <div className="flex-1 min-w-0">
              {formData.destination ? (
                <div className="flex flex-col">
                  <div className="text-gray-500 text-xs mb-1">Điểm đến</div>
                  <input
                    type="text"
                    placeholder="Chọn điểm đến"
                    value={formData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    className="w-full text-gray-900 font-semibold text-sm sm:text-base lg:text-lg bg-transparent border-none outline-none placeholder-gray-500"
                  />
                </div>
              ) : (
                <input
                  type="text"
                  placeholder="Chọn điểm đến"
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                  className="w-full text-gray-900 font-semibold text-sm sm:text-base lg:text-lg bg-transparent border-none outline-none placeholder-gray-500"
                />
              )}
            </div>
          </div>
          
          {/* Ngày đi - ẩn trên mobile */}
          <div 
            className="hidden sm:flex items-center px-4 sm:px-6 lg:px-2 py-4 sm:py-6 border-l border-gray-200 min-w-[160px] sm:min-w-[180px] lg:min-w-[200px] bg-white cursor-pointer hover:bg-gray-50 transition-colors relative"
            onClick={handleDateClick}
          >
            <div className="flex items-center justify-center w-full">
              <FaCalendarAlt className="text-sky-500 mr-2 sm:mr-3 lg:mr-4 text-xl sm:text-2xl lg:text-3xl flex-shrink-0" />
              {formData.departureDate ? (
                // Hiển thị label và ngày khi đã chọn
                <div className="flex flex-col">
                  <div className="text-gray-500 text-xs mb-1">Ngày đi</div>
                  <div className="text-gray-900 font-semibold text-sm sm:text-base lg:text-lg">
                    {formatDate(formData.departureDate)}
                  </div>
                </div>
              ) : (
                // Hiển thị placeholder khi chưa chọn
                <div className="text-gray-500 font-semibold text-sm sm:text-base lg:text-lg">
                  Ngày đi
                </div>
              )}
            </div>
            <input
              ref={dateInputRef}
              type="date"
              value={formData.departureDate}
              onChange={(e) => handleInputChange('departureDate', e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          {/* Thêm ngày về - ẩn trên mobile */}
          <div 
            className="hidden lg:flex items-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-l border-gray-200 min-w-[180px] sm:min-w-[200px] lg:min-w-[220px] bg-white cursor-pointer hover:bg-gray-50 transition-colors relative"
            onClick={handleReturnDateClick}
          >
            {!formData.returnDate ? (
              // Hiển thị button "Thêm ngày về" khi chưa chọn ngày
              <div className="flex items-center justify-center w-full">
                <FaPlus className="text-sky-500 mr-2 sm:mr-3 lg:mr-4 text-xl sm:text-2xl lg:text-3xl flex-shrink-0" />
                <div className="text-sky-500 font-semibold text-sm sm:text-base lg:text-lg whitespace-nowrap">
                  Thêm ngày về
                </div>
              </div>
            ) : (
              // Hiển thị ngày đã chọn với layout mới
              <div className="flex items-center justify-center w-full pointer-events-auto">
                <FaCalendarAlt className="text-sky-500 mr-2 sm:mr-3 lg:mr-4 text-xl sm:text-2xl lg:text-3xl flex-shrink-0" />
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <div className="text-gray-500 text-xs mb-1">Ngày về</div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInputChange('returnDate', '');
                      }}
                      className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors duration-200 pointer-events-auto"
                    >
                      <span className="text-white text-xs font-medium leading-none">×</span>
                    </button>
                  </div>
                  <div className="text-gray-900 font-semibold text-sm sm:text-base lg:text-lg">
                    {formatDate(formData.returnDate)}
                  </div>
                </div>
              </div>
            )}
            <input
              ref={returnDateInputRef}
              type="date"
              value={formData.returnDate}
              onChange={(e) => handleInputChange('returnDate', e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer pointer-events-none"
              min={formData.departureDate || new Date().toISOString().split('T')[0]}
            />
          </div>
        </form>
        
        {/* Nút Tìm Chuyến */}
        <button
          onClick={handleSearch}
          type="button"
          className="px-6 sm:px-8 lg:px-12 flex items-center justify-center bg-sky-500 hover:bg-sky-600 text-white font-bold text-lg sm:text-xl lg:text-2xl rounded-2xl shadow h-[60px] sm:h-[68px] lg:h-[76px] min-w-[120px] sm:min-w-[160px] lg:min-w-[220px] transition-colors"
        >
          Tìm Chuyến
        </button>
      </div>
    </div>
  );
}
