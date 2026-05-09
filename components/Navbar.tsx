'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: '~/home' },
  { href: '/writeups', label: '~/writeups' },
  { href: '/lab', label: '~/lab' },
  { href: '/reports', label: '~/reports' },
  { href: '/contact', label: '~/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  return (
    <nav style={{ borderBottom: '1px solid #1e2d3d', background: 'rgba(10,14,23,0.95)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        <span style={{ color: '#00ff88', fontWeight: 700, fontSize: '1rem' }}>
          <span style={{ color: '#4a5568' }}>root@asen</span>
          <span style={{ color: '#00ff88' }}>:~#</span>
        </span>
        <div style={{ display: 'flex', gap: 24 }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              color: pathname === l.href ? '#00ff88' : '#4a5568',
              textDecoration: 'none',
              fontSize: '0.85rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => { if (pathname !== l.href) (e.target as HTMLElement).style.color = '#00cc6a' }}
              onMouseLeave={e => { if (pathname !== l.href) (e.target as HTMLElement).style.color = '#4a5568' }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
