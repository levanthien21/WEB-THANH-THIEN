import Image from 'next/image';

export default function Banner() {
  return (
    <section className="relative w-full h-140 overflow-hidden">
      {/* Background Banner Image */}
      <Image
        src="/asset/image/Banner.png"
        alt="Banner Xe Thanh Thiện"
        fill
        className="object-cover"
        priority
      />
      
    
    </section>
  );
}
