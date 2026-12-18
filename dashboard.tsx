import { createFileRoute, redirect } from "@tanstack/react-router";
import { Dashboard } from "@/components/site/Dashboard";
import { isSignedIn } from "@/lib/demo-session";
import { BANK_NAME } from "@/lib/brand";

const title = `Personal Dashboard | ${BANK_NAME}`;
const description = `View your ${BANK_NAME} account balance, recent transactions and shopping offers.`;

export const Route = createFileRoute("/dashboard")({
  // The demo sign-in flag lives in the browser tab, so the check runs there.
  ssr: false,
  beforeLoad: () => {
    if (!isSignedIn()) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return <Dashboard />;
}
