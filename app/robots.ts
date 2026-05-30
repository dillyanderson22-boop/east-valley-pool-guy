import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://east-valley-pool-guy.aydenbuilds.com/sitemap.xml',
  }
}
