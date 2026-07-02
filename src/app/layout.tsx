import type { Metadata } from 'next';
import { Ubuntu } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'João Bastos',
  description: 'Software Engineer',
  icons: {
    icon: '/icon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ubuntu.className} min-h-screen overflow-x-hidden`}
      >
        <Script id="locale-lang" strategy="beforeInteractive">
          {`
            (function () {
              var pathname = window.location.pathname;
              var isPt = pathname === '/pt' || pathname.indexOf('/pt/') === 0;
              document.documentElement.lang = isPt ? 'pt-BR' : 'en';
              document.documentElement.dataset.locale = isPt ? 'pt' : 'en';
            })();
          `}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
