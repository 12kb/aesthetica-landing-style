import mainBg from '@/assets/main-bg.webp';
import logomage from '@/assets/maori-logo.png';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
	return (
		<section className="hero-bg relative flex min-h-screen items-center justify-center overflow-hidden">
			<div
				className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-20"
				style={{ backgroundImage: `url(${mainBg.src})` }}
			/>
			<div className={'absolute top-0 flex w-full items-center justify-center'}>
				<img width={230} src={logomage.src} />
			</div>

			<div className="container relative z-10 mx-auto px-6">
				<div className="fade-in-up mx-auto max-w-4xl text-center">
					<h1 className="hero-title mb-6">Преображение через красоту</h1>
					<p className="mb-8 font-light text-muted-foreground text-xl shadow-for-readability md:text-2xl">
						Современный центр эстетической медицины с индивидуальным подходом к
						каждому пациенту
					</p>
					<div className="flex flex-col justify-center gap-4 sm:flex-row">
						<Button
							size="lg"
							className="border-0 bg-gradient-primary px-8 text-lg shadow-soft hover:opacity-90"
						>
							Записаться на консультацию
						</Button>
						<Button
							variant="outline"
							size="lg"
							className="border-primary px-8 text-lg text-primary hover:bg-primary hover:text-primary-foreground"
						>
							Наши услуги
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};
