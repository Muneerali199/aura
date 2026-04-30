import type {Metadata} from 'next';
import { Noto_Serif, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  variable: '--font-noto-serif',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'AURA - Where luxury finds you',
  description: 'Brutalist Luxury Mobile Experience',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className={`${notoSerif.variable} ${spaceGrotesk.variable} bg-black font-sans antialiased text-on-background selection:bg-primary-container selection:text-on-primary-container`}>
        {children}
        <Script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
