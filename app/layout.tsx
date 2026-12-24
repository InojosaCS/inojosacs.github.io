import type React from "react"
import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Cristian Inojosa",
    description: "Cristian Inojosa, a Venezuelan software engineer at Milu Health based in Spain. Projects, experience and competitive programming.",
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <link rel="icon" href='assets/images/image.png' />
            </head>
            <body>{children}</body>
        </html>
    )
}

