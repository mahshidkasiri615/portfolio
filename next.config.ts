import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();
const pagesExport = process.env.PORTFOLIO_PAGES_EXPORT === '1';

export default withNextIntl({
  devIndicators: false,
  output: pagesExport ? 'export' : process.env.NEXT_STANDALONE === '1' ? 'standalone' : undefined,
  ...(pagesExport && {trailingSlash: true, images: {unoptimized: true}}),
});
