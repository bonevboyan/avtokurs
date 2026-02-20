import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2,
  ArrowRight,
  Phone,
  FileText,
  Camera,
  CreditCard,
  HeartPulse,
  GraduationCap,
  AlertTriangle,
  Calendar
} from "lucide-react";

const requirements = [
  {
    icon: Calendar,
    title: "Възраст",
    content: "Да имате навършени 17 години и 9 месеца",
    required: true
  },
  {
    icon: GraduationCap,
    title: "Образование",
    content: "Да имате диплома за завършено минимум основно образование",
    required: true
  },
];

const documents = [
  {
    icon: HeartPulse,
    title: "Медицинско свидетелство",
    description: "За съответната категория"
  },
  {
    icon: Camera,
    title: "Снимки",
    description: "2 броя паспортни снимки"
  },
  {
    icon: CreditCard,
    title: "Лична карта",
    description: "Копие от двете страни"
  },
  {
    icon: HeartPulse,
    title: "Курс по Първа помощ",
    description: "Завършен курс при БЧК (бул. Дондуков 61)"
  },
  {
    icon: FileText,
    title: "Свидетелства",
    description: "За завършен курс по теория и практика"
  },
  {
    icon: GraduationCap,
    title: "Диплома",
    description: "Копие на дипломата (представяне на оригинал)"
  },
];

export default function IziskvaniaPage() {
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
                Информация
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl text-white mb-6">
              ИЗИСКВАНИЯ
            </h1>
            <p className="text-lg text-[#888] font-mono max-w-xl">
              Всичко необходимо за започване и завършване на вашия шофьорски курс.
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

      {/* Main Requirements */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="font-display text-4xl text-white mb-4">
              ЗА ЗАПОЧВАНЕ НА КУРСА
            </h2>
            <div className="w-24 h-1 bg-[#f7c600]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requirements.map((req, idx) => {
              const Icon = req.icon;
              return (
                <Card 
                  key={idx}
                  className="bg-[#111] border-2 border-[#222] rounded-none hover:border-[#f7c600] transition-colors"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="flex h-16 w-16 items-center justify-center bg-[#f7c600]">
                        <Icon className="h-8 w-8 text-black" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-2xl text-white mb-2">
                          {req.title}
                        </h3>
                        <p className="text-[#888] font-mono text-sm leading-relaxed mb-4">
                          {req.content}
                        </p>
                        <div className="inline-flex items-center gap-2 text-[#f7c600]">
                          <CheckCircle2 className="h-4 w-4" />
                          <span className="text-xs font-mono uppercase tracking-wider">
                            Задължително
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Foreign diploma note */}
          <div className="mt-8 p-6 border-l-4 border-[#f7c600] bg-[#111]">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-[#f7c600] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-mono text-sm text-white uppercase tracking-wider mb-2">
                  Внимание: Чуждестранни дипломи
                </h4>
                <p className="text-[#888] font-mono text-sm leading-relaxed">
                  Ако дипломата е придобита извън България, трябва да бъде легализирана в Министерство на образованието, младежта и науката.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#f7c600]" />
              <span className="font-mono text-xs text-[#f7c600] tracking-[0.3em] uppercase">
                След изпита
              </span>
            </div>
            <h2 className="font-display text-4xl text-white mb-4">
              ДОКУМЕНТИ ЗА КАТ
            </h2>
            <p className="text-[#888] font-mono max-w-2xl">
              След успешно полагане на изпитите, документите се подават в КАТ по местожителство. Необходими са следните документи:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc, idx) => {
              const Icon = doc.icon;
              return (
                <div 
                  key={idx}
                  className="group p-6 border-2 border-[#222] hover:border-[#f7c600] bg-[#0a0a0a] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#333] group-hover:border-[#f7c600] group-hover:bg-[#f7c600] transition-all">
                      <Icon className="h-6 w-6 text-[#666] group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-mono text-sm text-white uppercase tracking-wider mb-1">
                        {doc.title}
                      </h3>
                      <p className="text-xs text-[#666] font-mono">
                        {doc.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="font-display text-4xl text-white mb-4">
              ПРОЦЕС
            </h2>
            <div className="w-24 h-1 bg-[#f7c600]" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#333] hidden md:block" />
            
            <div className="space-y-8">
              {[
                { step: "01", title: "Записване", desc: "Елате в офиса ни или се обадете по телефона" },
                { step: "02", title: "Теоретично обучение", desc: "Посещавайте лекциите в учебния кабинет" },
                { step: "03", title: "Практическо обучение", desc: "Кормуване с инструктор в удобно за вас време" },
                { step: "04", title: "Изпити", desc: "Теоретичен и практически изпит" },
                { step: "05", title: "КАТ", desc: "Подаване на документи и издаване на книжка" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-8 items-start">
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#f7c600] flex items-center justify-center">
                      <span className="font-display text-2xl text-black">{item.step}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="md:hidden font-display text-3xl text-[#f7c600] mb-2">{item.step}</div>
                    <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
                    <p className="text-[#888] font-mono text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#f7c600] relative overflow-hidden">
        <div className="absolute inset-0 pattern-stripe opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-5xl text-black mb-6">
              ГОТОВИ ЛИ СТЕ?
            </h2>
            <p className="text-[#0a0a0a] font-mono text-lg mb-8 max-w-xl mx-auto">
              Започнете своя шофьорски курс още днес. Свържете се с нас за записване.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0887640603">
                <Button 
                  size="lg" 
                  className="bg-black text-[#f7c600] hover:bg-[#1a1a1a] font-mono text-sm uppercase tracking-wider font-bold rounded-none px-8 py-6"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  0887 640 603
                </Button>
              </a>
              <a href="/ceni">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-black text-black hover:bg-black hover:text-[#f7c600] font-mono text-sm uppercase tracking-wider rounded-none px-8 py-6"
                >
                  Цени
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
