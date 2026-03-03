import { services } from '@/data/services';

const defaultSiteUrl = 'https://maori.su';

const getSiteUrl = () => {
	const configuredSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim();
	if (!configuredSiteUrl) {
		return defaultSiteUrl;
	}

	try {
		return new URL(configuredSiteUrl).toString();
	} catch {
		return defaultSiteUrl;
	}
};

const normalizePath = (path: string) =>
	path.endsWith('/') ? path : `${path}/`;

export const GET = () => {
	const siteUrl = getSiteUrl();
	const lastmod = new Date().toISOString().split('T')[0];
	const pages = [
		'/',
		...services.map((service) => `/services/${service.name}/`),
	];

	const urls = pages
		.map((path) => {
			const absoluteUrl = new URL(normalizePath(path), siteUrl).toString();
			const priority = path === '/' ? '1.0' : '0.8';

			return [
				'<url>',
				`<loc>${absoluteUrl}</loc>`,
				`<lastmod>${lastmod}</lastmod>`,
				'<changefreq>weekly</changefreq>',
				`<priority>${priority}</priority>`,
				'</url>',
			].join('');
		})
		.join('');

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		urls,
		'</urlset>',
	].join('');

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
