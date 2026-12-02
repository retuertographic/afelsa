import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Sections";
import "./afelsa.css";
import "./inner.css";

/** Shared frame for every non-home page: solid header, page content, footer. */
export function InnerShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="af-page af-inner">
      <Header variant="solid" />
      <main className={className}>{children}</main>
      <Footer />
    </div>
  );
}

/** Renders trusted HTML extracted from the source site's WordPress content. */
export function Html({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
