import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diagnóstico de Madurez de Marketing | Adlens',
  description: 'Diagnóstico de madurez de marketing para anunciantes.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
