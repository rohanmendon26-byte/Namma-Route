import "./globals.css";

export const metadata = { title: "NammaRoute – speak, get your bus", description: "Voice-first bus route assistant (demo)" };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0B5D55" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
