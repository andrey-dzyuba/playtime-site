import "./globals.css";

export const metadata = {
  title: "PLAY TIME",
  description: "Прокат PlayStation 5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}