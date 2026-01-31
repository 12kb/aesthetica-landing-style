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
import { SERVICES_SECTION_ID } from '@/lib/const';

const services = [
	{
		icon: Syringe,
		title: 'Инъекционная косметология',
		description: '',
	},
	{
		icon: Hospital,
		title: 'Прием врача',
		description: 'Прием кометолога, дерматолога',
	},

	{
		icon: Sparkles,
		title: 'Уходовые процедуры',
		description: '',
	},
	{
		icon: SmilePlus,
		title: 'Пилинг и гидропилинг',
		description: '',
	},
	{
		icon: BadgeX,
		title: 'Удаление папилом',
		description: '',
	},
	{
		icon: ScanFace,
		title: 'Чистка лица',
		description: 'Индивидуальные программы красоты и здоровья кожи',
	},
	{
		icon: Star,
		title: 'Ботулинотерапия',
		description: '',
	},
	{
		icon: Hand,
		title: 'Массаж',
		description: 'Тела и лица',
		fromPrice: '500 ₽',
	},
];

const ServicesSection = () => {
	return (
		<section className="bg-card py-20" id={SERVICES_SECTION_ID}>
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2 className="section-title">Наши услуги</h2>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{services.map((service, index) => {
						const Icon = service.icon;
						return (
							<div
								key={index}
								className="group hover-lift relative text-center"
							>
								<div className="gradient-card h-full rounded-2xl p-8">
									<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-soft">
										<Icon className="h-8 w-8 text-primary" />
									</div>
									<h3 className="mb-4 font-medium text-xl">{service.title}</h3>
									<p className="text-muted-foreground leading-relaxed">
										{service.description}
									</p>
								</div>
								{service.fromPrice && (
									<div className="-right-2 absolute top-4 rotate-6 rounded-2xl bg-red-300 px-2 font-medium text-white text-xl">
										от {service.fromPrice}
									</div>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;
