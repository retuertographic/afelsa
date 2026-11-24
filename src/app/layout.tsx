import type { Metadata } from "next";
import { Heebo, Poppins, Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";

const heebo = Heebo({ variable: "--font-heebo", subsets: ["latin"], weight: ["300"] });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], weight: ["400", "500", "600"] });
const robotoSlab = Roboto_Slab({ variable: "--font-roboto-slab", subsets: ["latin"], weight: ["400"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300"] });

export const metadata: Metadata = {
  title: "Afelsa – Todo para tu baño y cocina en Canarias",
  description: "Especialistas en cerámica, baños y cocinas en Canarias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${heebo.variable} ${roboto.variable} ${robotoSlab.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
