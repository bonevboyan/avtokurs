import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Car, 
  Bike, 
  Truck, 
  Gauge,
  CheckCircle2,
  ArrowRight,
  Phone,
  Calendar,
  BookOpen,
  CreditCard,
  Users,
  Clock
} from "lucide-react";

const features = [
  { icon: Car, label: "Нов автомобил", desc: "MAZDA 6 за обучение" },
  { icon: BookOpen, label: "Безплатни материали", desc: "Учебни помагала" },
  { icon: CreditCard, label: "Конкурентни цени", desc: "От 200 лв." },
  { icon: Users, label: "Учебен кабинет", desc: "Добре оборудван" },
  { icon: CheckCircle2, label: "Професионализъм", desc: "Високо качество" },
  { icon: Calendar, label: "Разсрочено плащане", desc: "Гъвкави условия" },
  { icon: Clock, label: "Гъвкав график", desc: "Според вашето време" },
];

const stats = [
  { value: "20+", label: "Години опит" },
  { value: "5000+", label: "Завършили курсове" },
  { value: "4", label: "Категории" },
  { value: "98%", label: "Успеваемост" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section - Industrial/Road Sign Aesthetic */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 pattern-grid opacity-50" />
        
        {/* Diagonal accent stripe */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f7c600] transform skew-x-12 translate-x-1/4" />
        
        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Label */}
            <div className="inline-flex items-center gap-2 mb-8">
              <div className="w-8 h-0.5 bg-[#f7c600]" />
              <span className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
                От 2002 г. в София
              </span>
            </div>
            
            {/* Main Title */}
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-white mb-6 leading-[0.9]">
              ШОФЬОРСКИ
              <br />
              <span className="text-[#f7c600]">КУРСОВЕ</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#888] mb-8 max-w-xl font-mono leading-relaxed">
              Автошкола Старт-02 организира шофьорски курсове в София, съобразени с вашето свободно време и индивидуални нужди.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/ceni">
                <Button 
                  size="lg" 
                  className="bg-[#f7c600] text-black hover:bg-[#ffdb4d] font-mono text-sm uppercase tracking-wider font-bold rounded-none px-8 py-6 border-2 border-[#f7c600] hover:border-[#ffdb4d] group"
                >
                  Виж цените
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="tel:0887640603">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#333] text-white hover:border-[#f7c600] hover:text-[#f7c600] font-mono text-sm uppercase tracking-wider rounded-none px-8 py-6"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  0887 640 603
                </Button>
              </a>
            </div>
          </div>
        </div>
        
        {/* Decorative road markings */}
        <div className="absolute bottom-0 left-0 right-0 h-4 flex">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-1 h-full bg-[#f7c600] mx-1" />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y-2 border-[#222] bg-[#0f0f0f]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#222]">
            {stats.map((stat, idx) => (
              <div key={idx} className="py-8 px-4 text-center">
                <div className="font-display text-4xl sm:text-5xl text-[#f7c600] mb-2">
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-[#666] uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#f7c600]" />
              <span className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
                Защо да изберете нас
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
              ПРЕДИМСТВА
            </h2>
            <p className="text-[#666] max-w-2xl font-mono text-sm">
              При нас ще получите качествено обучение, сигурност във вашите умения, коректност и внимание към всеки от вас.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#222]">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-[#0a0a0a] p-8 group hover:bg-[#111] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#333] group-hover:border-[#f7c600] transition-colors">
                      <Icon className="h-6 w-6 text-[#666] group-hover:text-[#f7c600] transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-mono text-sm text-white uppercase tracking-wider mb-1">
                        {feature.label}
                      </h3>
                      <p className="text-xs text-[#666] font-mono">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 pattern-dots opacity-30" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-[#f7c600]" />
                <span className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
                  Категории
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">
                ОБУЧЕНИЕ ЗА
                <br />
                <span className="text-[#f7c600]">ВСИЧКИ КАТЕГОРИИ</span>
              </h2>
              <p className="text-[#888] mb-8 font-mono leading-relaxed">
                Школата предлага обучение на водачи на МПС за категории A, M, B и C. Обучението се извършва от високо квалифицирани инструктори, с богат опит и внимателен индивидуален подход към всеки клиент.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {['A', 'M', 'B', 'C'].map((cat) => (
                  <div 
                    key={cat}
                    className="flex h-14 w-14 items-center justify-center border-2 border-[#333] font-display text-2xl text-white hover:border-[#f7c600] hover:text-[#f7c600] transition-colors cursor-pointer"
                  >
                    {cat}
                  </div>
                ))}
              </div>
              
              <a href="/ceni">
                <Button 
                  className="bg-transparent border-2 border-[#f7c600] text-[#f7c600] hover:bg-[#f7c600] hover:text-black font-mono text-sm uppercase tracking-wider font-bold rounded-none px-8 py-6"
                >
                  Виж всички цени
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>
            
            {/* Visual */}
            <div className="relative">
              <div className="aspect-square border-2 border-[#333] p-8 relative">
                {/* Inner content */}
                <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 pattern-grid opacity-20" />
                  <div className="text-center relative z-10">
                    <Car className="h-24 w-24 text-[#f7c600] mx-auto mb-4" />
                    <p className="font-display text-3xl text-white">СТАРТ-02</p>
                    <p className="font-mono text-xs text-[#666] tracking-wider">НАДЕЖДНОСТ • КАЧЕСТВО • ОПИТ</p>
                  </div>
                </div>
                
                {/* Corner decorations */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#f7c600]" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#f7c600]" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#f7c600]" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#f7c600]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#f7c600]" />
        <div className="absolute inset-0 pattern-stripe opacity-20" />
        
        {/* Diagonal cut */}
        <div className="absolute top-0 left-0 w-1/4 h-full bg-[#0a0a0a] transform -skew-x-12 -translate-x-1/4" />
        <div className="absolute top-0 right-0 w-1/4 h-full bg-[#0a0a0a] transform skew-x-12 translate-x-1/4" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-5xl sm:text-6xl text-[#0a0a0a] mb-6">
              ГОТОВИ ЛИ СТЕ?
            </h2>
            <p className="text-[#0a0a0a] text-lg mb-8 font-mono max-w-xl mx-auto">
              Запишете се още днес и направете първата стъпка към шофьорската си книжка.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0887640603">
                <Button 
                  size="lg" 
                  className="bg-[#0a0a0a] text-[#f7c600] hover:bg-[#1a1a1a] font-mono text-sm uppercase tracking-wider font-bold rounded-none px-8 py-6 border-2 border-[#0a0a0a]"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Обади се сега
                </Button>
              </a>
              <a href="/ceni">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-[#0a0a0a] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f7c600] font-mono text-sm uppercase tracking-wider rounded-none px-8 py-6"
                >
                  Виж цените
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
