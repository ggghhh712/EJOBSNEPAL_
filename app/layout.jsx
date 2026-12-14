import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/sections/Footer";

// Change the site font here
const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "Home - E-Jobs Nepal",
  description: "We connect businesses with skilled Nepali talent and deliver cost-effective outsourcing solutions that help organisations grow without the overhead.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={font.className}><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}
