import type { Metadata, Viewport } from "next";
import { DemoProvider } from "@/components/demo/DemoProvider";
import { ToastViewport } from "@/components/demo/ToastViewport";
import "./globals.css";

export const metadata: Metadata = {
  title: "BARBER KOZIM OS",
  description: "Premium bilingual salon-management MVP for BARBER KOZIM in Kokand.",
  applicationName: "BARBER KOZIM OS",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171513",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>
        <DemoProvider>
          {children}
          <ToastViewport />
        </DemoProvider>
      </body>
    </html>
  );
}
