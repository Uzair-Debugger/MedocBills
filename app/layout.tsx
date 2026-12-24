import type { Metadata, Viewport } from "next";
import { Poppins, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import "./public.css";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import JsonLd from "../src/components/JsonLd";
import { SITE_CONFIG, organizationSchema, websiteSchema } from "../src/constants/seo";
import Providers, { PublicOnly } from "./providers";

const serif = Source_Serif_4({
  subsets: ['latin'], style: ['normal', 'italic'], variable: '--editorial', display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: 'MedocBills', template: '%s | MedocBills' },
  description: SITE_CONFIG.description,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/mark-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/mark-180.png",
  },
  category: "Healthcare",
  applicationName: "MedocBills",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: SITE_CONFIG.colors.primary },
    { media: "(prefers-color-scheme: dark)", color: SITE_CONFIG.colors.primary },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-white text-black font-poppins">
        <Providers>
          <a className="skip" href="#content">Skip to content</a>
          <PublicOnly><Navbar /></PublicOnly>
          <div id="content" tabIndex={-1}>
            {children}
          </div>
          <PublicOnly>
            <Footer />
            <JsonLd data={organizationSchema} />
            <JsonLd data={websiteSchema} />
            <script async src="https://ai-customer-support-agent-nine.vercel.app/chatbot.js" data-owner-id="usp_140281927985791494"></script>
          </PublicOnly>
        </Providers>
      </body>
    </html>
  );
}
