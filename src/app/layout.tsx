import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Resonant Wire Antennas — Field Reference',
  description:
    'An illustrated field reference of resonant HF wire antennas: geometry, polarization, takeoff angle, footprint, bandwidth, efficiency, and mission, with schematics and pros/cons for each.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Saira:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
