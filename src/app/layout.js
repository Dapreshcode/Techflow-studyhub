// src/app/layout.jsx
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  title: "StudyHub",
  description: "Engineering learning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-[#041221] via-[#031C30] to-[#020B16] overflow-x-hidden text-white">
       {/*<Navbar />*/} 
        {children}
        {/*<Footer />*/}
      </body>
    </html>
  );
}
