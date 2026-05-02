
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'भारत विकास सेतु',
    short_name: 'BVS',
    description: 'A platform connecting contributors for national development and inclusivity.',
    start_url: '/',
    display: 'standalone',
    background_color: '#070707',
    theme_color: '#07F1D6',
    icons: [
      {
        src: 'https://picsum.photos/seed/bvs/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/bvs/512/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
