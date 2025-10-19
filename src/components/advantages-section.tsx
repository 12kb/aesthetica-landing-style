import { Award, CheckCircle, Clock, Sparkles, Users } from 'lucide-react';
import clinicImage2s from '@/assets/interior-1s.jpeg';
import cosmetics from '@/assets/maori-2.jpeg';

const advantages = [
	{
		icon: Users,
		title: 'Команда',
		description: 'Команда сертифицированных специалистов с многолетним опытом',
	},
	{
		icon: Award,
		title: 'Премиальное оборудование',
		description: 'Используем только современные технологии мирового уровня',
	},
	{
		icon: Sparkles,
		title: 'Элитная косметика',
		description:
			'Используем только премиальные препараты от ведущих мировых брендов',
	},
	{
		icon: CheckCircle,
		title: 'Безопасность',
		description: 'Все процедуры проводятся с соблюдением высочайших стандартов',
	},
	{
		icon: Clock,
		title: 'Индивидуальный подход',
		description: 'Разрабатываем персональные программы для каждого пациента',
	},
];

const AdvantagesSection = () => {
	return (
		<section className="py-20">
			<div className="container mx-auto px-6">
				<div className="grid items-center gap-16 lg:grid-cols-2">
					<div className="fade-in-up">
						<h2 className="section-title">Почему выбирают нас</h2>
						<p className="mb-8 text-lg text-muted-foreground">
							Мы создаем атмосферу доверия и комфорта, где каждый пациент
							получает максимальное внимание и заботу
						</p>

						<div className="space-y-6">
							{advantages.map((advantage, index) => {
								const Icon = advantage.icon;
								return (
									<div key={index} className="flex gap-4">
										<div className="shrink-0 rounded-full bg-gradient-secondary p-3">
											<Icon className="h-6 w-6 text-primary" />
										</div>
										<div>
											<h3 className="mb-2 font-medium text-lg">
												{advantage.title}
											</h3>
											<p className="text-muted-foreground">
												{advantage.description}
											</p>
										</div>
									</div>
								);
							})}
						</div>
					</div>

					<div className="relative flex flex-col gap-6">
						<div className="overflow-hidden rounded-2xl shadow-elegant">
							<img
								src={clinicImage2s.src}
								alt="Интерьер клиники эстетической медицины"
								className="h-[300px] w-full object-cover"
							/>
						</div>
						<div className="overflow-hidden rounded-2xl shadow-elegant">
							<img
								src={cosmetics.src}
								alt="Фото премиальной качественной косметики"
								className="h-[300px] w-full object-cover"
							/>
						</div>
						<div className="-bottom-6 -left-6 absolute rounded-xl border bg-card p-6 shadow-soft">
							<p className="mb-1 font-bold text-2xl text-primary">200+</p>
							<p className="text-muted-foreground text-sm">
								Довольных пациентов
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AdvantagesSection;
