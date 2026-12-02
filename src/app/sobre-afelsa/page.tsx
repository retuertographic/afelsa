import type { Metadata } from "next";
import { InnerShell } from "@/components/sites/afelsa/InnerShell";

export const metadata: Metadata = { title: "Sobre Afelsa – Afelsa" };

export default function SobreAfelsaPage() {
  return (
    <InnerShell className="af-about">
      <h1 className="af-script-title">AFELSA dispone de 11 puntos de venta en Canarias</h1>
      <div className="af-about__text">
        <p>
          Desde los años 30,&nbsp;<strong>D. Aurelio Feliciano Pérez,</strong>&nbsp;fundador de la empresa, venía operando en la Isla de La Palma, a título
          personal en el comercio de importación y venta de víveres y posteriormente de materiales de construcción. Es en los años 60 cuando se instala
          también en Tenerife y crea con su hijo D. Juan Feliciano Sosa, actual presidente del Consejo de Administración, la sociedad A.Feliciano S.A.
        </p>
        <p>
          <strong>AFELSA</strong>, acrónimo de A.Feliciano S. A, CIF A38003133 fue constituida el 15 de Diciembre de 1965 en Santa Cruz de Tenerife, Avda
          Tres de Mayo 18, actual sede de la sociedad, donde cuenta con oficinas y una gran exposición de pavimentos y revestimientos cerámicos,
          colecciones de baños, sanitarios, grifería, mamparas, muebles de baños, muebles de cocina y electrodomésticos.
        </p>
        <p>
          AFELSA está presente también en
          <strong> Gran Canaria en Avda Mesa y López 61 y en S/C de La Palma y en los Llanos de Aridane en la isla de La Palma.</strong>
        </p>
        <p>
          Los Almacenes centrales de AFELSA, con una superficie de 7.000 m2 aproximadamente, están en Tenerife en el km 4,5 de la Autopista s/c – Laguna.
          Desde allí se suministran productos con vehículos propios a los distintos puntos de venta y los pedidos de clientes.
        </p>
        <p>
          AFELSA dispone además de <strong>siete puntos de venta</strong>&nbsp;con el nombre de El Baño Barato (
          <a href="http://www.xn--elbaobarato-4db.es/" target="_blank" rel="noopener noreferrer">
            www.elbañobarato.es
          </a>
          ), cuatro en Tenerife y tres en Gran Canaria, donde se comercializan productos de cerámica a precio muy competitivo y que funciona con la
          modalidad de Cash and Carry.
        </p>
      </div>
      <hr className="af-about__divider" />
      <div className="af-about__text af-about__text--second">
        <div>
          Existe además una sociedad Porcelanas y Pavimentos Canarios S.A. cuyo capital pertenece en su totalidad a AFELSA, y que distribuye con la
          franquicia de Porcelanosa todos los productos de esta prestigiosa marca, en tiendas independientes.{" "}
          <strong>En Santa Cruz de Tenerife, en La Avenida Tres de Mayo 18, y en Gran Canarias, en Mesa y López 65.</strong>
        </div>
        <div>&nbsp;</div>
        <div>
          AFELSA se ha regido desde sus inicios por los valores que su fundador D.Aurelio Feliciano le imprimió a todas sus actividades como son la
          honestidad, el esfuerzo y la capacidad de sacrificio. Los más de cincuenta años de vida aportan a la empresa el valor de la experiencia que
          junto a la calidad de sus marcas y la diversidad de productos con que trabaja hacen de AFELSA un referente en el sector de la comercialización
          de baños y cocinas.
        </div>
        <div>&nbsp;</div>
        <div>
          Un equipo humano de más de ochenta profesionales repartidos en catorce centros de trabajo consiguen con su esfuerzo y dedicación hacer de
          AFELSA una organización eficaz y dinámica.
        </div>
      </div>
    </InnerShell>
  );
}
