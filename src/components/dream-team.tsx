import { Award, GraduationCap } from 'lucide-react';
import ksenia from '@/assets/team/ksenia-p.jpeg';
import marina from '@/assets/team/marina-a.jpeg';
import olga from '@/assets/team/olga-r.jpeg';
import { Card, CardContent } from './ui/card';

const team = [
	{
		name: 'Русакова Ольга Александровна',
		status: ['Врач-дерматолог', 'врач-косметолог', 'основатель клинники'],
		photo: olga,
		experience: '15+ лет опыта',
		specialization: 'Инъекционная косметология, контурная пластика',
		education: 'Первый МГМУ им. Сеченова',
	},
	{
		name: 'Пушкарева Ксения Николаевна',
		status: ['Врач-дерматолог', 'врач-косметолог'],
		specialization: 'Аппаратная косметология, лазерные процедуры',
		photo: ksenia,
		experience: '12+ лет опыта',
		education: 'РНИМУ им. Пирогова',
	},
	{
		name: 'Алешкова Марина Анатольевна',
		status: ['Медсестра', 'массажист'],
		photo: marina,
		experience: '16+ лет опыта',
		specialization: 'Безоперационная подтяжка, anti-age терапия',
		education: 'МГМСУ им. Евдокимова',
	},
];

export const DreamTeam = () => {
	return (
		<div className={'relative w-full py-8'}>
			<div className={'absolute bottom-0 z-[-1] h-70 w-full bg-secondary'} />
			<div className={'container flex w-full flex-col items-center'}>
				<div className={'mb-12 text-center'}>
					<h2 className="section-title">Наша команда</h2>
					<p className={'max-w-2xl text-lg text-muted-foreground'}>
						Профессиональные врачи с многолетним опытом и международными
						сертификатами
					</p>
				</div>

				<div
					className={
						'flex flex flex-row flex-wrap justify-center gap-6 xl:flex-nowrap'
					}
				>
					{team.map((human, idx) => (
						<Card
							key={idx}
							className={
								'hover-lift w-[432px] shrink-1 overflow-hidden border-0 text-card-foreground shadow-sm'
							}
						>
							<img src={human.photo.src} />
							<CardContent className={'bg-card p-6'}>
								<div className={'mb-2 font-medium text-xl'}>{human.name}</div>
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
