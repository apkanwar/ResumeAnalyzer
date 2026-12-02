/** @type {import('next-sitemap').IConfig} */
module.exports = {
    // SITE_URL is set for production on Vercel; fall back to the live domain so
    // preview and local builds never emit localhost or "undefined" URLs.
    siteUrl: process.env.SITE_URL || 'https://www.resumeanalyzer.me',
    generateRobotsTxt: true,
    sitemapSize: 50000,
    generateIndexSitemap: false,
    // The dashboard is a sign-in screen to crawlers; nothing to index.
    exclude: ['/dashboard'],
    robotsTxtOptions: {
        policies: [
            { userAgent: '*', allow: '/', disallow: ['/dashboard', '/api/'] },
        ],
    },
    transform: async (config, path) => ({
        loc: path,
        changefreq: config.changefreq,
        priority: path === '/' ? 1.0 : config.priority,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    }),
}
