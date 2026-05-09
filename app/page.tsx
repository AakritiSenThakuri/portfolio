const skills = [
  { name: 'Kali Linux', level: 40, category: 'OS' },
  { name: 'Nmap', level: 35, category: 'Recon' },
  { name: 'Burp Suite', level: 25, category: 'Web' },
  { name: 'Metasploit', level: 20, category: 'Exploitation' },
  { name: 'Wireshark', level: 20, category: 'Network' },
  { name: 'Python Scripting', level: 30, category: 'Scripting' },
]

const platforms = [
  { name: 'TryHackMe', status: 'Active', color: '#00d4ff', desc: 'Learning path: Pre-Security & Jr Penetration Tester' },
  { name: 'HackTheBox', status: 'Starting', color: '#00ff88', desc: 'Starting Point machines' },
  { name: 'OverTheWire', status: 'Active', color: '#00ff88', desc: 'Bandit wargame — building Linux fundamentals' },
]

const roadmap = [
  { item: 'Complete TryHackMe Jr Pentest Path', done: false },
  { item: 'Root first HTB Starting Point machine', done: false },
  { item: 'Publish first CTF writeup', done: false },
  { item: 'Set up home lab with vulnerable VMs', done: false },
  { item: 'Earn CompTIA Security+', done: false },
  { item: 'Earn eJPT (entry-level pentest cert)', done: false },
]

export default function Home() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>

      {/* Hero */}
      <section style={{ marginBottom: 64, paddingTop: 24 }}>
        <p style={{ color: '#4a5568', fontSize: '0.9rem', marginBottom: 12 }}>
          <span style={{ color: '#00ff88' }}>$</span> whoami
        </p>
        <h1 style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1.1, marginBottom: 16 }}>
          <span style={{ color: '#e2e8f0' }}>Aakriti </span>
          <span style={{ color: '#00ff88' }} className="glow">Sen</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#00d4ff', marginBottom: 20 }}>
          Aspiring Penetration Tester · Security Researcher in Training
        </p>
        <p style={{ color: '#718096', lineHeight: 1.8, maxWidth: 620, marginBottom: 28 }}>
          I&apos;m building hands-on skills in ethical hacking and penetration testing.
          Currently working through CTF challenges and building a home lab on Kali Linux.
          This site documents my learning journey — writeups, lab notes, and reports.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="/writeups" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid #00ff88', color: '#00ff88', padding: '10px 20px', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem' }}>
            → View Writeups
          </a>
          <a href="https://github.com/AakritiSenThakuri" target="_blank" rel="noopener" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid #00d4ff', color: '#00d4ff', padding: '10px 20px', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem' }}>
            → GitHub
          </a>
          <a href="/reports" style={{ border: '1px solid #1e2d3d', color: '#718096', padding: '10px 20px', borderRadius: 6, textDecoration: 'none', fontSize: '0.9rem' }}>
            → Sample Report
          </a>
        </div>
      </section>

      {/* Terminal block */}
      <section style={{ marginBottom: 64 }}>
        <div style={{ background: '#0d1526', border: '1px solid #1e2d3d', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ background: '#111827', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid #1e2d3d' }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff4757', display: 'inline-block' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffa502', display: 'inline-block' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#00ff88', display: 'inline-block' }} />
            <span style={{ color: '#4a5568', fontSize: '0.8rem', marginLeft: 8 }}>terminal</span>
          </div>
          <div style={{ padding: '20px 24px', fontSize: '0.875rem', lineHeight: 2 }}>
            <p><span style={{ color: '#00ff88' }}>asen@kali</span><span style={{ color: '#4a5568' }}>:~$</span> <span style={{ color: '#e2e8f0' }}>cat about.txt</span></p>
            <p style={{ color: '#718096' }}>Name        : Aakriti Sen</p>
            <p style={{ color: '#718096' }}>Role        : Penetration Tester (Entry Level)</p>
            <p style={{ color: '#718096' }}>OS          : Kali Linux 2024</p>
            <p style={{ color: '#718096' }}>Focus       : Web App Security, Network Pentesting</p>
            <p style={{ color: '#718096' }}>Platforms   : TryHackMe, HackTheBox, OverTheWire</p>
            <p style={{ color: '#718096' }}>GitHub      : AakritiSenThakuri</p>
            <p style={{ color: '#718096' }}>Status      : <span style={{ color: '#00ff88' }}>Actively learning · Open to opportunities</span></p>
            <p style={{ marginTop: 8 }}><span style={{ color: '#00ff88' }}>asen@kali</span><span style={{ color: '#4a5568' }}>:~$</span> <span className="cursor" /></p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section style={{ marginBottom: 64 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 8 }}>
          <span style={{ color: '#00ff88' }}>#</span> Skills in Progress
        </h2>
        <p style={{ color: '#4a5568', fontSize: '0.85rem', marginBottom: 28 }}>Honest self-assessment — updated as I learn</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {skills.map(s => (
            <div key={s.name} className="card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{s.name}</span>
                <span className="tag">{s.category}</span>
              </div>
              <div style={{ background: '#1e2d3d', borderRadius: 4, height: 6 }}>
                <div style={{ height: '100%', width: `${s.level}%`, background: 'linear-gradient(90deg, #00cc6a, #00ff88)', borderRadius: 4 }} />
              </div>
              <p style={{ color: '#4a5568', fontSize: '0.75rem', marginTop: 6 }}>{s.level}% — actively practicing</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section style={{ marginBottom: 64 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 28 }}>
          <span style={{ color: '#00ff88' }}>#</span> Training Platforms
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {platforms.map(p => (
            <div key={p.name} className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ color: p.color, fontWeight: 700 }}>{p.name}</span>
                <span className="tag" style={{ borderColor: p.color, color: p.color, background: `${p.color}15` }}>{p.status}</span>
              </div>
              <p style={{ color: '#718096', fontSize: '0.85rem', lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 28 }}>
          <span style={{ color: '#00ff88' }}>#</span> Roadmap
        </h2>
        <div className="card" style={{ padding: '24px' }}>
          {roadmap.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < roadmap.length - 1 ? '1px solid #1e2d3d' : 'none' }}>
              <span style={{ width: 20, height: 20, border: '1px solid #1e2d3d', borderRadius: 4, background: r.done ? '#00ff88' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.7rem', color: '#000' }}>
                {r.done ? '✓' : ''}
              </span>
              <span style={{ color: r.done ? '#00ff88' : '#718096', fontSize: '0.9rem' }}>{r.item}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
