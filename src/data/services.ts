import {
	BadgeX,
	Hand,
	Hospital,
	type LucideIcon,
	ScanFace,
	SmilePlus,
	Sparkles,
	Star,
	Syringe,
} from 'lucide-react';
import botulinumImage from '@/assets/botulinum.jpg';
import faceCleaningImage from '@/assets/face-cleaning.jpg';
import injectionsImage from '@/assets/injections-2.jpg';
import massageImage from '@/assets/massage.jpg';
import nursingImage from '@/assets/nursing.jpg';
import papilomaImage from '@/assets/papiloma.jpg';
import pillingImage from '@/assets/pilling.jpg';
import doctorImage from '@/assets/visit-doctor.jpg';

export type ServiceDef = {
	icon: LucideIcon;
	title: string;
	description: string;
	fromPrice: string;
	name: string;
	image: { src: string; alt: string };
	page: {
		shortDescription: string;
		longDescription: string[];
		priceList: {
			name: string;
			caption?: string;
			price: string;
		}[];
	};
};

export const services: ServiceDef[] = [
	{
		icon: Syringe,
		title: 'Инъекционная косметология',
		description: '',
		fromPrice: 'от 6 000 ₽',
		name: 'injections',
		image: {
			src: injectionsImage.src,
			alt: 'Инъекционная косметология',
		},
		page: {
			shortDescription:
				'Коррекция возрастных изменений и улучшение качества кожи с помощью инъекций.',
			longDescription: [
				'Индивидуальный подбор препаратов и схемы коррекции с учетом типа кожи и целей.',
				'Процедуры направлены на увлажнение, восстановление объема и улучшение овала лица.',
				'Перед инъекциями проводится консультация и оценка противопоказаний.',
			],
			priceList: [
				{ name: 'Плазмолифтинг 1 пробирка', price: '2 800 ₽' },
				{ name: '2 пробирки', price: '5 500 ₽' },
				{ name: '3 пробирки', price: '8 300 ₽' },
				{ name: 'Новакутан биопро', price: '17 000 ₽' },
				{ name: 'Новакутан S.bio', price: '16 000 ₽' },
				{ name: 'Y.bio', price: '16 000 ₽' },
				{ name: 'Новакутан ай (eye ', price: '17 000 ₽' },
				{ name: 'Новакутан брайт ( bright)', price: '17 000 ₽' },
				{ name: 'Новакутан прима (prima)', price: '17 000 ₽' },
				{ name: 'Новакутан джентл (gentle)', price: '17 000 ₽' },
				{ name: 'Новакутан мастер ( master)', price: '17 000 ₽' },
				{ name: 'Bio-expander', price: '14 000 ₽' },
				{ name: 'Мезовартон', price: '16 000 ₽' },
				{ name: 'Мезоксантин', price: '16 000 ₽' },
				{ name: 'Мезоай', price: '16 000 ₽' },
				{ name: 'Мезоскульпт', price: '16 000 ₽' },
				{ name: 'Препарат для губ, увлажнение ( lips)', price: '13 000 ₽' },
				{ name: 'Байхалюкс', price: '12 000 ₽' },
				{ name: 'Мевита 18, С', price: '7 000 ₽' },
				{ name: 'Байхалюкс+мевита', price: '18 000 ₽' },
				{ name: 'Новакутан медиум, лайт', price: '17 500 ₽' },
				{ name: 'Новакутан DVS', price: '18 000 ₽' },
				{ name: 'Стилаж М', price: '19 500 ₽' },
				{ name: 'Репарт PG', price: '14 500 ₽' },
				{ name: 'Репарт 6 2,5 мл', price: '6 000 ₽' },
				{ name: 'Репарт 6 5 мл', price: '1 0000 ₽' },
				{ name: 'Репарт 7', price: '9 000 ₽' },
				{ name: 'Профайло', price: '19 000  ₽' },
				{ name: 'Скинко Е 2,5 мл', price: '7 000 ₽' },
				{ name: 'Скинко Е 5 мл', price: '11 000 ₽' },
				{ name: 'Плинест Фаст', price: '16 000 ₽' },
				{ name: 'Атлантис Аквамен', price: '15 500 ₽' },
				{ name: 'Атлантис Лифт', price: '15 500 ₽' },
				{ name: 'Атлантис  Брайт 2,5', price: '6 000 ₽' },
				{ name: 'Атлантис Брайт 5 мл', price: '1 0000 ₽' },
				{ name: 'Велле вазис (Welle Vasis)', price: '13 000 ₽' },
				{
					name: 'Кремовая анестезия (акриол про, анеста):',
					price: '',
				},
				{ name: ' - Губы', price: '400 ₽' },
				{ name: ' - Лицо', price: '600 ₽' },
				{ name: ' - Шея', price: '600 ₽' },
				{ name: ' - Лицо+шея ', price: '1 000 ₽' },
			],
		},
	},
	{
		icon: Hospital,
		title: 'Прием врача',
		description: 'Прием косметолога, дерматолога',
		fromPrice: 'от 1 500 ₽',
		name: 'doctor',
		image: {
			src: doctorImage.src,
			alt: 'Прием врача в клинике',
		},
		page: {
			shortDescription:
				'Консультация косметолога и дерматолога с подбором персонального плана процедур.',
			longDescription: [
				'Первичный прием включает осмотр, сбор анамнеза и рекомендации по уходу.',
				'Врач подбирает оптимальные процедуры, учитывая особенности кожи и цели.',
				'При необходимости выдается план поэтапного лечения и сопровождения.',
			],
			priceList: [
				{
					name: 'Консультация по косметологической программе ',
					caption: 'без последующей процедуры',
					price: '700 ₽',
				},
				{ name: 'Консультация по состоянию кожи и лечению', price: '1 500 ₽' },
				{ name: 'Консультация в день процедуры', price: 'Бесплатно' },
			],
		},
	},

	{
		icon: Sparkles,
		title: 'Уходовые процедуры',
		description: '',
		fromPrice: 'от 600 ₽',
		name: 'nursing',
		image: {
			src: nursingImage.src,
			alt: 'Уходовые процедуры',
		},
		page: {
			shortDescription:
				'Профессиональный уход для сияния, увлажнения и восстановления барьера кожи.',
			longDescription: [
				'Сочетаем мягкое очищение и активные сыворотки для мгновенного эффекта.',
				'Подходит для регулярного ухода и поддержания результатов других процедур.',
				'Протокол подбирается по типу кожи и сезону.',
			],
			priceList: [
				{ name: 'Микротоковая терапия 40 мин', price: '2 500 ₽' },
				{ name: 'Микротоковая терапия 30 мин', price: '1 500 ₽' },
				{
					name: 'Интенсивный восстанавливающий уход на косметике EGIA',
					price: '6 500 ₽',
				},
				{ name: 'Экспресс уход на косметике EGIA', price: '5 500 ₽' },
				{ name: 'Уход с пилингом на косметике EGIA', price: '5 000 ₽' },
				{ name: 'Альгинатная маска', price: '700 ₽' },
				{ name: 'Кремовая маска', price: '600 ₽' },
			],
		},
	},
	{
		icon: SmilePlus,
		title: 'Пилинг и гидропилинг',
		description: '',
		fromPrice: 'от 3 000 ₽',
		name: 'pilling',
		image: {
			src: pillingImage.src,
			alt: 'Пилинг и гидропилинг',
		},
		page: {
			shortDescription:
				'Обновление кожи, выравнивание тона и текстуры с деликатным очищением.',
			longDescription: [
				'Подбираем кислотный состав по чувствительности и текущему состоянию кожи.',
				'Гидропилинг обеспечивает мягкое очищение и интенсивное увлажнение.',
				'Рекомендуется курсом для устойчивого результата.',
			],
			priceList: [
				{
					name: 'Пилинг от 2 000',
					caption: 'подбирается индивидуально',
					price: 'от 2 000 ₽',
				},
				{
					name: 'Гидропилинг на аппарате Акваклин 3 сыворотки',
					price: '7 500 ₽',
				},
				{
					name: 'Гидропилинг на аппарате Акваклин 2 сыворотки',
					price: '6 500 ₽',
				},
				{
					name: 'Гидропилинг на аппарате Акваклин 1 сыворотка',
					price: '5 500 ₽',
				},
			],
		},
	},
	{
		icon: BadgeX,
		title: 'Удаление папилом',
		description: '',
		fromPrice: 'от 300 ₽',
		name: 'papilloma',
		image: {
			src: papilomaImage.src,
			alt: 'Удаление папилом',
		},
		page: {
			shortDescription:
				'Аккуратное удаление доброкачественных новообразований с минимальной травматизацией.',
			longDescription: [
				'Перед процедурой проводится осмотр и определяются показания.',
				'Используются щадящие методы для быстрой реабилитации.',
				'Врач дает рекомендации по уходу за кожей после процедуры.',
			],
			priceList: [
				{ name: 'Прижигание папиллом методом коагуляции', price: '300 ₽/шт' },
				{ name: 'Более 5 шт', price: '250 ₽/шт' },
				{ name: 'Более 10', price: '200 ₽/шт' },
			],
		},
	},
	{
		icon: ScanFace,
		title: 'Чистка лица',
		description: 'Индивидуальные программы красоты и здоровья кожи',
		fromPrice: 'от 3 000 ₽',
		name: 'face-cleaning',
		image: {
			src: faceCleaningImage.src,
			alt: 'Чистка лица',
		},
		page: {
			shortDescription:
				'Глубокое очищение кожи и индивидуальные программы здоровья и красоты лица.',
			longDescription: [
				'Подбираем тип чистки по состоянию кожи: ультразвуковая, механическая или комбинированная.',
				'Помогаем уменьшить воспаления, улучшить текстуру и тон кожи.',
				'Включаем уходовые этапы для восстановления и комфорта.',
			],
			priceList: [
				{ name: 'Чистка лица врачебная комплексная', price: '6 000 ₽' },
				{ name: 'Чистка лица комплексная мед.сестра', price: '4 500 ₽' },
				{ name: 'Чистка лица ультразвуковая', price: '3 000 ₽' },
			],
		},
	},
	{
		icon: Star,
		title: 'Ботулинотерапия',
		description: '',
		fromPrice: 'от 350 ₽',
		name: 'botulin-therapy',
		image: {
			src: botulinumImage.src,
			alt: 'Ботулинотерапия',
		},
		page: {
			shortDescription:
				'Коррекция мимических морщин и профилактика их появления.',
			longDescription: [
				'Процедура помогает расслабить гиперактивные мышцы и сохранить естественную мимику.',
				'Схема и дозировки подбираются индивидуально после консультации.',
				'Эффект развивается постепенно и сохраняется несколько месяцев.',
			],
			priceList: [
				{ name: 'Релатокс', price: 'от 350 ₽' },
				{ name: 'Миотокс', price: 'от 350 ₽' },
				{ name: 'Новакутан', price: 'от 350 ₽' },
				{
					name: 'Лечение гипергидроза',
					caption: 'от 80 единиц',
					price: '300 руб единица',
				},
			],
		},
	},
	{
		icon: Hand,
		title: 'Массаж',
		description: 'Тела и лица',
		fromPrice: 'от 1 000 ₽',
		name: 'massage',
		image: {
			src: massageImage.src,
			alt: 'Массаж лица и тела',
		},
		page: {
			shortDescription:
				'Расслабляющие и моделирующие программы для лица и тела.',
			longDescription: [
				'Подбираем технику под запрос: лимфодренаж, расслабление или тонус.',
				'Массаж улучшает микроциркуляцию и помогает восстановить контуры.',
				'Рекомендуется курсом для устойчивого эффекта.',
			],
			priceList: [
				{ name: 'Массаж лица классический', price: '1 500 ₽' },
				{ name: 'Массаж лица классический+зона декольте ', price: '2 100 ₽' },
				{ name: 'Массаж спины', price: '1 300 ₽' },
				{ name: 'Массаж спины ручной+баночный', price: '1 500 ₽' },
				{ name: 'Баночный массаж спины', price: '1 200 ₽' },
				{ name: 'Массаж ног ручной', price: '1 500 ₽' },
				{ name: 'Массаж ног ручной+баночный', price: '1 600 ₽' },
				{ name: 'Баночный массаж ног', price: '1 500 ₽' },
				{ name: 'Массаж ног+ягодицы', price: '2 000 ₽' },
				{ name: 'Массаж шейно-воротниковой зоны', price: '1 000 ₽' },
				{ name: 'Массаж головы', price: '1 000 ₽' },
				{ name: 'Общий массаж', price: '3 000 ₽' },
				{ name: 'Детский массаж', price: '2 500 ₽' },
			],
		},
	},
];

export const getServiceBySlug = (slug: string) =>
	services.find((service) => service.name === slug);
