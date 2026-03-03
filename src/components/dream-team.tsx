import { Award, GraduationCap } from 'lucide-react';
import marina from '@/assets/team/marina-a.jpeg';
import olga from '@/assets/team/olga-r.jpeg';
import { Card, CardContent } from './ui/card';

const team = [
	{
		name: 'Русакова Ольга Александровна',
		status: ['Руководитель центра', 'врач-дерматолог', 'врач-косметолог'],
		photo: olga,
		experience: '16+ лет опыта',
		specialization: '',
		education: 'ОмГМА',
	},
	{
		name: 'Алешкова Марина Анатольевна',
		status: ['Медсестра', 'массажист'],
		photo: marina,
		experience: '15+ лет опыта',
		specialization:
			'Массаж тела и лица, чистка лица, гидропилинг, пилинг, маска для лица',
		education: 'ФГОУСПО Омский медицинский колледж',
	},
];

export const DreamTeam = () => {
	return (
		<div className={'relative w-full py-8'}>
			<div className={'absolute bottom-0 z-[-1] h-70 w-full bg-secondary'} />
			<div className={'container flex w-full flex-col items-center'}>
				<div className={'mb-12 text-center'}>
					<h2 className="section-title">Наша команда</h2>
				</div>

				<div
					className={
						'flex flex-row flex-wrap justify-center gap-6 xl:flex-nowrap'
					}
				>
					{team.map((human) => (
						<Card
							key={human.name}
							className={
								'hover-lift w-[432px] max-w-[calc(100vw_-_20px)] shrink-1 overflow-hidden border-0 text-card-foreground shadow-sm'
							}
						>
							<img
								src={human.photo.src}
								alt={`Фото специалиста ${human.name}`}
								loading="lazy"
							/>
							<CardContent className={'bg-card p-6'}>
								<h3 className={'mb-2 font-medium text-xl'}>{human.name}</h3>
								<p className={'mb-4 text-primary text-sm'}>
									{human.status.join(', ')}
								</p>

								<div className="space-y-3">
									<div className="flex items-start gap-3">
										<Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
										<div className="text-sm">
											<p className="font-medium text-foreground">
												{human.experience}
											</p>
											<p className="text-muted-foreground">
												{human.specialization}
											</p>
										</div>
									</div>

									<div className="flex items-start gap-3">
										<GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
										<div className="text-sm">
											<p className="text-muted-foreground">{human.education}</p>
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
};
