const writeups = [
  {
    title: 'Bandit Level 0→5 — OverTheWire',
    platform: 'OverTheWire',
    difficulty: 'Beginner',
    tags: ['Linux', 'SSH', 'File Permissions'],
    date: '2025-05-01',
    summary: 'Working through the Bandit wargame to build Linux command-line fundamentals. Covers SSH, file navigation, hidden files, and basic privilege concepts.',
    slug: 'bandit-0-5',
    status: 'published',
  },
  {
    title: 'Introductory Networking — TryHackMe',
    platform: 'TryHackMe',
    difficulty: 'Beginner',
    tags: ['Networking', 'TCP/IP', 'OSI Model'],
    date: '2025-05-06',
    summary: 'Notes and answers from the TryHackMe Introductory Networking room. Covers the OSI model, TCP/IP stack, and how packets travel across a network.',
    slug: 'thm-intro-networking',
    status: 'published',
  },
  {
    title: 'Nmap Room — TryHackMe',
    platform: 'TryHackMe',
    difficulty: 'Beginner',
    tags: ['Nmap', 'Recon', 'Port Scanning'],
    date: '2025-05-10',
    summary: 'Deep dive into Nmap scanning techniques: SYN scans, UDP scans, version detection, OS fingerprinting, and scripting with NSE.',
    slug: 'thm-nmap',
    status: 'coming-soon',
  },
]

const difficultyColor: Record<string, string> = {
  Beginner: '#00ff88',
  Easy: '#00d4ff',
  Medium: '#ffa502',
  Hard: '#ff4757',
}

const platformColor: Record<string, string> = {
  'TryHackMe': '#00d4ff',
  'HackTheBox': '#00ff88',
  'OverTheWire': '#ffa502',
}

export default function Writeups() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>

      <div style={{ marginBottom: 48 }}>
        <p style={{ color: '#4a5568', fontSize: '0.9rem', marginBottom: 12 }}>
          <span style={{ color: '#00ff88' }}>$</span> ls -la writeups/
        </p>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>
          CTF <span style={{ color: '#00ff88' }}>Writeups</span>
        </h1>
        <p style={{ color: '#718096', lineHeight: 1.7, maxWidth: 600 }}>
          Detailed walkthroughs of CTF challenges, wargames, and practice boxes.
          I document my methodology, not just the answers — showing how I think through each problem.
        </p>
      </div>

      {/* Stats bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 48 }}>
        {[
          { label: 'Writeups Published', value: '2', color: '#00ff88' },
          { label: 'Platforms Active', value: '2', color: '#00d4ff' },
          { label: 'In Progress', value: '1', color: '#ffa502' },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '20px', textAlign: 'center' }}>
            <p style={{ color: s.color, fontSize: '2rem', fontWeight: 700 }}>{s.value}</p>
            <p style={{ color: '#4a5568', fontSize: '0.8rem', marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Writeup list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {writeups.map(w => (
          <div key={w.slug} className="card" style={{ padding: '24px', opacity: w.status === 'coming-soon' ? 0.6 : 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <span style={{ color: platformColor[w.platform] || '#718096', fontSize: '0.8rem', marginBottom: 4, display: 'block' }}>
                  {w.platform}
                </span>
                <h2 style={{ color: '#e2e8f0', fontSize: '1.1rem', fontWeight: 600 }}>
                  {w.title}
                  {w.status === 'coming-soon' && (
                    <span style={{ color: '#4a5568', fontSize: '0.8rem', marginLeft: 10 }}>[coming soon]</span>
                  )}
                </h2>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
                <span style={{ color: difficultyColor[w.difficulty] || '#718096', fontSize: '0.8rem', border: `1px solid ${difficultyColor[w.difficulty]}30`, padding: '2px 10px', borderRadius: 4, background: `${difficultyColor[w.difficulty]}10` }}>
                  {w.difficulty}
                </span>
                <span style={{ color: '#4a5568', fontSize: '0.8rem' }}>{w.date}</span>
              </div>
            </div>
            <p style={{ color: '#718096', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 16 }}>{w.summary}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {w.tags.map(t => <span key={t} className="tag-cyan">{t}</span>)}
              </div>
              {w.status === 'published' && (
                <span style={{ color: '#00ff88', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Read writeup →
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Methodology */}
      <div style={{ marginTop: 60 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 24 }}>
          <span style={{ color: '#00ff88' }}>#</span> My Methodology
        </h2>
        <div className="card" style={{ padding: '24px', fontFamily: 'monospace' }}>
          {[
            ['1. Enumeration', 'Scan with Nmap. Find open ports, services, and versions.'],
            ['2. Research', 'Look up CVEs, default credentials, known exploits for found services.'],
            ['3. Exploitation', 'Attempt access. Document every command run and its output.'],
            ['4. Post-Exploitation', 'Privilege escalation, flag capture, cleanup notes.'],
            ['5. Report', 'Write it up in plain language. If I can&apos;t explain it, I don&apos;t understand it.'],
          ].map(([step, desc]) => (
            <div key={step as string} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: '1px solid #1e2d3d' }}>
              <span style={{ color: '#00ff88', fontSize: '0.85rem', minWidth: 160, flexShrink: 0 }}>{step as string}</span>
              <span style={{ color: '#718096', fontSize: '0.85rem', lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: desc as string }} />
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
