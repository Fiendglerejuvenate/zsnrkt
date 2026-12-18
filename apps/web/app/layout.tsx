// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liquidation Intelligence | Risk Terminal",
  description:
    "Historical liquidation risk research for Hyperliquid perpetual markets.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
