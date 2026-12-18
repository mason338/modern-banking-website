import { Link } from "@tanstack/react-router";
import handshake from "@/assets/blog-handshake.jpg";
import summer from "@/assets/blog-summer.jpg";
import sideGig from "@/assets/blog-side-gig.jpg";
import password from "@/assets/blog-password.jpg";
import scams from "@/assets/news-scams.jpg";
import expenses from "@/assets/news-expenses.jpg";

export const blogCategories = ["Business Banking News", "Financial Tips", "Security News"];

export const blogPosts = [
  { title: "The New Face of Scams in the AI Era (and How to Avoid Them)", categories: ["Security News"], image: scams, alt: "Man reading on a tablet at his kitchen table" },
  { title: "How to Find and Fix the Small Expenses Draining Your Savings", categories: ["Business Banking News", "Financial Tips"], image: expenses, alt: "Couple reviewing receipts and bills together" },
  { title: "Easy Tips to Prep Your Budget for Summer Spending", categories: ["Financial Tips"], image: summer, alt: "Couple planning summer travel with a laptop and credit card" },
  { title: "Creating a Side Gig - Pros and Cons", categories: ["Business Banking News", "Financial Tips"], image: sideGig, alt: "Woman working on a laptop on a sunny porch" },
  { title: "Smarter, Simpler Ways to Handle Password Updates", categories: ["Security News"], image: password, alt: "Secure phone access illustrated with a glowing padlock" },
];

export function postsForCategory(category?: string) {
  return blogCategories.includes(category ?? "")
    ? blogPosts.filter((post) => post.categories.includes(category ?? ""))
    : blogPosts;
}

export function BlogBanner() {
  return (
    <section className="relative h-[300px] overflow-hidden bg-teal-soft max-sm:h-[240px]" aria-label="Blog banner">
      <div className="absolute top-[36px] left-[calc(50%_-_700px)] size-[720px] overflow-hidden rounded-full max-sm:top-[80px] max-sm:left-[-150px] max-sm:size-[380px]">
        <img src={handshake} alt="A supportive handshake" width={768} height={512} fetchPriority="high" className="h-[440px] w-full object-cover object-top max-sm:h-[250px]" />
      </div>
      <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 1850 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 390 C160 -180 740 -200 960 350" fill="none" stroke="var(--background)" strokeWidth="5" />
        <path d="M-15 380 C200 -115 750 -105 900 360" fill="none" stroke="var(--teal-dark)" strokeWidth="5" />
        <path d="M65 365 C260 -115 770 -90 970 360" fill="none" stroke="var(--brand-orange)" strokeWidth="5" />
        <path d="M1210 -70 Q1460 70 1620 350 M1350 -60 Q1610 100 1760 350 M1440 -60 Q1630 70 1710 350" fill="none" stroke="var(--teal-mist)" strokeWidth="5" opacity="0.5" />
      </svg>
      <div className="relative mx-auto flex h-full max-w-[1140px] items-center justify-end px-5">
        <h1 className="w-[46%] text-[40px] font-semibold text-navy max-sm:self-start max-sm:pt-8 max-sm:text-[32px]">Blog</h1>
      </div>
    </section>
  );
}

export function BlogContent({ category }: { category?: string }) {
  const selected = blogCategories.includes(category ?? "") ? category : undefined;
  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-[60px] pb-[76px]">
      <div className="max-w-[720px]">
        <h2 className="text-[29px] leading-[42px] font-semibold text-navy">Must-read information on important financial topics</h2>
        <p className="mt-[18px] text-[17px] leading-[28px] font-light text-navy">Learn about a variety of financial topics to help you enhance your financial well-being across all areas of your life. New articles are added regularly so check back soon.</p>
      </div>
      <div className="mt-[42px] grid items-start gap-12 lg:grid-cols-[500px_1fr] lg:gap-[280px]">
        <div>
          {selected && <div className="mb-6 flex items-center justify-between gap-4 text-navy"><h2 className="text-xl font-semibold">{selected}</h2><Link to="/blog" search={{}} className="text-sm underline">All categories</Link></div>}
          <ul aria-label="Blog articles">
            {postsForCategory(category).map((post) => (
              <li key={post.title} className="grid grid-cols-[228px_minmax(0,1fr)] gap-[30px] border-b border-teal-soft py-[30px] first:pt-0 max-sm:grid-cols-[minmax(0,42%)_minmax(0,1fr)] max-sm:gap-5">
                <img src={post.image} alt={post.alt} width={228} height={143} loading="lazy" className="aspect-[228/143] w-full object-cover" />
                <div className="pt-[14px] max-sm:pt-0">
                  <p className="text-[16.5px] leading-[22px] font-medium text-charcoal max-sm:text-[13px]">{post.categories.join(", ")}</p>
                  <h3 className="mt-[16px] text-[19px] leading-[28px] font-medium text-navy max-sm:mt-2 max-sm:text-[16px] max-sm:leading-6">{post.title}</h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <aside aria-label="Blog categories" className="bg-login-panel p-[30px] lg:sticky lg:top-[30px] lg:mt-[168px]">
          <h2 className="text-[23px] font-semibold text-navy">Categories</h2>
          <ul className="mt-[10px]">
            {blogCategories.map((name) => <li key={name} className="border-b border-teal-soft"><Link to="/blog" search={{ category: name }} aria-current={selected === name ? "page" : undefined} className="block py-[14px] text-[15px] font-medium text-charcoal hover:text-brand-orange aria-[current=page]:text-navy aria-[current=page]:underline">{name}</Link></li>)}
          </ul>
        </aside>
      </div>
    </div>
  );
}