import type { Metadata } from "next";
import "@fontsource/oswald/700.css"; import "@fontsource/poppins/400.css"; import "@fontsource/poppins/600.css"; import "@fontsource/jetbrains-mono/700.css"; import "./globals.css";
import Tracking from "@/components/tracking";
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = "Cover in sconto e personalizzate | SubZero Lab", description = "4 cover SubZero Lab in sconto. Lascia il tuo tag Instagram e ti scriviamo.";
export const metadata: Metadata = { metadataBase: new URL(site), title, description, alternates: { canonical: "/" }, openGraph: { title, description, locale: "it_IT", type: "website" }, icons: { icon: "https://subzerolab.store/cdn/shop/files/SubZero_lab_logo_8deb0e6c-b53a-4c10-b227-505f4947a7b0.png?v=1745635892&width=180", apple: "https://subzerolab.store/cdn/shop/files/SubZero_lab_logo_8deb0e6c-b53a-4c10-b227-505f4947a7b0.png?v=1745635892&width=180" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="it"><body>{children}<Tracking /></body></html>;
}
