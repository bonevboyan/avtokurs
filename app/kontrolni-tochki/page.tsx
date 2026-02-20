import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle,
  ArrowRight,
  Phone,
  Calendar,
  Clock,
  Shield,
  Gauge,
  CheckCircle2,
  XCircle,
  Info
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Веднъж годишно",
    description: "Водачът може да възстанови не повече от 13 точки",
    highlight: true
  },
  {
    icon: Clock,
    title: "Всяка събота",
    description: "От 8:00 до 13:15 часа",
    highlight: false
  },
  {
    icon: Shield,
    title: "Лимит 39 точки",
    description: "Не повече от определения лимит от 39 точки",
    highlight: false
  },
];

const importantNotes = [
  "Контролните точки не са самоцел, а регулатор на страстите зад волана!",
  "Те отдавна са практика в развитите европейски страни!",
  "Пазейки контролните си точки, вие пазите от трагичен инцидент себе си, хората, които возите, и другите на пътя!",
];

export default function KontrolniTochkiPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header Section with Warning Aesthetic */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 hazard-stripe opacity-10" />
        <div className="absolute inset-0 pattern-grid opacity-30" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Warning badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f7c600] mb-8">
              <AlertTriangle className="h-5 w-5 text-black" />
              <span className="font-mono text-xs text-black tracking-[0.2em] uppercase font-bold">
                Важна информация
              </span>
            </div>
            
            <h1 className="font-display text-6xl sm:text-7xl text-white mb-6">
              КОНТРОЛНИ
              <br />
              <span className="text-[#f7c600]">ТОЧКИ</span>
            </h1>
            <p className="text-lg text-[#888] font-mono max-w-xl">
              Възстановяване на контролни точки за водачи. Курсове всяка събота.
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

      {/* Price Highlight */}
      <section className="py-16 bg-[#f7c600] relative overflow-hidden">
        <div className="absolute inset-0 pattern-stripe opacity-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <p className="font-mono text-sm text-black uppercase tracking-[0.3em] mb-4">
              Цена на курс
            </p>
            <div className="font-display text-8xl sm:text-9xl text-black">
              100
              <span className="text-4xl sm:text-5xl ml-4">лв.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Info */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left column - Info */}
            <div>
              <h2 className="font-display text-4xl text-white mb-8">
                ВЪЗСТАНОВЯВАНЕ
              </h2>
              
              <div className="space-y-6">
                <Card className="bg-[#111] border-2 border-[#222] rounded-none">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center bg-[#f7c600]">
                        <Gauge className="h-6 w-6 text-black" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl text-white mb-2">
                          13 ТОЧКИ
                        </h3>
                        <p className="text-[#888] font-mono text-sm leading-relaxed">
                          Веднъж годишно водачът може да възстанови не повече от 13 точки.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#111] border-2 border-[#222] rounded-none">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center bg-[#f7c600]">
                        <Calendar className="h-6 w-6 text-black" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl text-white mb-2">
                          ВСЯКА СЪБОТА
                        </h3>
                        <p className="text-[#888] font-mono text-sm leading-relaxed">
                          Курсът се провежда всяка събота от 8:00 до 13:15 часа. За целта трябва да преминете курс на допълнително обучение.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#111] border-2 border-[#222] rounded-none">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center bg-[#f7c600]">
                        <Shield className="h-6 w-6 text-black" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl text-white mb-2">
                          ДОКУМЕНТ
                        </h3>
                        <p className="text-[#888] font-mono text-sm leading-relaxed">
                          С издадения от Старт-02 ООД документ и представянето му в "Пътна полиция" по място на отчет, на водача му се възстановяват 13 точки, но не повече от определения лимит от 39 точки.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right column - Important Notes */}
            <div>
              <h2 className="font-display text-4xl text-white mb-8">
                НЕ ЗАБРАВЯЙТЕ
              </h2>
              
              <div className="space-y-4">
                {importantNotes.map((note, idx) => (
                  <div 
                    key={idx}
                    className="p-6 border-l-4 border-[#f7c600] bg-[#111]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-8 w-8 items-center justify-center bg-[#f7c600] flex-shrink-0">
                        <AlertTriangle className="h-4 w-4 text-black" />
                      </div>
                      <p className="text-[#888] font-mono text-sm leading-relaxed">
                        {note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Warning box */}
              <div className="mt-8 p-8 border-2 border-[#f7c600] bg-[#f7c600]/5">
                <div className="flex items-start gap-4">
                  <Info className="h-6 w-6 text-[#f7c600] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-mono text-sm text-[#f7c600] uppercase tracking-wider mb-2">
                      Важно
                    </h4>
                    <p className="text-[#888] font-mono text-sm leading-relaxed">
                      Контролните точки са въведени за вашата безопасност и безопасността на останалите участници в движението. Пазете ги!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className={`p-8 border-2 ${
                    feature.highlight ? 'border-[#f7c600] bg-[#f7c600]/5' : 'border-[#222] bg-[#0a0a0a]'
                  }`}
                >
                  <div className={`flex h-14 w-14 items-center justify-center mb-4 ${
                    feature.highlight ? 'bg-[#f7c600]' : 'border border-[#333]'
                  }`}>
                    <Icon className={`h-7 w-7 ${feature.highlight ? 'text-black' : 'text-[#666]'}`} />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#888] font-mono text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-5xl text-white mb-6">
              ЗАПИШИ СЕ ЗА КУРС
            </h2>
            <p className="text-[#888] font-mono mb-8 max-w-xl mx-auto">
              Не чакайте - възстановете своите точки още тази събота. Свържете се с нас за записване.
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
