import React from 'react';

export const SaleBanner: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="md:w-1/2 space-y-4">
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black">
               Spring Beauty Sale
             </h2>
             <p className="text-2xl text-brand-purple font-medium">Up to 40% Off</p>
             <p className="text-gray-600 max-w-md">
                Cơ hội sở hữu trọn bộ sản phẩm dưỡng nhan từ Doctor Magic với mức giá tốt nhất trong năm.
             </p>
           </div>
           
           <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/300/400?random=50" alt="product" className="rounded-lg shadow-md transform translate-y-4" />
              <img src="https://picsum.photos/300/400?random=51" alt="product" className="rounded-lg shadow-md transform -translate-y-4" />
           </div>
        </div>
      </div>
    </section>
  );
};