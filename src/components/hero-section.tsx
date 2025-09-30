import heroImage from '@/assets/hero-image.jpg';
import logomage from '@/assets/maori-logo.png';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
	return (
		<section className="min-h-screen flex items-center justify-center hero-bg relative overflow-hidden">
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
				style={{ backgroundImage: `url(${heroImage.src})` }}
			/>
			<img
				className={'absolute top-10 right-10'}
				width={230}
				src={logomage.src}
				alt={'Изображение человека'}
			/>
			<div className="container mx-auto px-6 relative z-10">
				<div className="max-w-4xl mx-auto text-center fade-in-up">
					<h1 className="hero-title mb-6">Преображение через красоту</h1>
					<p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">
						Современная клиника эстетической медицины с индивидуальным подходом
						к каждому клиенту
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Button
							size="lg"
							className="bg-gradient-primary border-0 hover:opacity-90 shadow-soft text-lg px-8"
						>
							Записаться на консультацию
						</Button>
						<Button
							variant="outline"
							size="lg"
							className="text-lg px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
						>
							Наши услуги
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};
