
import type { MetadataRoute } from 'next'

const BASE_URL = 'https://fstrzcode.my.id'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/contact',
    '/project',
    '/works',
  ]

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))
}
