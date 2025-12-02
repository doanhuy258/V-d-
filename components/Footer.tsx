import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-brand-black font-serif font-bold">D</div>
                <span className="font-serif font-bold text-xl tracking-wider">DOCTOR MAGIC</span>
             </div>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               Thương hiệu mỹ phẩm cao cấp hàng đầu, mang đến vẻ đẹp hoàn hảo và tự nhiên cho phụ nữ Việt Nam.
             </p>
             <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
                 <Facebook size={18} />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
                 <Instagram size={18} />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
                 <Youtube size={18} />
               </a>
             </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-gold">Liên Hệ</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex gap-3">
                <MapPin size={18} className="text-brand-gold flex-shrink-0" />
                <span>123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand-gold flex-shrink-0" />
                <span>1900 1234 56</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-brand-gold flex-shrink-0" />
                <span>support@doctormagic.vn</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-gold">Chính Sách</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo hành</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6 text-brand-gold">Đăng Ký Tin</h4>
             <p className="text-gray-400 text-sm mb-4">Nhận thông báo về các chương trình khuyến mãi sớm nhất.</p>
             <div className="flex bg-gray-800 rounded-lg overflow-hidden p-1">
               <input type="email" placeholder="Email của bạn" className="bg-transparent text-white px-3 w-full focus:outline-none text-sm" />
               <button className="bg-brand-gold text-brand-black px-4 py-2 rounded-md font-bold text-xs uppercase hover:bg-white transition-colors">
                 Gửi
               </button>
             </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-gray-500 text-xs">© 2023 Doctor Magic. All rights reserved.</p>
           <div className="flex gap-6">
              <img src="https://picsum.photos/50/30?random=1" alt="payment" className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
              <img src="https://picsum.photos/50/30?random=2" alt="payment" className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
              <img src="https://picsum.photos/50/30?random=3" alt="payment" className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
           </div>
        </div>
      </div>
    </footer>
  );
};