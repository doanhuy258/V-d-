import React from 'react';
import { Sparkles, Star, ChevronRight } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToForm = () => {
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-brand-purpleDark">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-purpleDark via-brand-purple to-black opacity-90 z-0"></div>
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-purple-900/40 to-transparent z-0"></div>
      
      {/* Abstract Circles */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-brand-gold rounded-full filter blur-[100px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-brand-purple rounded-full filter blur-[120px] opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10 pt-20 md:pt-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Content Left */}
          <div className="text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-gold/30 bg-brand-gold/10 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span className="text-brand-gold text-xs font-bold uppercase tracking-widest">Premium Beauty Care</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              Dưỡng Mi <br />
              <span className="gold-gradient-text">Doctor Magic</span>
            </h1>
            
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              Giải pháp đột phá cho hàng mi cong vút, dài và chắc khỏe từ gốc. Công nghệ thẩm mỹ hiện đại kết hợp tinh chất thiên nhiên.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button onClick={scrollToForm} className="flex items-center justify-center gap-2">
                Mua Ngay - Ưu Đãi 40% <ChevronRight className="w-4 h-4" />
              </Button>
              <button className="flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-all">
                Xem Video
              </button>
            </div>

            <div className="flex items-center gap-4 pt-8">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/100/100?random=${i+10}`} alt="user" className="w-10 h-10 rounded-full border-2 border-brand-purpleDark object-cover" />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-gray-400">Hơn 10,000 khách hàng tin dùng</span>
              </div>
            </div>
          </div>

          {/* Image Right (Product Mockup) */}
          <div className="relative flex justify-center items-center h-[500px] md:h-[700px]">
            {/* Podium */}
            <div className="absolute bottom-0 w-64 h-16 bg-gradient-to-t from-black to-brand-purple/50 rounded-[100%] filter blur-xl"></div>
            
            {/* Product Image Placeholder - Simulating the Gold Tube */}
            <div className="relative w-full max-w-md animate-float z-20 group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-brand-purple/40 border border-brand-gold/20">
                 <img 
                   src="https://picsum.photos/600/800?random=101" 
                   alt="Doctor Magic Eyelash Serum" 
                   className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-purpleDark/90 to-transparent flex flex-col justify-end p-8">
                    <h3 className="text-brand-gold font-serif text-3xl font-bold">MS09</h3>
                    <p className="text-white font-medium">Eyelash Nutrient Solution</p>
                 </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center shadow-lg animate-bounce duration-[3000ms]">
                <div className="text-center">
                  <span className="block text-brand-purpleDark font-bold text-lg">NEW</span>
                  <span className="block text-brand-purpleDark text-xs font-semibold">ARRIVAL</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};