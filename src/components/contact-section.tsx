import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
					<Card className="p-8 shadow-soft">
						<h3 className="mb-6 font-medium text-2xl">
							Записаться на консультацию
						</h3>
						<form className="space-y-4">
							<div className="grid gap-4 sm:grid-cols-2">
								<Input placeholder="Ваше имя" className="bg-background" />
								<Input placeholder="Телефон" className="bg-background" />
							</div>
							<Input placeholder="Email" className="bg-background" />
							<Textarea
								placeholder="Расскажите о ваших пожеланиях"
								rows={4}
								className="bg-background"
							/>
							<Button className="w-full border-0 bg-gradient-primary shadow-soft hover:opacity-90">
								Отправить заявку
							</Button>
						</form>
					</Card>

					<div className="space-y-8">
						{contactInfo.map((info, index) => {
							const Icon = info.icon;
							return (
								<Card key={index} className="hover-lift p-6">
									<a className="flex gap-4" href={info.link} target="_blank">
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
			</div>
		</section>
	);
};

export default ContactSection;
