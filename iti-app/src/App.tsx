import React, { useState, useEffect } from 'react'
import './App.css'

interface Skill {
  credential_id: string;
  student_id: string;
  student_name: string;
  trade: string;
  skill_domain: string;
  machine_name: string;
  competency_level: number;
  issue_date: string;
  tx_hash: string;
  sync_status: string;
  institution_name?: string;
}

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    // Try to fetch for a specific student ID
    fetch('http://127.0.0.1:3001/api/skills/S2942')
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(data => {
        console.log('Fetched data:', data);
        if (data.length === 0) {
            // If S2942 not found, try getting all skills and picking first student
            return fetch('http://127.0.0.1:3001/api/skills')
                .then(res => res.json())
                .then(allData => {
                    if (allData.length > 0) {
                        const firstStudentId = allData[0].student_id;
                        return fetch(`http://127.0.0.1:3001/api/skills/${firstStudentId}`).then(res => res.json());
                    }
                    return [];
                });
        }
        return data;
      })
      .then(data => {
        setSkills(data);
        if (data.length > 0) {
          setStudent({
            name: data[0].student_name,
            roll: data[0].student_id,
            institution: data[0].institution_name || 'National Skill Development Institute'
          });
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch skills:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div style={{ padding: '5rem', textAlign: 'center', background: '#f0f4f8', minHeight: '100vh' }}>
        <h2 style={{ color: '#003366' }}>Initializing ITI Skill Passport...</h2>
        <p>Connecting to Blockchain Verification Registry</p>
    </div>
  );

  if (error) return (
    <div style={{ padding: '5rem', textAlign: 'center', color: '#e53e3e' }}>
        <h2>System Connection Error</h2>
        <p>{error}</p>
        <p>Please ensure the backend server is running on port 3001 (http://127.0.0.1:3001).</p>
        <button className="btn-gov" onClick={() => window.location.reload()}>Retry Connection</button>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Official Top Bar */}
      <div className="gov-top-bar"></div>

      {/* Header Section */}
      <header className="gov-header">
        <div className="container flex space-between">
          <div className="flex" style={{ gap: '1.5rem' }}>
            <div style={{ borderRight: '1px solid #E2E8F0', paddingRight: '1.5rem' }}>
              <div style={{ width: '50px', height: '60px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', textAlign: 'center', fontWeight: 'bold' }}>
                सत्यमेव <br/> जयते
              </div>
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, margin: 0, color: '#333' }}>कौशल विकास और उद्यमशीलता मंत्रालय</p>
              <h2 style={{ fontSize: '1.25rem', margin: '0.1rem 0' }}>Ministry of Skill Development and Entrepreneurship</h2>
              <p style={{ fontSize: '0.75rem', margin: 0, color: 'var(--text-muted)' }}>Government of India | भारत सरकार</p>
            </div>
          </div>
          <div className="flex">
             <button className="btn-gov btn-secondary">English</button>
             <button className="btn-gov">Login</button>
          </div>
        </div>
      </header>

      {/* Breadcrumbs / Sub-header */}
      <div style={{ backgroundColor: '#EDF2F7', padding: '0.5rem 0', borderBottom: '1px solid #CBD5E0' }}>
        <div className="container">
          <p style={{ fontSize: '0.75rem', color: '#4A5568' }}>Home &gt; Student Dashboard &gt; Verifiable Skill Passport</p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="container" style={{ marginTop: '2rem', flex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>

          <section>
            <div className="gov-card">
              <div className="flex space-between" style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0 }}>Student Profile | छात्र प्रोफाइल</h3>
                <span className="badge-formal badge-verified">Blockchain Verified Graduate</span>
              </div>
              <div className="flex" style={{ alignItems: 'flex-start', gap: '2rem' }}>
                <div style={{ width: '120px', height: '140px', backgroundColor: '#F7FAFC', border: '1px solid #CBD5E0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="#CBD5E0"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08c-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                </div>
                <div style={{ flex: 1 }}>
                  <table style={{ width: '100%', fontSize: '0.9rem', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr>
                        <td style={{ padding: '0.4rem 0', color: 'var(--text-muted)', width: '140px' }}>Name (नाम):</td>
                        <td style={{ fontWeight: 700 }}>{student?.name || 'Mayank S Gohil'}</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.4rem 0', color: 'var(--text-muted)' }}>Roll Number:</td>
                        <td>{student?.roll || 'ITI-2024-8842'}</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.4rem 0', color: 'var(--text-muted)' }}>Institution:</td>
                        <td>{student?.institution || 'National Skill Development Institute'}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '1.5rem' }}>
                    <button className="btn-gov" style={{ marginRight: '1rem' }}>View QR Passport</button>
                    <button className="btn-gov btn-secondary">Download Verified ID</button>
                  </div>
                </div>
              </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Blockchain-Backed Skill Badges</h3>
            <div className="grid">
              {skills.map(skill => (
                <div key={skill.credential_id} className="gov-card" style={{ marginBottom: 0 }}>
                  <div className="flex space-between" style={{ marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--primary-blue)', fontWeight: 700 }}>BLOCK: {skill.tx_hash.slice(0, 8).toUpperCase()}</span> 
                    <span className={`badge-formal ${skill.sync_status === 'synced' ? 'badge-verified' : ''}`}>
                      {skill.sync_status === 'synced' ? 'On-Chain' : 'Pending'}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{skill.skill_domain}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Machine: {skill.machine_name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Competency: <strong>Level {skill.competency_level}/4</strong></p>
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #F1F5F9', fontSize: '0.75rem' }}>
                    Issued: <strong>{skill.issue_date}</strong>
                    <br/>
                    <a href={`#`} style={{ color: 'var(--primary-blue)', textDecoration: 'none', fontSize: '0.65rem' }}>Verify on Polygon ↗</a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside>
            <div className="gov-card">
              <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>Micro-Skill QR Scan</h4>
              <div className="qr-container">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=ITI-SKILL-PASS-${student?.roll}&margin=5`}
                  alt="QR Code"
                  style={{ width: '100%', maxWidth: '160px' }}
                />
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.75rem', textAlign: 'center' }}>
                Scan to instantly verify specific machine competencies without wallet login.
              </p>
              <button className="btn-gov" style={{ width: '100%', marginTop: '1rem' }}>Export Skill Slab</button>
            </div>

            <div className="gov-card">
              <h4>Notifications</h4>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>Polygon Network Sync successful.</li>
                <li style={{ marginBottom: '0.5rem' }}>New "CNC Operation" badge available for issuance.</li>
                <li style={{ color: '#E53E3E', fontWeight: 700 }}>Trust Score: 98% (Excellent)</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="gov-footer">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem' }}>
            <div>
              <h4 style={{ color: 'white' }}>Quick Links</h4>
              <p>National Portal of India</p>
              <p>Ministry Dashboard</p>
              <p>RTI Disclosure</p>
            </div>
            <div>
              <h4 style={{ color: 'white' }}>Contact Us</h4>
              <p>Digital Skill Bhawan, New Delhi</p>
              <p>Helpline: 1800-Skill-Now</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p>© 2026 Ministry of Skill Development, Govt. of India</p>
              <p>Designed and Managed by NIC (National Informatics Centre)</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
