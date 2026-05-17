import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ComplianceWatch – Monitor Employee Social Posts",
  description: "AI-powered social media compliance monitoring for HR teams and compliance officers. Detect policy violations before they become legal risks."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f05631c6-0525-488a-ad26-0eae3683a112"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
