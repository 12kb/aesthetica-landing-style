import { useEffect, useState } from 'react';
import { fetchReviews } from '@/api/reviews';
import { formatDate } from '@/lib/utils';

export type ReviewItem = {
	id: string;
	author: string;
	text: string;
	rating: number;
	date: string;
	avatarUrl: string | undefined;
};

const cleanText = (text: string | undefined) =>
	text?.replace(/\s+/g, ' ').trim() ?? '';

export const useReviews = () => {
	const [reviews, setReviews] = useState<ReviewItem[]>([]);

	useEffect(() => {
		const controller = new AbortController();

		const loadReviews = async () => {
			try {
				const reviews = await fetchReviews(controller.signal);

				const nextReviews =
					reviews
						?.map((review) => {
							const text = cleanText(review.text);
							if (!text) {
								return null;
							}

							const rating = Number(review.rating) || 5;

							return {
								id: review.id,
								author: review.user?.name?.trim() || 'Гость 2GIS',
								text,
								rating: Math.max(1, Math.min(5, rating)),
								date: formatDate(review.date_created),
								avatarUrl:
									review.user?.photo_preview_urls?.['64x64'] ||
									review.user?.photo_preview_urls?.url ||
									undefined,
							} satisfies ReviewItem;
						})
						.filter((review): review is ReviewItem => review !== null)
						.slice(0, 8) ?? [];

				if (nextReviews.length === 0) {
					return;
				}

				setReviews(nextReviews);
			} catch {
				// Keep fallback reviews when API is unavailable.
			}
		};

		loadReviews();

		return () => {
			controller.abort();
		};
	}, []);

	return { reviews };
};
