import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryGallery } from "@/components/sites/afelsa/CategoryGallery";
import { blogPosts, categories, legalPages } from "@/components/sites/afelsa/content";
import { Html, InnerShell } from "@/components/sites/afelsa/InnerShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...categories, ...legalPages, ...blogPosts].map(({ slug }) => ({ slug }));
}

function find(slug: string) {
  const category = categories.find((c) => c.slug === slug);
  if (category) return { kind: "category" as const, category };
  const legal = legalPages.find((p) => p.slug === slug);
  if (legal) return { kind: "legal" as const, page: legal };
  const post = blogPosts.find((p) => p.slug === slug);
  if (post) return { kind: "post" as const, page: post };
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const hit = find((await params).slug);
  if (!hit) return {};
  return { title: hit.kind === "category" ? hit.category.title : `${hit.page.title} – Afelsa` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const hit = find((await params).slug);
  if (!hit) notFound();

  if (hit.kind === "category") {
    const { category } = hit;
    return (
      <InnerShell>
        <CategoryGallery category={category} />
        <section className="af-cat-info">
          <h2>{category.heading}</h2>
          <Html className="af-cat-info__text" html={category.text} />
        </section>
      </InnerShell>
    );
  }

  return (
    <InnerShell className={`af-article af-article--${hit.kind}`}>
      <Html className="af-article__content" html={hit.page.html} />
    </InnerShell>
  );
}
