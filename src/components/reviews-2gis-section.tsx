import { ExternalLink, Star } from 'lucide-react';
import { useReviews } from '@/hooks/use-reviews';

const TWO_GIS_URL =
	'https://2gis.ru/omsk/firm/70000001103460709/tab/reviews?m=73.33324%2C54.956161%2F17.77';

const stars = new Array(5).fill(0);

export const Reviews2GisSection = () => {
	const { reviews } = useReviews();
	return (
		<section className="relative overflow-hidden py-20">
			<div className="absolute inset-0 z-[-1] bg-gradient-hero" />
			<div className="container mx-auto px-6">
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="section-title">Отзывы из 2GIS</h2>
				</div>

				<div className="mt-10 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto scroll-smooth pr-6 pb-3 md:gap-4 md:pb-4">
					{reviews.map((review) => {
						const firstLetter =
							review.author.trim().charAt(0).toUpperCase() || 'Г';

						return (
							<article
								key={review.id}
								className="w-[min(90vw,24rem)] shrink-0 snap-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft md:w-[min(48vw,25rem)] lg:w-[24rem]"
							>
								<div className="flex h-full flex-col">
									<div className="flex items-center gap-3">
										<div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gradient-secondary">
											{review.avatarUrl ? (
												<img
													src={review.avatarUrl}
													alt={`Аватар автора отзыва ${review.author}`}
													className="h-full w-full object-cover"
													loading="lazy"
													referrerPolicy="no-referrer"
												/>
											) : (
												<span className="flex h-full w-full items-center justify-center font-semibold text-primary">
													{firstLetter}
												</span>
											)}
										</div>

										<div className="min-w-0">
											<p className="truncate font-medium text-base">
												{review.author}
											</p>
											<p className="text-muted-foreground text-xs">2GIS</p>
										</div>
									</div>

									<div className="mt-4 flex items-center gap-1 text-primary">
										{stars.map((_, index) => (
											<Star
												key={`${review.id}-star-${index}`}
												className={`h-4 w-4 ${index < review.rating ? 'fill-current' : 'opacity-25'}`}
											/>
										))}
									</div>

									<p className="mt-4 grow text-foreground/90 text-sm leading-6">
										{review.text}
									</p>

									{review.date ? (
										<p className="mt-4 text-muted-foreground text-xs">
											{review.date}
										</p>
									) : null}
								</div>
							</article>
						);
					})}
				</div>

				<div className="mt-8 flex justify-center">
					<a
						href={TWO_GIS_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 font-medium text-primary transition-opacity hover:opacity-80"
						aria-label="Открыть страницу отзывов клиники МАОРИ в 2GIS"
					>
						Смотреть все отзывы в 2GIS
						<ExternalLink className="h-4 w-4" />
					</a>
				</div>
			</div>
		</section>
	);
};
