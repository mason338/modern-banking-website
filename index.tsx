import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { BusinessLoans, EducationAndNews, OnlineBanking } from "@/components/site/Sections";
import { Footer } from "@/components/site/Footer";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { BANK_NAME } from "@/lib/brand";

const title = `${BANK_NAME} | Moving Communities Forward`;
const description =
  "Personal and business banking, loans, online banking and financial education for Birnamwood, Wittenberg, Hatley and Antigo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <BusinessLoans />
        <OnlineBanking />
        <EducationAndNews />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
