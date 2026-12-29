import type { Metadata } from 'next'
import './globals.css'
import { Header, Footer } from '@/components/layout'

export const metadata: Metadata = {
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  metadataBase: new URL('https://ramandhanu.cloud'),
  title: 'DevOps Engineer & Cloud Architect | ramandhanu.cloud',
  description: 'Senior DevOps Engineer with 16+ years in infrastructure and 8+ years in DevOps. AWS, GCP, Kubernetes, Terraform, CI/CD and security.',
  keywords: ['DevOps', 'Cloud Architect', 'Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'Infrastructure'],
  authors: [{ name: 'ramandhanu' }],
  openGraph: {
    title: 'DevOps Engineer & Cloud Architect',
    description: 'AWS, GCP, Kubernetes, Terraform, CI/CD and production operations.',
    url: 'https://ramandhanu.cloud',
    siteName: 'ramandhanu.cloud',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
