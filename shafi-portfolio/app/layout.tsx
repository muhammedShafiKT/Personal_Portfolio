import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammed Shafi KT | Full Stack Developer (MERN)",
  description:
    "Muhammed Shafi KT is a Full Stack Developer (MERN) with 1 year of hands-on experience building scalable full-stack applications with React.js, Node.js, MongoDB, TypeScript, Docker, Redis, AWS, and RAG AI pipelines.",
  keywords: [
    "Muhammed Shafi KT",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "FastAPI",
    "RAG",
    "Redis",
    "Docker",
    "AWS",
  ],
  authors: [{ name: "Muhammed Shafi KT" }],
  openGraph: {
    title: "Muhammed Shafi KT | Full Stack Developer (MERN)",
    description:
      "MERN Stack Developer with 1 year of hands-on experience building scalable full-stack applications with React.js, Node.js, MongoDB, and TypeScript. Skilled in REST APIs, JWT/OAuth authentication, Docker, Redis, AWS, and RAG pipelines.",
    type: "website",
    url: "https://muhammedshafikt-fullstack-developer.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Shafi KT | Full Stack Developer (MERN)",
    description:
      "MERN Stack Developer with 1 year of hands-on experience building scalable full-stack applications with React.js, Node.js, MongoDB, and TypeScript.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('shafi-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
