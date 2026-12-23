import './globals.css';
import { Inter, Fraunces } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' });

export const metadata = {
  icons: { icon: '/logo.svg' },
  title: 'MAMA SALAMA — Women-Led Safety',
  description: 'Safe spaces, female security professionals, and AI-powered protection designed by women, for women across East Africa and beyond.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-mama-deep text-white antialiased">{children}</body>
    </html>
  );
}
