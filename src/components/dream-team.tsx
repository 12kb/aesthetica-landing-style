import ksenia from '@/assets/team/ksenia-p.jpeg';
import marina from '@/assets/team/marina-a.jpeg';
import olga from '@/assets/team/olga-r.jpeg';

const team = [
	{
		name: 'Русакова Ольга Александровна',
		status: ['врач-дерматолог', 'врач-косметолог', 'основатель клинники'],
		photo: olga,
	},
	{
		name: 'Пушкарева Ксения Николаевна',
		status: ['Врач-дерматолог', 'врач-косметолог'],
		photo: ksenia,
	},
	{
		name: 'Алешкова Марина Анатольевна',
		status: ['медсестра', 'массажист'],
		photo: marina,
	},
];

export const DreamTeam = () => {
	return (
		<div className={'flex flex flex-row gap-2 bg-secondary'}>
			{team.map((human) => (
				<div>
					<img src={human.photo.src} />
				</div>
			))}
		</div>
	);
};
