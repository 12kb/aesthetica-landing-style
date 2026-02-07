import { services } from '@/data/services';
import { SERVICES_SECTION_ID } from '@/lib/const';

const ServicesSection = () => {
	return (
		<section className="bg-card py-10" id={SERVICES_SECTION_ID}>
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2 className="section-title">Наши услуги</h2>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{services.map((service, index) => {
						const Icon = service.icon;
						return (
							<a
								key={index}
								href={`/services/${service.name}`}
								className="group hover-lift relative cursor-pointer text-center"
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
									<div className="absolute top-3 right-3 rounded-2xl bg-red-300 px-2 font-medium text-white text-xl">
										{service.fromPrice}
									</div>
								)}
							</a>
						);
					})}
				</div>
				<div className="mt-10 flex w-full flex-row justify-center text-red-400">
					Имеются противопоказания, необходима консультация специалиста
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;
