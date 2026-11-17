import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1410" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Sumedh | Computer Science Student & Developer",
  description:
    "Personal portfolio of Sumedh, a first-semester Computer Science undergraduate at Bengaluru Institute of Technology interested in web development and game development.",
  keywords: [
    "Sumedh",
    "Bengaluru Institute of Technology",
    "Computer Science",
    "Portfolio",
    "Web Development",
    "Game Development",
    "C",
    "Java",
  ],
  authors: [{ name: "Sumedh" }],
  creator: "Sumedh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sumedhrao.dev",
    title: "Sumedh | Portfolio",
    description:
      "First-semester Computer Science student at Bengaluru Institute of Technology. “Don’t go with the flow”.",
    siteName: "Sumedh Portfolio",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'dark' || (!stored && supportDarkMode)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#2e7d4d] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent-forest)] focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
