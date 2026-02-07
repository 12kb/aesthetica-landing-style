import { useCallback } from 'react';
import mainBg from '@/assets/main-bg.webp';
import logomage from '@/assets/maori-logo.png';
import { Button } from '@/components/ui/button';
import { CONTACTS_SECTION_ID, SERVICES_SECTION_ID } from '@/lib/const';
import { scrollToId } from '@/lib/utils';

export const HeroSection = () => {
	const handleServicesClick = useCallback(() => {
		scrollToId(SERVICES_SECTION_ID);
	}, []);

	const handleScheduleVisitClick = useCallback(() => {
		scrollToId(CONTACTS_SECTION_ID);
	}, []);

	return (
		<section className="hero-bg relative h-screen select-none overflow-hidden">
			<div
				className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-20"
				style={{ backgroundImage: `url(${mainBg.src})` }}
			/>
			<div className="grid h-full w-full grid-rows-[1fr_auto_1fr]">
				<div
					className={
						'flex max-h-[230px] min-h-[100px] w-full items-center justify-center self-start'
					}
				>
					<img
						className="w-[160px] sm:w-[170px] md:w-[200px] xl:w-[230px]"
						src={logomage.src}
					/>
				</div>

				<div className="container relative z-10 mx-auto self-center justify-self-center px-6">
					<div className="fade-in-up mx-auto max-w-4xl text-center">
						<h1 className="hero-title mb-6">Преображение через красоту</h1>
						<p className="mb-8 font-light text-muted-foreground text-xl shadow-for-readability md:text-2xl">
							Современный центр эстетической медицины с индивидуальным подходом
							к каждому пациенту
						</p>
						<div className="flex flex-col justify-center gap-4 sm:flex-row">
							<Button
								size="lg"
								className="border-0 bg-gradient-primary px-8 text-lg shadow-soft hover:opacity-90"
								onClick={handleScheduleVisitClick}
							>
								Записаться на консультацию
							</Button>
							<Button
								variant="outline"
								size="lg"
								className="border-primary px-8 text-lg text-primary hover:bg-primary hover:text-primary-foreground"
								onClick={handleServicesClick}
							>
								Наши услуги
							</Button>
						</div>
					</div>
				</div>

				<div />
			</div>
		</section>
	);
};
