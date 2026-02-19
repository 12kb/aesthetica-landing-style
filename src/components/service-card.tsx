import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react';

import type { ServiceDef } from '@/data/services';
import { cn } from '@/lib/utils';

type Props = {
	service: ServiceDef;
};

const isTouchDevice =
	typeof window !== 'undefined'
		? window.matchMedia('(hover: none)').matches
		: false;

export const ServiceCard = ({ service }: Props) => {
	const Icon = service.icon;

	const cardRef = useRef<HTMLAnchorElement | null>(null);
	const titleRef = useRef<HTMLHeadingElement | null>(null);

	const [isActive, setActive] = useState(false);

	const resizeObserver = useRef(
		typeof ResizeObserver !== 'undefined'
			? new ResizeObserver(() => {
					const cardRect = cardRef.current?.getBoundingClientRect();
					const titleRect = titleRef.current?.getBoundingClientRect();
					if (cardRect && titleRect) {
						const x = Math.round(cardRect.left - titleRect.left) + 7;
						const y = Math.round(cardRect.bottom - titleRect.bottom) - 7;
						setDelta({ x, y });
					}
				})
			: null,
	);

	useLayoutEffect(() => {
		if (resizeObserver.current && cardRef.current) {
			resizeObserver.current.observe(cardRef.current);
		}
	}, []);

	const intersectionObserver = useRef(
		typeof IntersectionObserver !== 'undefined'
			? new IntersectionObserver(
					(entries) => {
						if (isTouchDevice) {
							entries.forEach((entry) => {
								if (entry.isIntersecting) {
									setActive(true);
								} else {
									setActive(false);
								}
							});
						}
					},
					{
						rootMargin: '-50% 0px -50% 0px',
					},
				)
			: null,
	);

	useLayoutEffect(() => {
		const card = cardRef.current;
		const observer = intersectionObserver.current;
		if (card && observer) {
			observer.observe(card);
			return () => observer.unobserve(card);
		}
		return undefined;
	}, []);
	const [delta, setDelta] = useState({ x: 0, y: 0 });

	const titleMotionStyle = {
		'--service-title-shift-x': `${delta.x}px`,
		'--service-title-shift-y': `${delta.y}px`,
		'--service-title-scale': 1,
	} as CSSProperties;

	return (
		<a
			href={`/services/${service.name}`}
			ref={cardRef}
			className={cn('group hover-lift relative cursor-pointer text-center', {
				'is-active': isActive,
			})}
			style={titleMotionStyle}
		>
			<div className="gradient-card relative h-full overflow-hidden rounded-2xl p-8">
				{service.image && (
					<div
						className={cn(
							'absolute inset-0 opacity-0 transition-opacity duration-500 ease-out',
							'group-hover:opacity-100',
							'group-[.is-active]:opacity-100',
						)}
					>
						<img
							src={service.image.src}
							alt={service.image.alt}
							className="h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-100 group-[.is-active]:scale-100"
							loading="lazy"
						/>
						<div className="absolute inset-0 bg-black/20" />
					</div>
				)}
				<div className="relative z-10">
					<div className="group-hover:-translate-y-2 group-[.is-active]:-translate-y-2 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-soft transition-all duration-500 ease-out group-hover:opacity-0 group-[.is-active]:opacity-0">
						<Icon className="h-8 w-8 text-primary" />
					</div>
					<h3
						className={cn(
							'relative z-20 mb-4 w-full origin-bottom-left text-center font-medium text-card-foreground text-xl',
							'leading-tight transition-[transform,color] duration-500 ease-out [transform:translate3d(0,0,0)_scale(1)]',
							'group-hover:text-foreground group-hover:[transform:translate(var(--service-title-shift-x),var(--service-title-shift-y))_scale(var(--service-title-scale))]',
							'group-[.is-active]:text-foreground group-[.is-active]:[transform:translate(var(--service-title-shift-x),var(--service-title-shift-y))_scale(var(--service-title-scale))]',
						)}
					>
						<span
							ref={titleRef}
							className={cn(
								'inline-block px-3 py-1.5 transition-[background-color,padding,border-radius,box-shadow] duration-500 ease-out',
								'group-hover:rounded-xl group-hover:bg-card/90 group-hover:shadow-soft',
								'group-[.is-active]:rounded-xl group-[.is-active]:bg-card/90 group-[.is-active]:shadow-soft',
							)}
						>
							{service.title}
						</span>
					</h3>
					<p
						className={cn(
							'text-muted-foreground leading-relaxed transition-all duration-500 ease-out',
							'group-hover:translate-y-2 group-hover:opacity-0',
							'group-[.is-active]:translate-y-2 group-[.is-active]:opacity-0',
						)}
					>
						{service.description}
					</p>
				</div>
			</div>
			{service.fromPrice && (
				<div className="absolute top-3 right-3 z-20 rounded-2xl bg-red-300 px-2 font-medium text-white text-xl">
					{service.fromPrice}
				</div>
			)}
		</a>
	);
};
