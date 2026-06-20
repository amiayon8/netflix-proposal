import './globals.css';
import { ModalProvider } from '../context/ModalContext';
import GlobalOverlays from '../components/GlobalOverlays';

export const metadata = {
  title: 'Netflix',
  description: 'Netflix clone, made using Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ModalProvider>
          {children}
          <GlobalOverlays />
        </ModalProvider>
      </body>
    </html>
  );
}
