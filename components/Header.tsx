import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white font-serif font-bold text-xl">D</div>
           <span className={`font-serif font-bold text-2xl tracking-wider ${isScrolled ? 'text-brand-purpleDark' : 'text-white'}`}>
             DOCTOR MAGIC
           </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['Trang chủ', 'Sản phẩm', 'Công dụng', 'Review'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className={`text-sm font-medium uppercase tracking-wide hover:text-brand-gold transition-colors ${isScrolled ? 'text-gray-800' : 'text-gray-200'}`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={scrollToForm}
            className="px-6 py-2 rounded-full bg-brand-gold text-white font-semibold hover:bg-yellow-500 transition-colors shadow-lg"
          >
            MUA NGAY
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-2xl" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X color={isScrolled ? '#4A0E4E' : 'white'} /> : <Menu color={isScrolled ? '#4A0E4E' : 'white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 flex flex-col gap-4 border-t border-gray-100">
          {['Trang chủ', 'Sản phẩm', 'Công dụng', 'Review'].map((item) => (
            <a key={item} href="#" className="text-gray-800 font-medium py-2 border-b border-gray-100">{item}</a>
          ))}
          <button onClick={scrollToForm} className="w-full py-3 bg-brand-purple text-white rounded-lg font-bold">
            ĐẶT HÀNG NGAY
          </button>
        </div>
      )}
    </header>
  );
};