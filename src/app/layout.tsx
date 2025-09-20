import React from "react";
import "./globals.css";   // ❌ "../globals.css" مت لکھیں

export const metadata = {
  title: "Stylish Project Blue-Purple",
  description: "A stylish Next.js project with gradient theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </header>
        {children}
        <footer>© 2025 Stylish Project. All rights reserved.</footer>
      </body>
    </html>
  );
}
