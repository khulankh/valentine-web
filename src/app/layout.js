import "./globals.css";

export const metadata = {
  title: "Valentine Website 💖",
  description: "Happy Valentine's Day",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
