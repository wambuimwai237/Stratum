import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-serif',
    display: 'swap',
})

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
})

export const metadata = {
    title: 'Caroline Wambui Mwai | Founder & CEO of Stratum Solutions',
    description: 'Portfolio of Caroline Wambui Mwai, showcasing her journey from PM at Deveint Ltd to Founder & CEO of Stratum Solutions. Professional elegance, organic luxury, and structured clarity.',
    keywords: ['Caroline Wambui Mwai', 'Stratum Solutions', 'Project Manager', 'CEO', 'Operations'],
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    )
}
