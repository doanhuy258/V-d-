import React from 'react';
import { Check } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-[#FDF8F4] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <div className="relative order-2 md:order-1">
             <div className="absolute inset-0 bg-brand-gold/10 rounded-full transform scale-90 translate-x-4 translate-y-4"></div>
             <img 
               src="https://picsum.photos/800/800?random=202" 
               alt="Doctor Magic Collection" 
               className="relative rounded-3xl shadow-2xl z-10 w-full object-cover"
             />
             
             {/* Floating Spec Cards */}
             <div className="absolute top-10 -left-6 bg-white p-4 rounded-xl shadow-lg z-20 animate-bounce" style={{animationDuration: '4s'}}>
                <p className="text-xs text-gray-500 uppercase font-bold">Net Volume</p>
                <p className="text-brand-purple font-bold text-xl">5ml</p>
             </div>
             
             <div className="absolute bottom-10 -right-6 bg-white p-4 rounded-xl shadow-lg z-20 animate-bounce" style={{animationDuration: '5s'}}>
                <p className="text-xs text-gray-500 uppercase font-bold">Code</p>
                <p className="text-brand-purple font-bold text-xl">MS09</p>
             </div>
          </div>

          {/* Info Side */}
          <div className="order-1 md:order-2 space-y-8">
            <div>
              <h3 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-2">Sản Phẩm Nổi Bật</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
                Glow like never before!
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Doctor Magic Eyelash Nutrient Solution không chỉ là dưỡng mi. Đó là liệu pháp đánh thức vẻ đẹp tiềm ẩn của đôi mắt bạn. Với thiết kế sang trọng và công thức độc quyền.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Nuôi dưỡng mi mềm mại",
                "Mi dài và khỏe từ gốc",
                "Thiết kế đầu cọ thông minh, dễ sử dụng",
                "Hiệu quả rõ rệt sau liệu trình ngắn"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
               <div className="inline-block p-6 bg-white rounded-2xl border border-gray-100 shadow-lg">
                  <p className="text-center text-gray-500 text-sm mb-2">Giá niêm yết</p>
                  <div className="flex items-end gap-3 justify-center">
                    <span className="text-3xl font-bold text-brand-purple">499.000đ</span>
                    <span className="text-lg text-gray-400 line-through mb-1">850.000đ</span>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};