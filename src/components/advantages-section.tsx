import { CheckCircle, Users, Award, Clock } from "lucide-react";
import clinicImage from "@/assets/clinic-interior.jpg";

const advantages = [
  {
    icon: Users,
    title: "Опытные врачи",
    description: "Команда сертифицированных специалистов с многолетним опытом",
  },
  {
    icon: Award,
    title: "Премиальное оборудование",
    description: "Используем только современные технологии мирового уровня",
  },
  {
    icon: CheckCircle,
    title: "Безопасность",
    description: "Все процедуры проводятся с соблюдением высочайших стандартов",
  },
  {
    icon: Clock,
    title: "Индивидуальный подход",
    description: "Разрабатываем персональные программы для каждого клиента",
  },
];

const AdvantagesSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="fade-in-up">
            <h2 className="section-title">Почему выбирают нас</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Мы создаем атмосферу доверия и комфорта, где каждый клиент получает максимальное внимание и заботу
            </p>
            
            <div className="space-y-6">
              {advantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="bg-gradient-secondary rounded-full p-3 shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-2">{advantage.title}</h3>
                      <p className="text-muted-foreground">{advantage.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img 
                src={clinicImage.src} 
                alt="Интерьер клиники эстетической медицины"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-soft border">
              <p className="text-2xl font-bold text-primary mb-1">500+</p>
              <p className="text-sm text-muted-foreground">Довольных клиентов</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;