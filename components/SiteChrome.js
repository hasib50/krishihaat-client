"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Public pages get the navbar and footer. Dashboard pages have their own layout.
export default function SiteChrome({ children }) {
  if (usePathname().startsWith("/dashboard")) return children;
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
