import type {Metadata, Viewport} from "next";
import localFont from "next/font/local";
import {GeistSans} from "geist/font/sans";
import {GeistMono} from "geist/font/mono";
import "./globals.css";

import {profile, role, siteUrl, socialImage, summary} from "@/data/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {ThemeProvider} from "@/components/theme-provider";

const newsreader = localFont({
    src: "./fonts/newsreader.woff2",
    variable: "--font-newsreader",
    weight: "200 800",
    display: "swap",
    adjustFontFallback: "Times New Roman",
});

export const viewport: Viewport = {
    themeColor: [
        {media: "(prefers-color-scheme: light)", color: "#faf9f6"},
        {media: "(prefers-color-scheme: dark)", color: "#151514"},
    ],
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {default: profile.name, template: `%s | ${profile.name}`},
    manifest: "/manifest.json",
    creator: profile.name,
    publisher: profile.name,
    formatDetection: {email: false, address: false, telephone: false},
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning
              className={`${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable}`}>
        <head>
            {/* Structured Data for Person */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Person",
                        "name": profile.name,
                        "alternateName": "Cyborgoat",
                        "jobTitle": role,
                        "description": summary,
                        "url": siteUrl,
                        "image": `${siteUrl}${socialImage}`,
                        "sameAs": [profile.github, profile.linkedin],
                        "alumniOf": profile.education.map(({institution, degree}) => ({
                            "@type": "CollegeOrUniversity",
                            "name": institution,
                            "description": degree,
                        })),
                        "knowsAbout": [
                            "Artificial Intelligence",
                            "Large Language Models",
                            "Machine Learning",
                            "Natural Language Processing",
                            "Deep Learning",
                            "Distributed Systems",
                            "Software Engineering",
                            "Python",
                            "React",
                            "Next.js",
                            "TypeScript"
                        ]
                    })
                }}
            />
        </head>
        <body className="min-h-screen bg-background font-sans antialiased flex flex-col">
        <ThemeProvider>
            <Header/>
            <main id="main-content" tabIndex={-1} className="flex-1">
                {children}
            </main>
            <Footer/>
        </ThemeProvider>
        </body>
        </html>
    );
}
