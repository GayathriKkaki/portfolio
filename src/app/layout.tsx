import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import NeuralBackground from "@/components/NeuralBackground/NeuralBackground";
import { settingsScript } from "@/lib/theme";
import { profile } from "@/data/profile";
import "./globals.scss";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

const title = `${profile.name} · ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.tagline,
  openGraph: { title, description: profile.tagline, url: "/", type: "website" },
  twitter: { card: "summary", title, description: profile.tagline },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={sans.variable}
      data-accent="violet"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: settingsScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <NeuralBackground />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
