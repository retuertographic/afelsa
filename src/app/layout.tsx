import type { Metadata } from "next";
import { Heebo, Merienda, Montserrat, Poppins, Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";

const heebo = Heebo({ variable: "--font-heebo", subsets: ["latin"], weight: ["300", "400", "500"] });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], weight: ["400", "500", "600"] });
const robotoSlab = Roboto_Slab({ variable: "--font-roboto-slab", subsets: ["latin"], weight: ["400"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300"] });
const merienda = Merienda({ variable: "--font-merienda", subsets: ["latin"], weight: ["600"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["400"] });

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
    <html lang="es" className={`${heebo.variable} ${roboto.variable} ${robotoSlab.variable} ${poppins.variable} ${merienda.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
