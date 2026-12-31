import type { Metadata } from "next";
import "@fontsource/oswald/700.css"; import "@fontsource/poppins/400.css"; import "@fontsource/poppins/600.css"; import "@fontsource/jetbrains-mono/700.css"; import "./globals.css";
import Tracking from "@/components/tracking";
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = "Cover personalizzate, vetro in omaggio per iPhone | SubZero Lab", description = "Acquista la tua cover SubZero Lab per iPhone e ricevi il vetro temperato in omaggio.";
export const metadata: Metadata = { metadataBase: new URL(site), title, description, alternates: { canonical: "/" }, openGraph: { title, description, locale: "it_IT", type: "website" }, icons: "/icon.svg" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="it"><body>{children}<Tracking /></body></html>;
}
