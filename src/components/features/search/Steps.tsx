import Image from 'next/image';

export default function Steps() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Main Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#00A6F4] mb-4">Dễ Dàng Đặt Vé</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Bạn có thể dễ dàng sử dụng dịch vụ của chúng tôi chỉ với vài thao tác!
          </p>
        </div>

        {/* Steps Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Step 1: Choose Time */}
          <div className="flex flex-col items-center text-center max-w-xs">
            <div className="w-16 h-16 bg-[#00A6F4] rounded-lg flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#00A6F4] mb-2">Chọn thời gian</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tùy chọn lịch trình của bạn bằng cách chọn thời gian điểm xuất phát.
            </p>
          </div>

          {/* Connector Line */}
          <div className="hidden md:block">
            <svg className="w-12 h-8 text-gray-400" fill="currentColor" viewBox="0 0 48 16">
              <path d="M0 8c8 0 8-6 16-6s8 6 16 6 8-6 16-6 8 6 16 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Step 2: Choose Destination */}
          <div className="flex flex-col items-center text-center max-w-xs">
            <div className="w-16 h-16 bg-[#00A6F4] rounded-lg flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#00A6F4] mb-2">Chọn điểm đến</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Khám phá các địa điểm hấp dẫn và đa dạng, chọn điểm đến mà bạn muốn khám phá.
            </p>
          </div>

          {/* Connector Line */}
          <div className="hidden md:block">
            <svg className="w-12 h-8 text-gray-400" fill="currentColor" viewBox="0 0 48 16">
              <path d="M0 8c8 0 8-6 16-6s8 6 16 6 8-6 16-6 8 6 16 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Step 3: Choose Trip */}
          <div className="flex flex-col items-center text-center max-w-xs">
            <div className="w-16 h-16 bg-[#00A6F4] rounded-lg flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#00A6F4] mb-2">Chọn chuyến</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tìm kiếm và chọn chuyến đi phù hợp với nhu cầu của bạn.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
