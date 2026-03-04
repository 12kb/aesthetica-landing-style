const TWO_GIS_API_URL =
	'https://public-api.reviews.2gis.com/2.0/branches/70000001103460709/reviews?limit=8&sort_by=date_created&key=6e7e1929-4ea9-4a5d-8c05-d601860389bd';

export type ReviewApiResponse = {
	reviews?: ResponseDto[];
};

export type ResponseDto = {
	id: string;
	text?: string;
	rating?: number;
	date_created?: string;
	user?: {
		name?: string;
		photo_preview_urls?: {
			'64x64'?: string;
			url?: string;
		};
	};
};

export const fetchReviews = async (
	signal: AbortSignal,
): Promise<ResponseDto[]> => {
	const response = await fetch(TWO_GIS_API_URL, { signal });

	if (!response.ok) {
		throw new Error('Unable to fetch reviews: Non 200 response', {
			cause: response,
		});
	}

	const payload = (await response.json()) as ReviewApiResponse;

	if (!payload.reviews) {
		throw new Error('No reviews found');
	}

	return payload.reviews;
};
