const links = [
  {
    name: 'GitHub',
    handle: 'AakritiSenThakuri',
    url: 'https://github.com/AakritiSenThakuri',
    desc: 'Code, tools, and lab scripts',
    color: '#e2e8f0',
  },
  {
    name: 'TryHackMe',
    handle: 'Search: AakritiSen',
    url: 'https://tryhackme.com',
    desc: 'Active learner on Jr Pentest path',
    color: '#00d4ff',
  },
  {
    name: 'LinkedIn',
    handle: 'Coming soon',
    url: '#',
    desc: 'Professional profile — adding soon',
    color: '#4a5568',
  },
]

export default function Contact() {
  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>

      <div style={{ marginBottom: 48 }}>
        <p style={{ color: '#4a5568', fontSize: '0.9rem', marginBottom: 12 }}>
          <span style={{ color: '#00ff88' }}>$</span> ping aakriti
        </p>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>
          Get in <span style={{ color: '#00ff88' }}>Touch</span>
        </h1>
        <p style={{ color: '#718096', lineHeight: 1.7, maxWidth: 580 }}>
          I&apos;m open to entry-level security roles, internships, mentorship, and CTF teams.
          If you&apos;re hiring or want to collaborate on security research, reach out.
        </p>
      </div>

      {/* Status */}
      <div className="card" style={{ padding: '20px 24px', marginBottom: 40, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 8px #00ff88', display: 'inline-block', flexShrink: 0 }} />
        <div>
          <p style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: 600 }}>Open to Opportunities</p>
          <p style={{ color: '#4a5568', fontSize: '0.82rem', marginTop: 2 }}>Entry-level pentest roles · Security internships · CTF teams</p>
        </div>
      </div>

      {/* Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
        {links.map(l => (
          <a
            key={l.name}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div className="card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <div>
                <p style={{ color: l.color, fontWeight: 700, marginBottom: 4 }}>{l.name}</p>
                <p style={{ color: '#4a5568', fontSize: '0.82rem' }}>{l.handle}</p>
                <p style={{ color: '#718096', fontSize: '0.82rem', marginTop: 2 }}>{l.desc}</p>
              </div>
              <span style={{ color: l.color, fontSize: '1.2rem' }}>→</span>
            </div>
          </a>
        ))}
      </div>

      {/* What I'm looking for */}
      <div>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.2rem', marginBottom: 20 }}>
          <span style={{ color: '#00ff88' }}>#</span> What I&apos;m Looking For
        </h2>
        <div className="card" style={{ padding: '24px' }}>
          {[
            'Entry-level penetration testing roles or security analyst positions',
            'Security internships — even unpaid ones that give real experience',
            'Mentorship from working pentesters or red teamers',
            'CTF team to practice with regularly',
            'Bug bounty collaboration / hunting partner',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < 4 ? '1px solid #1e2d3d' : 'none', alignItems: 'flex-start' }}>
              <span style={{ color: '#00ff88', flexShrink: 0 }}>→</span>
              <span style={{ color: '#718096', fontSize: '0.875rem', lineHeight: 1.6 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 40, padding: '16px 24px', border: '1px solid #1e2d3d', borderRadius: 8 }}>
        <p style={{ color: '#4a5568', fontSize: '0.82rem', lineHeight: 1.7 }}>
          <span style={{ color: '#00ff88' }}>$</span> echo &quot;Best way to reach me: GitHub or LinkedIn. Response time: &lt; 24 hours.&quot;
        </p>
      </div>

    </div>
  )
}
