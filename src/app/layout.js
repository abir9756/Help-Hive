import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import SiteNavbar from "@/components/site-navbar";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/toast";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});



export const metadata = {
  title: "HelpHive — Together for a better tomorrow",
  description:
    "HelpHive brings people, purpose, and progress together through community events and volunteering.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-brand-surface">
    
        <SiteNavbar />
        <main className="flex-1">{children}</main>
        <Footer></Footer>
        <Toaster></Toaster>
      </body>
    </html>
  );
}
