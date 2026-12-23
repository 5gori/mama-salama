import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function Certification() {
  return (
    <div className="min-h-screen bg-mama-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-mama-rose hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Safe Space Certification</h1>
        <p className="text-gray-400 mb-10 text-lg">A visible standard that tells women this place has been reviewed and meets clear safety criteria.</p>
        <div className="space-y-4">
          {['Lighting and visibility assessment','Female staff presence and training review','Access control and emergency routes','Incident response procedures','Ongoing monitoring and re-certification'].map(item => (
            <div key={item} className="glass rounded-2xl p-5 flex items-center gap-4"><CheckCircle className="w-6 h-6 text-mama-rose flex-shrink-0" /><span className="text-gray-200">{item}</span></div>
          ))}
        </div>
        <p className="mt-10 text-gray-500 text-sm">Certification is independent. Venues display the MAMA SALAMA mark only after successful audit and agreement to standards.</p>
      </div>
    </div>
  );
}
