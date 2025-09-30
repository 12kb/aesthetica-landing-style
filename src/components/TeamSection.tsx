import { Card, CardContent } from "@/components/ui/card";
import { Award, GraduationCap } from "lucide-react";

const team = [
  {
    name: "Доктор Анна Петрова",
    position: "Главный врач, дерматолог-косметолог",
    experience: "15+ лет опыта",
    education: "Первый МГМУ им. Сеченова",
    specialization: "Инъекционная косметология, контурная пластика",
  },
  {
    name: "Доктор Мария Иванова",
    position: "Врач-косметолог",
    experience: "10+ лет опыта",
    education: "РНИМУ им. Пирогова",
    specialization: "Аппаратная косметология, лазерные процедуры",
  },
  {
    name: "Доктор Елена Смирнова",
    position: "Врач-косметолог",
    experience: "8+ лет опыта",
    education: "МГМСУ им. Евдокимова",
    specialization: "Безоперационная подтяжка, anti-age терапия",
  },
];

const TeamSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title">Наша команда</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Профессиональные врачи с многолетним опытом и международными сертификатами
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="hover-lift overflow-hidden border-0">
              <div className="gradient-card h-48 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-card shadow-elegant flex items-center justify-center">
                  <div className="text-6xl font-light text-primary">
                    {member.name.split(" ")[1][0]}
                  </div>
                </div>
              </div>
              <CardContent className="p-6 bg-card">
                <h3 className="text-xl font-medium mb-2">{member.name}</h3>
                <p className="text-sm text-primary mb-4">{member.position}</p>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{member.experience}</p>
                      <p className="text-muted-foreground">{member.specialization}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-muted-foreground">{member.education}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
