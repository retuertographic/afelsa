import type { Metadata } from "next";
import Image from "next/image";
import { stores } from "@/components/sites/afelsa/content";
import { withBase } from "@/components/sites/afelsa/base";
import { InnerShell } from "@/components/sites/afelsa/InnerShell";
import { type FormField, RequestForm } from "@/components/sites/afelsa/RequestForm";

export const metadata: Metadata = { title: "Contacto – Afelsa" };

const CENTERS = ["Afelsa Tenerife", "Afelsa Las Palmas", "Afelsa S/C de La Palma", "Afelsa Los Llanos", "Otros"];

const fields: FormField[] = [
  { kind: "name", name: "nombre", label: "Información", required: true },
  { kind: "email", name: "email", label: "Correo electrónico", required: true },
  { kind: "tel", name: "telefono", label: "Teléfono de contacto" },
  { kind: "select", name: "centro", label: "¿A qué centro quiere hacer la consulta?", required: true, options: CENTERS, defaultValue: CENTERS[0] },
  { kind: "textarea", name: "mensaje", label: "Comentario o mensaje" },
];

function Clock() {
  return (
    <svg className="af-stores__clock" viewBox="0 0 512 512" aria-hidden="true">
      <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z" />
    </svg>
  );
}

export default function ContactoPage() {
  return (
    <InnerShell className="af-request af-request--contacto">
      <div className="af-banner" style={{ backgroundImage: `url(${withBase("/sites/afelsa/up/2025/07/bano-hall-4-1240x350-1.webp")})` }} />
      <h1 className="af-script-title">Buscamos hacer tus proyectos realidad</h1>
      <h2 className="af-request__subtitle">Contacta con nuestras tiendas en Canarias</h2>
      <div className="af-stores">
        {stores.map((s) => (
          <div key={s.name} className="af-stores__col">
            <div className="af-stores__img">
              <Image src={s.image} alt={`Tienda Afelsa ${s.name}`} width={150} height={150} />
            </div>
            <hr className="af-stores__divider" />
            <h3>{s.name}</h3>
            <ul>
              <li>{s.address}</li>
              <li>
                <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a>
              </li>
              <li>
                <Clock />
                Lunes - Viernes
              </li>
              {s.weekdays.map((h) => (
                <li key={h}>{h}</li>
              ))}
              <li>
                <Clock />
                Sábado
              </li>
              {s.saturday.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <hr className="af-request__divider" />
      <div className="af-request__form af-request__form--boxed">
        <RequestForm fields={fields} subject="Consulta desde la web" />
      </div>
    </InnerShell>
  );
}
