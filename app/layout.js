import './globals.css';

export const metadata = {
  title: 'Guia Android Studio | Inicie seu app',
  description:
    'Passo a passo prático para planejar, criar, testar e publicar um aplicativo Android usando o Android Studio.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

