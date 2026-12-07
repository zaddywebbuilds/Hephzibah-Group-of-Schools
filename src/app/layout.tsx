import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import RevealScope from "@/components/RevealScope";

// Only the weights the pages actually use. Cormorant sets headings (and the
// italic second line); Manrope sets body copy, nav and buttons.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zaddywebbuilds.github.io/Hephzibah-Group-of-Schools"),
  title: {
    default: "Hephzibah Group of Schools | Knowledge and Excellence",
    template: "%s | Hephzibah Group of Schools",
  },
  description:
    "Hephzibah Group of Schools, nurturing young minds since 2009. Quality education from Creche to Secondary level, guided by the motto Knowledge and Excellence.",
  keywords: [
    "Hephzibah Group of Schools",
    "Hephzibah School",
    "creche nursery primary secondary school",
    "quality education Nigeria",
    "academic excellence",
    "character development",
    "school admission Nigeria",
  ],
  openGraph: {
    type: "website",
    siteName: "Hephzibah Group of Schools",
    title: "Hephzibah Group of Schools | Knowledge and Excellence",
    description:
      "Nurturing young minds since 2009. Quality education from Creche through Secondary, building knowledge, character and excellence.",
    images: [{ url: "/images/school-building.jpg", width: 1280, height: 848 }],
  },
  icons: { icon: "/images/school-logo.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full ${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <TopBar />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
        <RevealScope />
      </body>
    </html>
  );
}
