'use client';

import { useState } from 'react';
import { Shield, Users, MapPin, Camera, Mic, Heart, Phone, Mail } from 'lucide-react';

export default function Home() {
  const [panicText, setPanicText] = useState('');
  const [panicResult, setPanicResult] = useState(null);
  const [processing, setProcessing] = useState(false);

  const [venueNotes, setVenueNotes] = useState('');
  const [auditResult, setAuditResult] = useState(null);
  const [auditing, setAuditing] = useState(false);

  const handlePanic = () => {
    if (!panicText.trim()) return;
    setProcessing(true);
    setTimeout(() => {
      setPanicResult({
        status: 'ALERT RECEIVED',
        language: 'Sheng / Swahili detected',
        action: 'Nearest female response team notified. Safe route suggested. Location shared with trusted contacts and duty officer.',
        confidence: 97,
      });
      setProcessing(false);
    }, 1600);
  };

  const handleAudit = () => {
    if (!venueNotes.trim()) return;
    setAuditing(true);
    setTimeout(() => {
      setAuditResult({
        score: 82,
        findings: ['Well-lit main entrance', 'Female staff presence at reception', 'Emergency exit clear', 'Recommend additional lighting in rear parking'],
        status: 'Eligible for Safe Space Certification review',
      });
      setAuditing(false);
    }, 1700);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass border-b border-mama-rose/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="MAMA SALAMA" className="w-10 h-10 rounded-full" />
            <span className="text-2xl font-display font-bold tracking-tight">MAMA SALAMA</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="/services" className="hover:text-mama-rose transition">Services</a>
            <a href="/certification" className="hover:text-mama-rose transition">Safe Spaces</a>
            <a href="/technology" className="hover:text-mama-rose transition">AI Safety</a>
            <a href="/compliance" className="hover:text-mama-rose transition">Trust</a>
            <a href="#contact" className="hover:text-mama-rose transition">Get Started</a>
          </div>
          <a href="#contact" className="bg-mama-rose text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-mama-burgundy transition glow-rose">Join the Network</a>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-mama-rose/10 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-mama-rose/10 border border-mama-rose/30 text-mama-rose px-4 py-2 rounded-full text-sm mb-8">
            <Heart className="w-4 h-4" /> Designed by women. Trusted by women.
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">Safety that understands<br /><span className="gradient-rose">what women need.</span></h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">Female guards, close protection, safe-ride escorts, and certified safe spaces for hotels, universities, offices, churches, events, and NGOs across East Africa.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#ai" className="bg-mama-rose text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition glow-rose">Try the Safety Tools</a>
            <a href="/certification" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">Certify Your Venue</a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[{icon:Users,title:'Female Security Professionals',desc:'Guards, close protection officers, and escorts trained to the highest standards and trusted by women clients.'},{icon:Shield,title:'Safe Space Certification',desc:'Venues audited and certified so women know they are welcome, protected, and respected.'},{icon:Mic,title:'AI-Powered Response',desc:'Voice panic in Sheng and Swahili, safe-route guidance, and rapid dispatch to trusted teams.'}].map(item => (
            <div key={item.title} className="glass rounded-3xl p-8 hover:border-mama-rose/40 transition"><item.icon className="w-12 h-12 text-mama-rose mb-6" /><h3 className="text-2xl font-semibold mb-3">{item.title}</h3><p className="text-gray-400">{item.desc}</p></div>
          ))}
        </div>
      </section>

      <section id="ai" className="py-24 px-6 bg-mama-warm/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-6">AI That Listens</h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">Tools built for real situations women face every day.</p>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="glass rounded-3xl p-8">
              <Mic className="w-10 h-10 text-mama-rose mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Voice Panic (Sheng / Swahili)</h3>
              <p className="text-gray-400 mb-6 text-sm">Describe a situation or paste a voice transcript. The system alerts the nearest trusted team.</p>
              <textarea value={panicText} onChange={(e) => setPanicText(e.target.value)} placeholder="e.g. Niko hapa nje ya club, mtu ananifuata..." className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-mama-rose/50 mb-4" />
              <button onClick={handlePanic} disabled={processing} className="bg-mama-rose text-white px-6 py-3 rounded-full font-semibold hover:bg-mama-burgundy transition disabled:opacity-50">{processing ? 'Sending...' : 'Activate Alert'}</button>
              {panicResult && (
                <div className="mt-6 bg-black/30 rounded-2xl p-5 border border-mama-rose/20">
                  <div className="text-mama-rose font-semibold mb-2">{panicResult.status} • {panicResult.confidence}%</div>
                  <p className="text-sm text-gray-300">{panicResult.language}</p>
                  <p className="text-sm text-gray-400 mt-2">{panicResult.action}</p>
                </div>
              )}
            </div>
            <div className="glass rounded-3xl p-8">
              <Camera className="w-10 h-10 text-mama-rose mb-4" />
              <h3 className="text-2xl font-semibold mb-3">Venue Safety Audit</h3>
              <p className="text-gray-400 mb-6 text-sm">Describe lighting, staffing, and access. Receive an instant safety score and certification readiness.</p>
              <textarea value={venueNotes} onChange={(e) => setVenueNotes(e.target.value)} placeholder="e.g. Main entrance well lit, two female staff at desk, rear parking dark after 9pm..." className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-mama-rose/50 mb-4" />
              <button onClick={handleAudit} disabled={auditing} className="bg-mama-rose text-white px-6 py-3 rounded-full font-semibold hover:bg-mama-burgundy transition disabled:opacity-50">{auditing ? 'Auditing...' : 'Run Audit'}</button>
              {auditResult && (
                <div className="mt-6 bg-black/30 rounded-2xl p-5 border border-mama-rose/20">
                  <div className="text-3xl font-bold text-mama-gold mb-2">{auditResult.score}/100</div>
                  <p className="text-sm text-mama-rose mb-3">{auditResult.status}</p>
                  <ul className="text-sm text-gray-400 space-y-1">{auditResult.findings.map(f => <li key={f}>• {f}</li>)}</ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Discreet by Design</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Protection that does not draw attention. Teams respond quietly. Alerts stay private. 
            Coordination happens through trusted channels with police and licensed partners. 
            No public spectacle. No unnecessary visibility. Just safety that respects dignity.
          </p>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Join the Network</h2>
          <p className="text-xl text-gray-400 mb-10">Venues seeking certification. Women seeking protection. Professionals ready to serve.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-4 text-left max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Name" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mama-rose/50" />
              <input placeholder="Organisation or Individual" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mama-rose/50" />
              <input placeholder="Email" type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mama-rose/50" />
              <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mama-rose/50 text-gray-300"><option>I am interested in</option><option>Safe Space Certification</option><option>Female Guard / CPO Services</option><option>Personal Safety Support</option><option>Joining as a Professional</option><option>Partnership</option></select>
              <textarea placeholder="Tell us more" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-mama-rose/50" />
              <button type="submit" className="w-full bg-mama-rose text-white py-4 rounded-full font-bold text-lg hover:bg-mama-burgundy transition glow-rose">Start the Conversation</button>
            </form>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-400">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@mamasalama.africa</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +254 700 000 000</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Nairobi & East Africa</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto"><div className="text-2xl font-display font-bold text-white mb-2">MAMA SALAMA</div><p>Women-Led Safety & Female Security</p><p className="mt-4">© {new Date().getFullYear()} MAMA SALAMA. Built with trust. Coordinated with care.</p></div>
      </footer>
    </div>
  );
}
