import { services } from '@/data/services';
import { SERVICES_SECTION_ID } from '@/lib/const';
import { ServiceCard } from './service-card';

const ServicesSection = () => {
	return (
		<section className="bg-card py-10" id={SERVICES_SECTION_ID}>
			<div className="fixed top-0 left-0 flex h-screen w-screen flex-col justify-center">
				<div className="h-1/5 w-full"></div>
			</div>
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2 className="section-title">Наши услуги</h2>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{services.map((service, index) => {
						return <ServiceCard key={index} service={service} />;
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
