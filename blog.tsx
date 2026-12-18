import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { BlogBanner, BlogContent } from "@/components/site/Blog";
import { BANK_NAME } from "@/lib/brand";

const title = `Blog | ${BANK_NAME}`;
const description = "Must-read information on important financial topics, including business banking, financial tips, and security news.";

export const Route = createFileRoute("/blog")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BlogPage,
});

function BlogPage() {
  const { category } = Route.useSearch();
  return <div className="min-h-screen bg-background"><Header /><main><BlogBanner /><BlogContent {...(category ? { category } : {})} /></main><Footer /><FloatingButtons /></div>;
}