import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export const metadata: Metadata = {
  title: "Sanskar Pandey — Software Engineer & Data Science Student",
  description:
    "BTech CSE student at Graphic Era University and BS Data Science at IIT Madras. Passionate about building elegant software solutions. Open to internship and software developer opportunities.",
  keywords: [
    "Sanskar Pandey",
    "Software Engineer",
    "Data Science",
    "IIT Madras",
    "Graphic Era University",
    "Frontend Developer",
    "Full Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Sanskar Pandey" }],
  openGraph: {
    title: "Sanskar Pandey — Software Engineer",
    description:
      "BTech CSE + IIT Madras BS Data Science. Building impactful software.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanskar Pandey — Software Engineer",
    description: "BTech CSE + IIT Madras BS Data Science student portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
