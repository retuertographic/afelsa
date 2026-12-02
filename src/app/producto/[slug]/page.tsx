import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productPages } from "@/components/sites/afelsa/content";
import { Html, InnerShell } from "@/components/sites/afelsa/InnerShell";
import { ProductGallery } from "@/components/sites/afelsa/ProductGallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productPages.find((x) => x.slug === slug);
  return p ? { title: `${p.title} – Afelsa` } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productPages.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <InnerShell>
      <section className="af-prod-hero" style={{ backgroundImage: `url(${product.hero})` }}>
        <h1>{product.title}</h1>
        <Html className="af-prod-hero__short" html={product.short} />
      </section>
      {product.blocks.map((b, i) =>
        b.type === "text" ? (
          <section key={i} className="af-prod-text">
            <Html className="af-prod-text__inner" html={b.html} />
          </section>
        ) : b.type === "heading" ? (
          <div key={i} className="af-prod-heading">
            <h2>{b.text}</h2>
          </div>
        ) : (
          <ProductGallery key={i} images={b.images} title={product.title} />
        ),
      )}
    </InnerShell>
  );
}
