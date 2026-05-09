import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Aakriti Sen | Penetration Tester',
  description: 'Aspiring penetration tester and security researcher. CTF writeups, lab notes, and security reports.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
