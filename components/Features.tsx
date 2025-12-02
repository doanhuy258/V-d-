import React from 'react';
import { ShieldCheck, Heart, Zap, Award } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Kích Thích Mọc Mi",
    desc: "Công thức đột phá giúp mi mọc dài nhanh chóng chỉ sau 2 tuần sử dụng."
  },
  {
    icon: ShieldCheck,
    title: "Ngăn Ngừa Gãy Rụng",
    desc: "Nuôi dưỡng nang lông chắc khỏe, giảm thiểu tình trạng rụng mi do trang điểm."
  },
  {
    icon: Heart,
    title: "An Toàn Tuyệt Đối",
    desc: "Thành phần thiên nhiên lành tính, không gây kích ứng, không cay mắt."
  },
  {
    icon: Award,
    title: "Công Nghệ Cao",
    desc: "Sản xuất trên dây chuyền hiện đại đạt chuẩn quốc tế của Doctor Magic."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-purpleDark mb-4">
            Tại Sao Chọn <span className="text-brand-purple">Doctor Magic?</span>
          </h2>
          <p className="text-gray-600">
            Sản phẩm được hàng triệu phụ nữ tin dùng để sở hữu đôi mắt hút hồn với hàng mi cong vút tự nhiên.
          </p>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-8 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-brand-gold/20 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-brand-purple/5 flex items-center justify-center mb-6 group-hover:bg-brand-gold transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-brand-purple group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};