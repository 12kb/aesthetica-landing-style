const results = [
  {
    before: "До процедуры",
    after: "После процедуры",
    procedure: "Контурная пластика губ"
  },
  {
    before: "До процедуры", 
    after: "После процедуры",
    procedure: "Коррекция носогубных складок"
  },
  {
    before: "До процедуры",
    after: "После процедуры", 
    procedure: "RF-лифтинг лица"
  },
  {
    before: "До процедуры",
    after: "После процедуры",
    procedure: "Ботулинотерапия"
  }
];

const ResultsGallery = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title">Результаты наших процедур</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Посмотрите на реальные результаты наших клиентов и убедитесь в эффективности процедур
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((result, index) => (
            <div key={index} className="bg-card rounded-2xl overflow-hidden shadow-soft hover-lift">
              <div className="aspect-square bg-gradient-secondary relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-4 mx-auto shadow-soft">
                      <span className="text-2xl">👤</span>
                    </div>
                    <p className="text-sm font-medium">{result.before}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-center mb-2">{result.procedure}</h3>
                <div className="w-full h-px bg-gradient-primary mb-2"></div>
                <div className="aspect-square bg-gradient-secondary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-4 mx-auto shadow-soft">
                        <span className="text-2xl">✨</span>
                      </div>
                      <p className="text-sm font-medium">{result.after}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsGallery;