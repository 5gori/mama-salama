import Link from 'next/link';
import { ArrowLeft, Shield, Users, Lock } from 'lucide-react';

export default function Compliance() {
  return (
    <div className="min-h-screen bg-mama-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-mama-rose hover:underline"><ArrowLeft className="w-4 h-4" /> Back</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-8">Trust & Compliance</h1>
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 flex gap-4"><Shield className="w-8 h-8 text-mama-rose flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">Licensed Operations</h3><p className="text-gray-300">All security personnel operate under PSRA frameworks. We coordinate with the National Police Service.</p></div></div>
          <div className="glass rounded-2xl p-6 flex gap-4"><Lock className="w-8 h-8 text-mama-rose flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">Data Protection</h3><p className="text-gray-300">Full compliance with the Data Protection Act (ODPC). Personal data is handled with care and purpose limitation.</p></div></div>
          <div className="glass rounded-2xl p-6 flex gap-4"><Users className="w-8 h-8 text-mama-rose flex-shrink-0" /><div><h3 className="text-xl font-semibold mb-2">No Vigilante Response</h3><p className="text-gray-300">We do not encourage or enable independent action. All escalation goes through trained teams and official channels.</p></div></div>
        </div>
      </div>
    </div>
  );
}
