const findings = [
  {
    id: 'VULN-001',
    title: 'Anonymous FTP Login Enabled',
    severity: 'High',
    cvss: '7.5',
    service: 'FTP / Port 21',
    desc: 'The FTP service on the target allows unauthenticated (anonymous) login. An attacker can read and potentially write files without any credentials.',
    steps: [
      'nmap -sV -p 21 192.168.56.101',
      'ftp 192.168.56.101 (user: anonymous, pass: anything)',
      'ls -la (directory listing returned)',
    ],
    remediation: 'Disable anonymous FTP access. If FTP is required, enforce authentication and restrict to specific users. Consider switching to SFTP.',
  },
  {
    id: 'VULN-002',
    title: 'Telnet Service Exposed',
    severity: 'Critical',
    cvss: '9.8',
    service: 'Telnet / Port 23',
    desc: 'Telnet transmits all data including credentials in plaintext. An attacker with network access can intercept login sessions using a packet sniffer.',
    steps: [
      'nmap -p 23 192.168.56.101 (port open)',
      'telnet 192.168.56.101 (shell access)',
      'Wireshark capture shows credentials in clear text',
    ],
    remediation: 'Disable Telnet immediately. Replace with SSH (port 22) for all remote administration.',
  },
  {
    id: 'VULN-003',
    title: 'Apache Web Server Version Disclosure',
    severity: 'Low',
    cvss: '3.7',
    service: 'HTTP / Port 80',
    desc: 'The Apache web server returns its full version number in HTTP response headers. This allows attackers to identify known CVEs for the exact version in use.',
    steps: [
      'curl -I http://192.168.56.101',
      'Server: Apache/2.2.8 (visible in response headers)',
    ],
    remediation: 'Set "ServerTokens Prod" and "ServerSignature Off" in Apache configuration to suppress version information.',
  },
]

const severityColor: Record<string, string> = {
  Critical: '#ff4757',
  High: '#ffa502',
  Medium: '#f1c40f',
  Low: '#00ff88',
  Info: '#00d4ff',
}

export default function Reports() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>

      <div style={{ marginBottom: 48 }}>
        <p style={{ color: '#4a5568', fontSize: '0.9rem', marginBottom: 12 }}>
          <span style={{ color: '#00ff88' }}>$</span> ls reports/
        </p>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>
          Pentest <span style={{ color: '#00ff88' }}>Reports</span>
        </h1>
        <p style={{ color: '#718096', lineHeight: 1.7, maxWidth: 640 }}>
          Sample penetration test report against a fictional target environment (Metasploitable 2 lab VM).
          Written in professional format — the same structure used in real engagements.
        </p>
      </div>

      {/* Report header card */}
      <div className="card" style={{ padding: '28px', marginBottom: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
          <div>
            <p style={{ color: '#4a5568', fontSize: '0.8rem', marginBottom: 4 }}>REPORT TITLE</p>
            <p style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1.1rem' }}>Internal Network Penetration Test</p>
          </div>
          <span className="tag-red">Sample / Training Report</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {[
            ['Target', 'Metasploitable 2 (Lab VM)'],
            ['IP Range', '192.168.56.0/24'],
            ['Test Type', 'Black-box'],
            ['Tester', 'Aakriti Sen'],
            ['Date', '2025-05-09'],
            ['Scope', 'Host-only lab network'],
          ].map(([label, value]) => (
            <div key={label as string}>
              <p style={{ color: '#4a5568', fontSize: '0.75rem', marginBottom: 4 }}>{label as string}</p>
              <p style={{ color: '#00d4ff', fontSize: '0.875rem' }}>{value as string}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Severity summary */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.2rem', marginBottom: 20 }}>
          <span style={{ color: '#00ff88' }}>#</span> Finding Summary
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {[
            { sev: 'Critical', count: 1 },
            { sev: 'High', count: 1 },
            { sev: 'Medium', count: 0 },
            { sev: 'Low', count: 1 },
            { sev: 'Info', count: 0 },
          ].map(s => (
            <div key={s.sev} className="card" style={{ padding: '16px', textAlign: 'center' }}>
              <p style={{ color: severityColor[s.sev], fontSize: '1.8rem', fontWeight: 700 }}>{s.count}</p>
              <p style={{ color: '#4a5568', fontSize: '0.75rem', marginTop: 4 }}>{s.sev}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Executive summary */}
      <div className="card" style={{ padding: '24px', marginBottom: 40 }}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.1rem', marginBottom: 16 }}>
          <span style={{ color: '#00ff88' }}>01.</span> Executive Summary
        </h2>
        <p style={{ color: '#718096', lineHeight: 1.8, fontSize: '0.875rem' }}>
          A black-box penetration test was conducted against a single host in an isolated lab environment running Metasploitable 2.
          The assessment identified <span style={{ color: '#ff4757' }}>3 vulnerabilities</span> across FTP, Telnet, and HTTP services,
          including one Critical and one High severity finding. The most significant risk is the exposed Telnet service transmitting
          credentials in plaintext, which combined with other findings could allow full system compromise by an unauthenticated attacker
          with network access.
        </p>
      </div>

      {/* Findings */}
      <div>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.2rem', marginBottom: 24 }}>
          <span style={{ color: '#00ff88' }}>#</span> Detailed Findings
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {findings.map(f => (
            <div key={f.id} className="card" style={{ padding: '24px', borderLeft: `3px solid ${severityColor[f.severity]}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                <div>
                  <span style={{ color: '#4a5568', fontSize: '0.8rem' }}>{f.id} · {f.service}</span>
                  <h3 style={{ color: '#e2e8f0', fontSize: '1rem', fontWeight: 700, marginTop: 4 }}>{f.title}</h3>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ color: severityColor[f.severity], border: `1px solid ${severityColor[f.severity]}40`, background: `${severityColor[f.severity]}10`, padding: '2px 10px', borderRadius: 4, fontSize: '0.8rem' }}>
                    {f.severity}
                  </span>
                  <span style={{ color: '#4a5568', fontSize: '0.8rem' }}>CVSS {f.cvss}</span>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <p style={{ color: '#4a5568', fontSize: '0.75rem', marginBottom: 6 }}>DESCRIPTION</p>
                <p style={{ color: '#718096', fontSize: '0.875rem', lineHeight: 1.7 }}>{f.desc}</p>
              </div>

              <div style={{ marginBottom: 16 }}>
                <p style={{ color: '#4a5568', fontSize: '0.75rem', marginBottom: 8 }}>REPRODUCTION STEPS</p>
                <div style={{ background: '#060b14', borderRadius: 6, padding: '12px 16px' }}>
                  {f.steps.map((s, i) => (
                    <p key={i} style={{ color: '#00ff88', fontSize: '0.8rem', fontFamily: 'monospace', lineHeight: 1.8 }}>
                      <span style={{ color: '#4a5568' }}>$ </span>{s}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <p style={{ color: '#4a5568', fontSize: '0.75rem', marginBottom: 6 }}>REMEDIATION</p>
                <p style={{ color: '#00d4ff', fontSize: '0.875rem', lineHeight: 1.7 }}>{f.remediation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 48, padding: '20px 24px', border: '1px solid #1e2d3d', borderRadius: 8, color: '#4a5568', fontSize: '0.8rem', lineHeight: 1.7 }}>
        <span style={{ color: '#ffa502' }}>Note:</span> This is a training report written against an intentionally vulnerable lab VM.
        All testing was performed in an isolated environment. No real systems were targeted.
        This report demonstrates professional pentest reporting format.
      </div>

    </div>
  )
}
