import {
	BadgeX,
	Hand,
	Hospital,
	ScanFace,
	SmilePlus,
	Sparkles,
	Star,
	Syringe,
} from 'lucide-react';

const services = [
	{
		icon: Syringe,
		title: 'Инъекционная косметология',
		description: 'Ботокс, филлеры, мезотерапия для естественного омоложения',
	},
	{
		icon: Hospital,
		title: 'Прием врача',
		description: 'Прием кометолога, дерматолога',
	},

	{
		icon: Sparkles,
		title: 'Уходовые процедуры',
		description: '...',
	},
	{
		icon: SmilePlus,
		title: 'Пилинг и гидропилинг',
		description: 'SMAS-лифтинг, нитевая подтяжка для упругости кожи',
	},
	{
		icon: BadgeX,
		title: 'Удаление папилом',
		description: 'Индивидуальные программы красоты и здоровья кожи',
	},
	{
		icon: ScanFace,
		title: 'Чистка лица',
		description: 'Индивидуальные программы красоты и здоровья кожи',
	},
	{
		icon: Star,
		title: 'Ботулинотерапия',
		description: 'Индивидуальные программы красоты и здоровья кожи',
	},
	{
		icon: Hand,
		title: 'Массаж',
		description: 'Тела и лица',
	},
];

const ServicesSection = () => {
	return (
		<section className="py-20 bg-card">
			<div className="container mx-auto px-6">
				<div className="text-center mb-16">
					<h2 className="section-title">Наши услуги</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
						Предлагаем полный спектр процедур эстетической медицины с
						использованием современного оборудования
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{services.map((service, index) => {
						const Icon = service.icon;
						return (
							<div key={index} className="text-center group hover-lift">
								<div className="gradient-card rounded-2xl p-8 h-full">
									<div className="bg-card rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 shadow-soft">
										<Icon className="w-8 h-8 text-primary" />
									</div>
									<h3 className="text-xl font-medium mb-4">{service.title}</h3>
									<p className="text-muted-foreground leading-relaxed">
										{service.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;
