import "./globals.css";
import SwRegister from "./SwRegister";

export const metadata = { title: "NammaRoute – speak, get your bus", description: "Voice-first bus route assistant (demo)", manifest: "/manifest.webmanifest" };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0B5D55" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<SwRegister /></body>
    </html>
  );
}
