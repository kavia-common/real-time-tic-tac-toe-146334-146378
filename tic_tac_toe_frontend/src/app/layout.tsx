import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ocean Tic Tac Toe",
  description: "A simple web-based Tic Tac Toe game enabling two users to play against each other in real-time.",
  applicationName: "Ocean Tic Tac Toe",
  authors: [{ name: "Kavia Generated" }],
  themeColor: "#2563EB",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="container-pro" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
