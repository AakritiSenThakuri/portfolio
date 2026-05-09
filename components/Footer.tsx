export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #1e2d3d', padding: '24px', textAlign: 'center', color: '#4a5568', fontSize: '0.8rem', marginTop: 80 }}>
      <p>
        <span style={{ color: '#00ff88' }}>Aakriti Sen</span> · Aspiring Penetration Tester ·{' '}
        <a href="https://github.com/AakritiSenThakuri" target="_blank" rel="noopener" style={{ color: '#00d4ff', textDecoration: 'none' }}>
          github.com/AakritiSenThakuri
        </a>
      </p>
      <p style={{ marginTop: 6 }}>Built with Next.js · Hosted on Vercel</p>
    </footer>
  )
}
