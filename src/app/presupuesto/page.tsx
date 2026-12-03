import type { Metadata } from "next";
import { withBase } from "@/components/sites/afelsa/base";
import { InnerShell } from "@/components/sites/afelsa/InnerShell";
import { type FormField, RequestForm } from "@/components/sites/afelsa/RequestForm";

export const metadata: Metadata = { title: "Presupuesto – Afelsa" };

const fields: FormField[] = [
  { kind: "text", name: "categorias", label: "Categorías (ejemplo: Baños)" },
  { kind: "text", name: "modelo", label: "Modelo (ejemplo: Victoria)" },
  { kind: "text", name: "nombre", label: "Nombre", required: true },
  { kind: "text", name: "apellidos", label: "Apellidos", required: true },
  { kind: "email", name: "email", label: "Correo electrónico", required: true },
  { kind: "tel", name: "telefono", label: "Teléfono de contacto" },
  {
    kind: "select",
    name: "centro",
    label: "¿A qué centro quiere hacer la consulta?",
    required: true,
    placeholder: "-- Selecciona la opción --",
    options: ["Afelsa Tenerife", "Afelsa Las Palmas", "Afelsa S/C de La Palma", "Afelsa Los Llanos", "Otros"],
  },
  { kind: "textarea", name: "mensaje", label: "Mensaje" },
];

export default function PresupuestoPage() {
  return (
    <InnerShell className="af-request af-request--presupuesto">
      <div className="af-banner" style={{ backgroundImage: `url(${withBase("/sites/afelsa/up/2025/08/EEYB3191BI38476_1098_BOHARS_OLIVO_20X120_SZ5-scaled.webp")})` }} />
      <h1 className="af-script-title">Le ayudamos con cualquier obra o reforma</h1>
      <h2 className="af-request__subtitle">Presupuesto sin compromiso</h2>
      <div className="af-request__form">
        <RequestForm fields={fields} subject="Solicitud de presupuesto" />
      </div>
    </InnerShell>
  );
}
