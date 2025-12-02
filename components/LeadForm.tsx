import React, { useState } from 'react';
import { Button } from './Button';
import { User, MapPin, Phone, ArrowRight, CheckCircle2, Copy, CreditCard, RefreshCw } from 'lucide-react';

export const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // URL Apps Script
    const scriptURL = "https://script.google.com/macros/s/AKfycbzCZQlG41XxVKnOKcVhxQ0dvFXBeqh-zJFiOXvuIXwSZ8plQe2yXAqq4eVg9HOqMc7WPA/exec";

    try {
      // Tạo object dữ liệu chuẩn xác
      const payload = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        quantity: 1,
        timestamp: new Date().toISOString()
      };

      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors', // Quan trọng để bypass lỗi CORS trên trình duyệt
        headers: {
          'Content-Type': 'text/plain', // Quan trọng để tránh preflight request
        },
        body: JSON.stringify(payload),
      });

      // Với mode no-cors, chúng ta không thể đọc response status,
      // nên giả định request đã gửi đi thành công nếu không có lỗi mạng.
      setSubmitted(true);
      setFormData({ name: '', phone: '', address: '' });

    } catch (error) {
      console.error("Lỗi gửi biểu mẫu:", error);
      alert("Có lỗi kết nối xảy ra. Vui lòng thử lại hoặc liên hệ hotline.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Đã sao chép: ${text}`);
  };

  return (
    <section id="order-form" className="py-24 relative bg-brand-purpleDark">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Image/Promo Side */}
          <div className="md:w-1/2 bg-brand-gold relative min-h-[400px] hidden md:block">
            <img 
              src="https://picsum.photos/600/800?random=303" 
              alt="Promo Beauty" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-12 flex flex-col justify-end text-white">
              <h3 className="text-3xl font-serif font-bold mb-4">Ưu Đãi Đặc Biệt</h3>
              <p className="text-white/90 mb-6">Đăng ký ngay hôm nay để nhận ưu đãi giảm giá lên tới 40% và quà tặng độc quyền từ Doctor Magic.</p>
              <div className="flex gap-2 items-center text-sm font-semibold tracking-wider">
                <div className="w-12 h-1 bg-white"></div>
                CHỈ CÒN 15 SUẤT
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            
            {submitted ? (
               <div className="animate-fade-in-up">
                 <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Đăng Ký Thành Công!</h3>
                    <p className="text-gray-500 text-sm mt-2">Vui lòng hoàn tất thanh toán để chúng tôi giao hàng sớm nhất.</p>
                 </div>

                 {/* Khu vực thanh toán */}
                 <div className="bg-gray-50 p-6 rounded-2xl border-2 border-brand-gold/30 flex flex-col items-center shadow-inner">
                    <div className="relative group">
                        <img 
                            src="https://qr.sepay.vn/img?acc=0778522677&bank=MBbank&amount=10000&des=k01" 
                            alt="Mã QR Thanh Toán"
                            className="w-48 h-48 md:w-56 md:h-56 object-contain mb-4 rounded-lg shadow-md mix-blend-multiply bg-white p-2" 
                        />
                        <div className="absolute -bottom-2 -right-2 bg-brand-gold text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                            Quét ngay
                        </div>
                    </div>
                    
                    <div className="w-full space-y-3 text-sm">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2 border-dashed">
                            <span className="text-gray-500">Ngân hàng:</span>
                            <span className="font-bold text-brand-purpleDark">MB Bank</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2 border-dashed">
                            <span className="text-gray-500">Số tài khoản:</span>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-brand-purpleDark text-lg">0778522677</span>
                                <button 
                                    onClick={() => copyToClipboard('0778522677')} 
                                    className="p-1 rounded hover:bg-gray-200 text-brand-purple transition-colors" 
                                    title="Sao chép"
                                >
                                    <Copy size={14} />
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2 border-dashed">
                            <span className="text-gray-500">Số tiền:</span>
                            <span className="font-bold text-brand-gold text-xl">10.000đ</span>
                        </div>
                        <div className="flex justify-between items-center bg-yellow-50 p-2 rounded-lg -mx-2">
                            <span className="text-gray-500 font-medium">Nội dung CK:</span>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-red-600 font-mono">k01</span>
                                <button 
                                    onClick={() => copyToClipboard('k01')} 
                                    className="p-1 rounded hover:bg-yellow-200 text-brand-purple transition-colors"
                                    title="Sao chép"
                                >
                                    <Copy size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                 </div>

                 <div className="mt-6 text-center space-y-3">
                     <p className="text-xs text-gray-400 italic">
                        *Hệ thống sẽ tự động xác nhận đơn hàng sau khi nhận được thanh toán.
                     </p>
                     <Button 
                        onClick={() => {
                            setSubmitted(false);
                            window.location.reload(); 
                        }}
                        variant="secondary"
                        fullWidth
                        className="shadow-lg"
                     >
                        Tôi đã chuyển khoản xong <RefreshCw className="inline-block ml-2 w-4 h-4" />
                     </Button>
                 </div>
               </div>
            ) : (
              <>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Đặt Mua Ngay</h2>
                <p className="text-gray-500 mb-8">Điền thông tin địa chỉ để chúng tôi giao hàng tận nơi.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-purple transition-colors" size={20} />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Họ và tên người nhận"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10 outline-none transition-all"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-purple transition-colors" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Số điện thoại liên hệ"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10 outline-none transition-all"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-purple transition-colors" size={20} />
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Địa chỉ nhận hàng (Số nhà, Phường/Xã...)"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10 outline-none transition-all"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    fullWidth 
                    isLoading={isSubmitting}
                    className="py-4 text-lg shadow-xl shadow-brand-gold/30"
                  >
                    Xác Nhận Đặt Hàng <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </Button>
                  
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4">
                    <CreditCard size={14} />
                    <span>Thanh toán an toàn qua chuyển khoản ngân hàng</span>
                  </div>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};