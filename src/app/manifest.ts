
import type { MetadataRoute } from 'next'

/**
 * Manifest configuration for Installable PWA
 * Defines how the app appears on mobile/desktop home screens with BVS Logo.
 * Enhanced for high-fidelity native experience.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'भारत विकास सेतु',
    short_name: 'BVS सेतु',
    description: 'राष्ट्र निर्माण की कड़ी - एक डिजिटल मंच जो देश के नायकों को जोड़ता है।',
    start_url: '/',
    display: 'standalone',
    background_color: '#070707',
    theme_color: '#07F1D6',
    orientation: 'portrait',
    icons: [
      {
        src: 'https://picsum.photos/seed/bvs-logo-192/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/bvs-logo-512/512/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    categories: ['government', 'education', 'social', 'productivity'],
    id: '/',
    scope: '/',
  }
}
