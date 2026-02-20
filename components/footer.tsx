import Link from "next/link";
import { Circle, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t-2 border-[#333] relative">
      {/* Hazard stripe at top */}
      <div className="h-2 w-full hazard-stripe" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-[#f7c600] bg-[#0a0a0a]">
                  <Circle className="h-5 w-5 text-[#f7c600] fill-current" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl tracking-wider text-white">
                  СТАРТ-02
                </span>
                <span className="font-mono text-[10px] text-[#666] tracking-[0.3em]">
                  ОТ 2002
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#666] leading-relaxed font-mono">
              Професионално обучение на шофьори от 2002 г. Квалифицирани инструктори, съвременна техника, реални резултати.
            </p>
            
            {/* Quick links */}
            <div className="flex flex-wrap gap-3">
              <Link href="/" className="text-xs font-mono text-[#888] hover:text-[#f7c600] transition-colors uppercase tracking-wider">
                Начало
              </Link>
              <span className="text-[#333]">/</span>
              <Link href="/iziskvania" className="text-xs font-mono text-[#888] hover:text-[#f7c600] transition-colors uppercase tracking-wider">
                Изисквания
              </Link>
              <span className="text-[#333]">/</span>
              <Link href="/ceni" className="text-xs font-mono text-[#888] hover:text-[#f7c600] transition-colors uppercase tracking-wider">
                Цени
              </Link>
              <span className="text-[#333]">/</span>
              <Link href="/kontrolni-tochki" className="text-xs font-mono text-[#888] hover:text-[#f7c600] transition-colors uppercase tracking-wider">
                Точки
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
              Контакти
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 group">
                <div className="flex h-10 w-10 items-center justify-center border border-[#333] group-hover:border-[#f7c600] transition-colors">
                  <MapPin className="h-4 w-4 text-[#666] group-hover:text-[#f7c600]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#666] uppercase tracking-wider mb-1">Адрес</p>
                  <p className="text-sm text-white font-mono">гр. София</p>
                  <p className="text-sm text-[#888] font-mono">бул. Стамболийски 72</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="flex h-10 w-10 items-center justify-center border border-[#333] group-hover:border-[#f7c600] transition-colors">
                  <Phone className="h-4 w-4 text-[#666] group-hover:text-[#f7c600]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#666] uppercase tracking-wider mb-1">Телефон</p>
                  <a href="tel:0887640603" className="text-sm text-white font-mono hover:text-[#f7c600] transition-colors">
                    0887 640 603
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="flex h-10 w-10 items-center justify-center border border-[#333] group-hover:border-[#f7c600] transition-colors">
                  <Clock className="h-4 w-4 text-[#666] group-hover:text-[#f7c600]" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#666] uppercase tracking-wider mb-1">Работно време</p>
                  <p className="text-sm text-white font-mono">Пн - Пт</p>
                  <p className="text-sm text-[#888] font-mono">09:00 - 17:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="space-y-6">
            <h3 className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
              Започни сега
            </h3>
            <p className="text-sm text-[#666] leading-relaxed font-mono">
              Направи първата стъпка към шофьорската си книжка. Свържи се с нас за повече информация или запиши час за консултация.
            </p>
            <a 
              href="tel:0887640603"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f7c600] text-black font-mono text-sm uppercase tracking-wider font-bold hover:bg-[#ffdb4d] transition-colors group"
            >
              Обади се
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#222] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#444] font-mono">
            © 2024 СТАРТ-02 ООД. ВСИЧКИ ПРАВА ЗАПАЗЕНИ.
          </p>
          <p className="text-xs text-[#444] font-mono tracking-wider">
            СОФИЯ • БЪЛГАРИЯ
          </p>
        </div>
      </div>
    </footer>
  );
}
