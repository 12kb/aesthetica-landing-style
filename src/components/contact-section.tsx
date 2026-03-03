import { Mail, MapPin, Phone } from 'lucide-react';
import map2 from '@/assets/map.jpg';
import Telegram from '@/assets/telegram.svg?react';
import TelegramFull from '@/assets/telegram-full.svg?react';
import { Card } from '@/components/ui/card';
import { CONTACTS_SECTION_ID } from '@/lib/const';

const contactInfo = [
	{
		icon: MapPin,
		title: 'Адрес',
		content: 'Омск, ул. Транссибирская 6/2, помещение 3/3',
		link: 'https://2gis.ru/omsk/firm/70000001103460709?m=73.333583%2C54.956126%2F17.39',
	},
	{
		icon: Phone,
		title: 'Телефон',
		content: '+7 (900) 675-56-66',
		link: 'tel:79006755666',
	},
	{
		icon: Mail,
		title: 'Email',
		content: 'oljarus@rambler.ru',
		link: 'mailto:oljarus@rambler.ru',
	},
	{
		icon: Telegram,
		title: 'Telegram',
		content: '+7 900 675 56 66',
		link: 'https://t.me/+79006755666',
	},
];

const ContactSection = () => {
	return (
		<section className="bg-gradient-hero py-20" id={CONTACTS_SECTION_ID}>
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2 className="section-title">Связаться с нами</h2>
					<p className="mx-auto max-w-2xl text-lg text-muted-foreground">
						Запишитесь на бесплатную консультацию и узнайте, какие процедуры
						подойдут именно вам
					</p>
				</div>

				<div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
					<Card className="cursor-pointer p-1 shadow-soft">
						<a
							target="_blank"
							href="https://2gis.ru/omsk/search/%D0%BC%D0%B0%D0%BE%D1%80%D0%B8%20%D0%BE%D0%BC%D1%81%D0%BA/firm/70000001103460709/73.3333%2C54.956192?m=73.33324%2C54.956161%2F17.77%2Fp%2F0.98"
							rel="noopener noreferrer"
							aria-label="Открыть адрес клиники в 2ГИС"
						>
							<img src={map2.src} alt="Карта с расположением клиники МАОРИ в Омске" />
						</a>
					</Card>

					<div className="space-y-8">
						{contactInfo.map((info, index) => {
							const Icon = info.icon;
							const isExternal = info.link.startsWith('http');
							return (
								<Card key={index} className="hover-lift p-6">
									<a
										className="flex gap-4"
										href={info.link}
										target={isExternal ? '_blank' : undefined}
										rel={isExternal ? 'noopener noreferrer' : undefined}
										aria-label={`${info.title}: ${info.content}`}
									>
										<div className="shrink-0 rounded-full bg-gradient-secondary p-3">
											<Icon className="h-6 w-6 text-primary" />
										</div>
										<div>
											<h3 className="mb-2 font-medium">{info.title}</h3>
											<p className="whitespace-pre-line text-muted-foreground">
												{info.content}
											</p>
										</div>
									</a>
								</Card>
							);
						})}
					</div>
				</div>
				<div className="mt-10 flex w-full flex-row justify-center">
					<a
						className="flex flex-row items-center gap-3 underline"
						href="https://t.me/maoriomsk"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Открыть Telegram-канал клиники МАОРИ"
					>
						<span className="text-end">
							Подписывайтесь на наш Telegram канал
						</span>
						<TelegramFull className="h-6 w-6" />
					</a>
				</div>
			</div>
		</section>
	);
};

export default ContactSection;
