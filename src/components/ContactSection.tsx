import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Адрес",
    content: "Москва, ул. Тверская, д. 15",
  },
  {
    icon: Phone,
    title: "Телефон",
    content: "+7 (495) 123-45-67",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@clinic.ru",
  },
  {
    icon: Clock,
    title: "Режим работы",
    content: "Пн-Пт: 9:00-21:00\nСб-Вс: 10:00-18:00",
  },
];

const ContactSection = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title">Связаться с нами</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Запишитесь на бесплатную консультацию и узнайте, какие процедуры подойдут именно вам
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="p-8 shadow-soft">
            <h3 className="text-2xl font-medium mb-6">Записаться на консультацию</h3>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="Ваше имя" className="bg-background" />
                <Input placeholder="Телефон" className="bg-background" />
              </div>
              <Input placeholder="Email" className="bg-background" />
              <Textarea 
                placeholder="Расскажите о ваших пожеланиях"
                rows={4}
                className="bg-background"
              />
              <Button className="w-full bg-gradient-primary border-0 hover:opacity-90 shadow-soft">
                Отправить заявку
              </Button>
            </form>
          </Card>
          
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="p-6 hover-lift">
                  <div className="flex gap-4">
                    <div className="bg-gradient-secondary rounded-full p-3 shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-2">{info.title}</h3>
                      <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;