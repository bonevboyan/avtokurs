import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Car, 
  Bike, 
  Truck, 
  Gauge,
  Clock,
  BookOpen,
  CheckCircle2,
  Star,
  ArrowRight,
  Phone,
  AlertTriangle
} from "lucide-react";

const courses = [
  {
    id: "b",
    title: "Категория B",
    subtitle: "Водач на лек автомобил",
    price: "1550",
    examFee: "100",
    icon: Car,
    popular: true,
    theory: "42 теми",
    practice: "31 уч. часа",
    vehicle: "MAZDA 6",
    features: [
      "БЕЗПЛАТНИ учебни помагала",
      "Гъвкаво време за обучение",
      "Съвременен автомобил",
      "Квалифицирани инструктори",
    ],
    description: "Теоретичният модул включва 42 теми. Лекциите се провеждат в учебния кабинет на фирма Старт-02 ООД. Обхващат обучение по \"Безопасност на движението по пътищата\",\"Общо устройство на МПС\"."
  },
  {
    id: "a",
    title: "Категория A",
    subtitle: "Водач на мотоциклет",
    price: "500",
    examFee: "70",
    icon: Bike,
    popular: false,
    theory: "36 часа",
    practice: "20 часа",
    vehicle: "Мотоциклет",
    features: [
      "Цялостна подготовка",
      "Практика с мотоциклет",
      "Теория и практика",
      "С B - само практика",
    ],
    description: "Обучението включва теоретична подготовка 36 часа и практическа подготовка 20 часа. Ако притежавате категория B, се явявате само на практически изпит."
  },
  {
    id: "c",
    title: "Категория C",
    subtitle: "Водач на товарен автомобил",
    price: "800",
    examFee: "70",
    icon: Truck,
    popular: false,
    theory: "2 модула",
    practice: "20 уч. часа",
    vehicle: "Mercedes-Benz",
    features: [
      "Изисква категория B",
      "Професионално обучение",
      "Товарен автомобил",
      "Практически умения",
    ],
    description: "Необходимо е да имате шофьорска книжка за Категория \"B\" или успешно издържан изпит за Категория \"B\". Обхваща \"Превоз на товари\" и \"Общо устройство на МПС\"."
  },
  {
    id: "m",
    title: "Категория M",
    subtitle: "Водач на мотопед",
    price: "200",
    examFee: "70",
    icon: Gauge,
    popular: false,
    theory: "2 модула",
    practice: "Теория + практика",
    vehicle: "Мотопед",
    features: [
      "За МПС до 50 куб.см",
      "Макс. скорост 50 км/ч",
      "Мин. възраст 16 години",
      "Бързо обучение",
    ],
    description: "Дава право за управление на МПС до 50 куб.см. със скорост до 50 км/ч. Кандидатът трябва да е навършил 16 години."
  },
];

export default function CeniPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-30" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f7c600] transform skew-x-12 translate-x-1/4" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-[#f7c600]" />
              <span className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
                Ценова листа
              </span>
            </div>
            <h1 className="font-display text-6xl sm:text-7xl text-white mb-6">
              ЦЕНИ
            </h1>
            <p className="text-lg text-[#888] font-mono max-w-xl">
              Прозрачно ценообразуване без скрити такси. Всички цени са крайни и включват теоретично и практическо обучение.
            </p>
          </div>
        </div>
        
        {/* Road markings */}
        <div className="absolute bottom-0 left-0 right-0 h-4 flex">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-1 h-full bg-[#f7c600] mx-1" />
          ))}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <Card 
                  key={course.id} 
                  className={`relative bg-[#111] border-2 ${
                    course.popular ? 'border-[#f7c600]' : 'border-[#222]'
                  } rounded-none overflow-hidden group hover:border-[#f7c600] transition-colors`}
                >
                  {course.popular && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-[#f7c600] text-black font-mono text-xs uppercase tracking-wider px-4 py-2 flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Популярна
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="pb-4 pt-8 px-8">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center border-2 border-[#333] group-hover:border-[#f7c600] transition-colors">
                          <Icon className="h-8 w-8 text-[#666] group-hover:text-[#f7c600] transition-colors" />
                        </div>
                        <div>
                          <CardTitle className="font-display text-3xl text-white tracking-wide">
                            {course.title}
                          </CardTitle>
                          <p className="text-sm text-[#666] font-mono mt-1">
                            {course.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-display text-5xl text-[#f7c600]">
                          {course.price}
                        </div>
                        <div className="text-xs text-[#666] font-mono uppercase tracking-wider">
                          лева
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="px-8 pb-8 space-y-6">
                    {/* Description */}
                    <p className="text-sm text-[#888] font-mono leading-relaxed">
                      {course.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#222]">
                      <div>
                        <div className="flex items-center gap-2 text-[#666] mb-1">
                          <BookOpen className="h-4 w-4" />
                          <span className="text-xs font-mono uppercase">Теория</span>
                        </div>
                        <p className="text-white font-mono text-sm">{course.theory}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-[#666] mb-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-xs font-mono uppercase">Практика</span>
                        </div>
                        <p className="text-white font-mono text-sm">{course.practice}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-[#666] mb-1">
                          <Car className="h-4 w-4" />
                          <span className="text-xs font-mono uppercase">Автомобил</span>
                        </div>
                        <p className="text-white font-mono text-sm">{course.vehicle}</p>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <p className="text-xs text-[#666] font-mono uppercase tracking-wider mb-3">
                        Включва:
                      </p>
                      <ul className="space-y-2">
                        {course.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="h-4 w-4 text-[#f7c600] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#888] font-mono">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Exam fee */}
                    <div className="flex items-center gap-2 p-4 bg-[#0a0a0a] border border-[#222]">
                      <AlertTriangle className="h-4 w-4 text-[#f7c600]" />
                      <span className="text-xs text-[#666] font-mono">
                        Изпитна такса: <span className="text-white font-bold">{course.examFee} лв.</span>
                        {course.id === 'b' && ' (две такси по 100 лв.)'}
                      </span>
                    </div>

                    <Button 
                      className={`w-full rounded-none py-6 font-mono text-sm uppercase tracking-wider font-bold ${
                        course.popular 
                          ? 'bg-[#f7c600] text-black hover:bg-[#ffdb4d]' 
                          : 'bg-transparent border-2 border-[#f7c600] text-[#f7c600] hover:bg-[#f7c600] hover:text-black'
                      }`}
                    >
                      Запиши се
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="mt-16 p-8 border-2 border-[#222] bg-[#111]">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-[#f7c600]">
                <AlertTriangle className="h-6 w-6 text-black" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-white mb-2">ВАЖНО</h3>
                <p className="text-[#888] font-mono text-sm leading-relaxed max-w-3xl">
                  За всеки изпит таксата е 70 лв., с изключение на категория B, където са необходими две изпитни такси по 100 лв. всяка. 
                  Цените са крайни и включват цялостното обучение - теория и практика. Възможно е разсрочено плащане.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-5xl text-white mb-6">
              ИМАТЕ ВЪПРОСИ?
            </h2>
            <p className="text-[#888] font-mono mb-8">
              Свържете се с нас за повече информация относно курсовете и цените.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0887640603">
                <Button 
                  size="lg" 
                  className="bg-[#f7c600] text-black hover:bg-[#ffdb4d] font-mono text-sm uppercase tracking-wider font-bold rounded-none px-8 py-6"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  0887 640 603
                </Button>
              </a>
              <a href="/">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-[#333] text-white hover:border-[#f7c600] hover:text-[#f7c600] font-mono text-sm uppercase tracking-wider rounded-none px-8 py-6"
                >
                  Начало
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
