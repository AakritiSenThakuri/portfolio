const tools = [
  { name: 'Kali Linux 2024', category: 'OS', desc: 'Primary attack platform. Running as main OS.', status: 'Active' },
  { name: 'VirtualBox', category: 'Virtualization', desc: 'Hosts vulnerable practice VMs locally.', status: 'Active' },
  { name: 'Nmap', category: 'Recon', desc: 'Network discovery and port scanning.', status: 'Learning' },
  { name: 'Burp Suite Community', category: 'Web Testing', desc: 'HTTP proxy for web app vulnerability testing.', status: 'Learning' },
  { name: 'Metasploit Framework', category: 'Exploitation', desc: 'Exploitation framework. Working through basic modules.', status: 'Learning' },
  { name: 'Wireshark', category: 'Network Analysis', desc: 'Packet capture and protocol analysis.', status: 'Learning' },
  { name: 'Gobuster', category: 'Recon', desc: 'Directory and DNS enumeration.', status: 'Learning' },
  { name: 'Netcat', category: 'Networking', desc: 'TCP connections, reverse shells, banner grabbing.', status: 'Learning' },
]

const practiceTargets = [
  { name: 'Metasploitable 2', type: 'VM', desc: 'Intentionally vulnerable Linux VM. Classic beginner target.', link: 'SourceForge' },
  { name: 'DVWA', type: 'Web App', desc: 'Damn Vulnerable Web Application. Covers OWASP Top 10.', link: 'GitHub' },
  { name: 'VulnHub Machines', type: 'VM', desc: 'Community-built intentionally vulnerable machines.', link: 'vulnhub.com' },
]

const setupSteps = [
  { step: 'Install Kali Linux', detail: 'Bare-metal install on dedicated machine', done: true },
  { step: 'Install VirtualBox + Guest Additions', detail: 'For running isolated lab VMs', done: true },
  { step: 'Download Metasploitable 2', detail: 'Classic vulnerable practice target', done: false },
  { step: 'Set up isolated host-only network', detail: 'Prevents lab traffic from hitting real network', done: false },
  { step: 'Set up DVWA in Docker', detail: 'Web app testing target', done: false },
  { step: 'Document first full attack chain', detail: 'Recon → exploitation → privilege escalation', done: false },
]

export default function Lab() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>

      <div style={{ marginBottom: 48 }}>
        <p style={{ color: '#4a5568', fontSize: '0.9rem', marginBottom: 12 }}>
          <span style={{ color: '#00ff88' }}>$</span> cat /etc/lab-setup
        </p>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>
          Home <span style={{ color: '#00ff88' }}>Lab</span>
        </h1>
        <p style={{ color: '#718096', lineHeight: 1.7, maxWidth: 600 }}>
          My personal practice environment. Everything here is legal, isolated, and intentionally vulnerable.
          A home lab is how you build real skill without waiting for a job to give you experience.
        </p>
      </div>

      {/* Lab diagram (text-based) */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.2rem', marginBottom: 20 }}>
          <span style={{ color: '#00ff88' }}>#</span> Network Topology (in progress)
        </h2>
        <div className="card" style={{ padding: '24px', fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: 2 }}>
          <p style={{ color: '#4a5568' }}># Target architecture — building this out</p>
          <p style={{ color: '#00ff88' }}>┌─────────────────────────────────────────────────┐</p>
          <p style={{ color: '#00ff88' }}>│              HOST-ONLY NETWORK (192.168.56.0/24) │</p>
          <p style={{ color: '#00ff88' }}>├─────────────────────────────────────────────────┤</p>
          <p style={{ color: '#e2e8f0' }}>│  Kali Linux (attacker)    192.168.56.10          │</p>
          <p style={{ color: '#e2e8f0' }}>│  Metasploitable 2 (target) 192.168.56.101        │</p>
          <p style={{ color: '#e2e8f0' }}>│  DVWA (web target)         192.168.56.102        │</p>
          <p style={{ color: '#4a5568' }}>│  [more targets to come...]                       │</p>
          <p style={{ color: '#00ff88' }}>└─────────────────────────────────────────────────┘</p>
          <p style={{ color: '#4a5568', marginTop: 8 }}># Isolated — no internet access from lab VMs</p>
        </div>
      </div>

      {/* Tools */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 24 }}>
          <span style={{ color: '#00ff88' }}>#</span> Toolbox
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {tools.map(t => (
            <div key={t.name} className="card" style={{ padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem' }}>{t.name}</span>
                <span className={t.status === 'Active' ? 'tag' : 'tag-cyan'}>{t.status}</span>
              </div>
              <p style={{ color: '#4a5568', fontSize: '0.75rem', marginBottom: 6 }}>{t.category}</p>
              <p style={{ color: '#718096', fontSize: '0.82rem', lineHeight: 1.6 }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Practice targets */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 24 }}>
          <span style={{ color: '#00ff88' }}>#</span> Practice Targets
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {practiceTargets.map(t => (
            <div key={t.name} className="card" style={{ padding: '18px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <span className="tag-red" style={{ flexShrink: 0 }}>{t.type}</span>
              <div>
                <p style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 4 }}>{t.name}</p>
                <p style={{ color: '#718096', fontSize: '0.85rem' }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Setup checklist */}
      <div>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.4rem', marginBottom: 24 }}>
          <span style={{ color: '#00ff88' }}>#</span> Lab Setup Progress
        </h2>
        <div className="card" style={{ padding: '24px' }}>
          {setupSteps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: i < setupSteps.length - 1 ? '1px solid #1e2d3d' : 'none', alignItems: 'flex-start' }}>
              <span style={{ width: 20, height: 20, border: '1px solid', borderColor: s.done ? '#00ff88' : '#1e2d3d', borderRadius: 4, background: s.done ? '#00ff88' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.7rem', color: '#000', marginTop: 2 }}>
                {s.done ? '✓' : ''}
              </span>
              <div>
                <p style={{ color: s.done ? '#00ff88' : '#e2e8f0', fontSize: '0.9rem', fontWeight: 600 }}>{s.step}</p>
                <p style={{ color: '#4a5568', fontSize: '0.8rem', marginTop: 2 }}>{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
