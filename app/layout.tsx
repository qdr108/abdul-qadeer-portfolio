import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { email, interview, projectInquiry } from "./data";
import { Resume, Social } from "./shared";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin-wght-normal.woff2",
  weight: "100 900",
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geist.className}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="wrap bar">
            <Link prefetch={false} className="brand" href="/#main">
              <span>AQ</span> Abdul Qadeer
            </Link>
            <nav aria-label="Main">
              {["Work", "Leadership", "Experience", "Skills"].map((label) => (
                <Link
                  prefetch={false}
                  key={label}
                  href={
                    "/#" + (label === "Work" ? "projects" : label.toLowerCase())
                  }
                >
                  {label}
                </Link>
              ))}
            </nav>
            <a className="button dark" href="#contact">
              Let’s talk <ArrowUpRight />
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer id="contact">
          <div className="wrap">
            <div className="split">
              <div>
                <p className="kicker">Contact</p>
                <h2>Discuss an engineering role</h2>
                <p>
                  I’m open to remote React Native and mobile team lead roles.
                </p>
                <div className="actions">
                  <a href={interview} className="button primary">
                    <Mail /> {email}
                  </a>
                  <Resume />
                </div>
              </div>
              <div className="contacts">
                <Social />
                <a href="tel:+923131104203">+92 313-1104203</a>
                <a href={projectInquiry}>
                  Project inquiry <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="bottom">
              <span>Abdul Qadeer · Karachi, Pakistan</span>
              <a href="#main">
                Back to top <ArrowUp />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
