import type { Metadata, Viewport } from 'next';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Akash Patel · Software Developer & Creative Storyteller',
  description:
    'Portfolio of Akash Patel — Information Technology at KIET Group of Institutions. Software Developer, Web Developer, IoT enthusiast and Cinematographer.',
  openGraph: {
    title: 'Akash Patel · Portfolio',
    description: 'Explore the digital projects, engineering skills, and creative cinematography portfolio of Akash Patel.',
    images: ['/stills/face.jpg'],
  },
};

export const viewport: Viewport = { themeColor: '#000000', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
