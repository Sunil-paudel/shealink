import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SHEA Link | Skyline Higher Education Academy',
    template: '%s | SHEA Link'
  },
  description: 'Official student and parent portal for SHEA (Skyline Higher Education Academy), a premier institution specializing in Artificial Intelligence and Cybersecurity.',
  keywords: ['SHEA', 'Skyline Higher Education Academy', 'AI Education', 'Cybersecurity School', 'Higher Secondary AI', 'Student Portal'],
  authors: [{ name: 'SHEA Administration' }],
  creator: 'SHEA Tech Team',
  publisher: 'Skyline Higher Education Academy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'SHEA Link | AI & Cybersecurity Education',
    description: 'Developing the next generation of tech leaders through hands-on AI and Cybersecurity training.',
    url: 'https://shea.edu.au',
    siteName: 'SHEA Link',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHEA Link | AI & Cybersecurity Education',
    description: 'Official portal for Skyline Higher Education Academy students and parents.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#396BAC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
