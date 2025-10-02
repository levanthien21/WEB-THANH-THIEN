import Image from 'next/image';

export default function PopularRoutes() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Các tuyến phổ biến</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Generate 4 identical cards */}
          {[1, 2, 3, 4].map((index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100">
              {/* Top Section - Image */}
              <div className="relative h-44">
                <Image
                  src="/asset/image/477433387_1135914748180735_7278052284199830724_n.jpg"
                  alt="Cầu Vàng Đà Nẵng"
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Content Section */}
              <div className="p-4">
                {/* Vehicle Type & Status Tags */}
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-gray-200 text-black px-3 py-1 rounded-md text-sm font-medium">
                    Limosine 10 chỗ
                  </span>
                  <span className="bg-[#00A6F4] text-white px-3 py-1 rounded-md text-sm font-medium">
                    VIP
                  </span>
                </div>
                
                {/* Route Selection */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-4 h-4 border-2 border-[#00A6F4] rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#00A6F4] rounded-full"></div>
                      </div>
                      <label className="ml-3 text-base font-medium text-gray-800">Đà Nẵng</label>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-8 text-gray-400 -ml-1" fill="currentColor" viewBox="0 0 12 24">
                          <path d="M6 2L2 6h8L6 2z"/>
                          <path d="M6 6v16" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                        <svg className="w-4 h-8 text-gray-400 -ml-4" fill="currentColor" viewBox="0 0 12 24">
                          <path d="M6 22L2 18h8L6 22z"/>
                          <path d="M6 2v16" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                      </div>
                      <button className="bg-[#00A6F4] text-white px-4 py-2 rounded-lg hover:bg-[#0095e0] transition-colors text-sm font-medium">
                        Đặt vé
                      </button>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-[#00A6F4] rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <label className="ml-3 text-base font-medium text-gray-800">Hà Nội</label>
                    </div>
                  </div>
                </div>
                
                {/* Separator */}
                <div className="border-t-2 border-dashed border-gray-300 mb-4"></div>
                
                {/* Travel Metrics */}
                <div className="flex justify-between items-center text-sm text-black">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span>123km</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span>12h</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                    <span>$123.000₫</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
