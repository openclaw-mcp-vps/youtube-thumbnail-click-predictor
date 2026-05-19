import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThumbnailAI – Predict CTR Before You Publish",
  description: "AI analyzes your YouTube thumbnails against top performers in your niche to predict click-through rates and suggest improvements."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="dd7a7e57-5416-456b-b447-ba65c6bed0bd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
