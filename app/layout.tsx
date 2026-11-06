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

export const metadata: Metadata = {
  title: "Abdul Qadeer | Senior Software Engineer & React Native Team Lead",
  description:
    "Senior Software Engineer with 5+ years of experience. React Native Team Lead and Full-Stack Developer working with React.js, Next.js, Node.js, Express.js, MongoDB, and Hostinger. Open to remote roles worldwide.",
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
    title: "Abdul Qadeer | Senior Software Engineer & Full-Stack Developer",
    description:
      "5+ years across mobile and web development. React Native team leadership with React.js, Next.js, Node.js, Express.js, and MongoDB experience. Open to remote opportunities.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Abdul Qadeer | Senior Software Engineer & Full-Stack Developer",
    description:
      "Senior Software Engineer, React Native Team Lead and Full-Stack Developer. Mobile, web, and backend experience. Open to remote opportunities worldwide.",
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
