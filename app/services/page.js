import Link from 'next/link';
import { ArrowLeft, Users, Shield, MapPin, Heart } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen bg-mama-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-mama-rose hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Services</h1>
        <p className="text-gray-400 mb-12 text-lg">Protection designed around how women actually live and move.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{icon:Users,title:'Female Guards & CPOs',desc:'Professionally trained women providing static guarding, close protection, and event security.'},{icon:MapPin,title:'Safe-Ride Escorts',desc:'Trusted escorts for travel between venues, campuses, offices, and homes.'},{icon:Shield,title:'Safe Space Certification',desc:'Independent audits and certification for hotels, universities, offices, churches, and events.'},{icon:Heart,title:'Personal Safety Network',desc:'Ongoing support, check-ins, and rapid response for individuals and organisations.'}].map(s => (
            <div key={s.title} className="glass rounded-3xl p-8"><s.icon className="w-10 h-10 text-mama-rose mb-4" /><h3 className="text-2xl font-semibold mb-3">{s.title}</h3><p className="text-gray-300">{s.desc}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
