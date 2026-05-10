import "./globals.css";

export const metadata = {
  title: "Divooline — Distro.ao",
  description: "Plataforma de distribuição musical para artistas angolanos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
