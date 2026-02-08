import botulinumImage from '@/assets/botulinum.jpg';
import doctorImage from '@/assets/doctor.jpg';
import faceCleaningImage from '@/assets/face-cleaning.jpg';
import injectionsImage from '@/assets/injections.jpg';
import massageImage from '@/assets/massage.jpg';
import nursingImage from '@/assets/nursing.jpg';
import papilomaImage from '@/assets/papiloma.jpg';
import pillingImage from '@/assets/pilling.jpg';
import { services } from '@/data/services';
import { SERVICES_SECTION_ID } from '@/lib/const';

const serviceImages: Record<string, { src: string; alt: string }> = {
	injections: {
		src: injectionsImage.src,
		alt: 'Инъекционная косметология',
	},
	doctor: {
		src: doctorImage.src,
		alt: 'Прием врача в клинике',
	},
	nursing: {
		src: nursingImage.src,
		alt: 'Уходовые процедуры',
	},
	pilling: {
		src: pillingImage.src,
		alt: 'Пилинг и гидропилинг',
	},
	papilloma: {
		src: papilomaImage.src,
		alt: 'Удаление папилом',
	},
	'face-cleaning': {
		src: faceCleaningImage.src,
		alt: 'Чистка лица',
	},
	'botulin-therapy': {
		src: botulinumImage.src,
		alt: 'Ботулинотерапия',
	},
	massage: {
		src: massageImage.src,
		alt: 'Массаж лица и тела',
	},
};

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
						const serviceImage = serviceImages[service.name];
						return (
							<a
								key={index}
								href={`/services/${service.name}`}
								className="group hover-lift relative cursor-pointer text-center"
							>
								<div className="gradient-card relative h-full overflow-hidden rounded-2xl p-8">
									{serviceImage && (
										<div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
											<img
												src={serviceImage.src}
												alt={serviceImage.alt}
												className="h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-100"
												loading="lazy"
											/>
											<div className="absolute inset-0 bg-black/20" />
										</div>
									)}
									<div className="group-hover:-translate-y-2 relative z-10 transition-all duration-500 ease-out group-hover:opacity-0">
										<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-soft">
											<Icon className="h-8 w-8 text-primary" />
										</div>
										<h3 className="mb-4 font-medium text-xl">
											{service.title}
										</h3>
										<p className="text-muted-foreground leading-relaxed">
											{service.description}
										</p>
									</div>
								</div>
								{service.fromPrice && (
									<div className="absolute top-3 right-3 z-20 rounded-2xl bg-red-300 px-2 font-medium text-white text-xl">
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
