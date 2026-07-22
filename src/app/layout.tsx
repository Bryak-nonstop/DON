import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'TOEFL Trainer — Reading & Writing',
  description: 'Тренажёр разделов Reading и Writing формата TOEFL iBT (2026).',
};

const NAV = [
  { href: '/', label: 'Обзор' },
  { href: '/practice', label: 'Тренировка' },
  { href: '/exam', label: 'Пробник' },
  { href: '/history', label: 'История' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-5">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-bold tracking-tight text-peri">TOEFL</span>
              <span className="text-sm font-semibold">Trainer</span>
            </Link>
            <nav className="flex items-center gap-1">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-peri-soft hover:text-ink"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-5 pb-10 pt-4 text-xs text-muted">
          Задания оригинальные, написаны для этого тренажёра в формате TOEFL iBT. Не аффилировано с
          ETS. Баллы — ориентировочные, не официальные.
        </footer>
      </body>
    </html>
  );
}
