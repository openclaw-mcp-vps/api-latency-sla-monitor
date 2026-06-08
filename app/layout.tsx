import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Latency SLA Monitor — Real-Time SLA Breach Alerts",
  description: "Monitor API response times against SLA thresholds and get instant alerts via Slack, email, or webhooks when performance degrades."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d8032f2b-66dc-4782-814d-bc2fe7a6ec28"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
