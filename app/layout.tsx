import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const title = "Abdul Qadeer | Senior Software Engineer & React Native Team Lead";
const description =
  "Explore Abdul Qadeer’s published iOS and Android apps, React Native team leadership, and full-stack work. Available for remote engineering roles and client projects.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Abdul Qadeer",
    "Senior Software Engineer",
    "Full-Stack Developer",
    "React Native Team Lead",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Hostinger",
    "React Native Engineer",
    "React Native Developer",
    "Mobile Team Lead",
    "TypeScript",
    "iOS",
    "Android",
    "Karachi",
    "Remote",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
