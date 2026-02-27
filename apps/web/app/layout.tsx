
// Imported React to resolve namespace error in React.ReactNode
import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { TRPCQueryProvider } from "@repo/api";
import { TenantProvider } from "../contexts/TenantContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ReAgentPro - Premium Real Estate Platform",
  description: "The modern platform for agents, teams, and brokerages. Build your empire with AI-powered transparency and MLS deep-indexing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={inter.className}>
        <TRPCQueryProvider>
          <TenantProvider>
            <div id="root" style={{ height: "100%" }}>
              {children}
            </div>
          </TenantProvider>
        </TRPCQueryProvider>
        <Script
          src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
          crossOrigin=""
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
