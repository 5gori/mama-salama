import Link from 'next/link';
import { ArrowLeft, Mic, Camera, MapPin, Users } from 'lucide-react';

export default function Technology() {
  return (
    <div className="min-h-screen bg-mama-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-mama-rose hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">AI Safety Layer</h1>
        <p className="text-gray-400 mb-12">Tools that work in the languages and situations women actually use.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{icon:Mic,title:'Sheng & Swahili Voice Panic',desc:'Speak naturally. The system understands, locates, and alerts the nearest trusted female team.'},{icon:Camera,title:'Venue Vision Audits',desc:'Imagery and descriptions analysed for lighting, access, and staffing patterns.'},{icon:MapPin,title:'Safe Route Scoring',desc:'Routes assessed for lighting, crowd density, and historical incidents.'},{icon:Users,title:'Coordinated Dispatch',desc:'Alerts flow to trained teams and, when needed, to police partners.'}].map(t => (
            <div key={t.title} className="glass rounded-3xl p-8"><t.icon className="w-10 h-10 text-mama-rose mb-4" /><h3 className="text-2xl font-semibold mb-3">{t.title}</h3><p className="text-gray-300">{t.desc}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
