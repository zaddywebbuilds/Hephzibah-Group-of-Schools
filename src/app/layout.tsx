import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export const metadata: Metadata = {
  title: {
    default: "Hephzibah Group of Schools | Knowledge and Excellence",
    template: "%s | Hephzibah Group of Schools",
  },
  description:
    "Hephzibah Group of Schools – nurturing young minds since 2009. Quality education from Creche to Secondary level, guided by the motto Knowledge and Excellence.",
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
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <TopBar />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
