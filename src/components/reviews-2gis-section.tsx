import { ExternalLink, Star } from 'lucide-react';
import { useReviews } from '@/hooks/use-reviews';

const TWO_GIS_URL =
	'https://2gis.ru/omsk/firm/70000001103460709/tab/reviews?m=73.33324%2C54.956161%2F17.77';

const stars = new Array(5).fill(0);

export const Reviews2GisSection = () => {
	const { reviews } = useReviews();
	return null;
};
