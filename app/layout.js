import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import Providers from "@/components/Providers";
import { Toaster } from "sonner";

export const metadata = { title: "KrishiHaat", description: "Farm-to-home harvest pre-orders" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="haat" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}' }} />
      </head>
      <body className="font-body" suppressHydrationWarning>
        <Providers>
          <Toaster richColors />
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
