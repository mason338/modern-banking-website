import { useEffect, useState } from "react";
import { Accessibility, ChevronUp } from "lucide-react";

export function FloatingButtons() {
  const [large, setLarge] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = large ? "112.5%" : "";
    document.documentElement.classList.toggle("a11y-large", large);
  }, [large]);

  return (
    <>
      <button
        type="button"
        onClick={() => setLarge((v) => !v)}
        aria-pressed={large}
        aria-label="Accessibility options: toggle larger, high-contrast text"
        className="fixed bottom-[14px] left-[14px] z-50 flex size-[60px] items-center justify-center rounded-full border-[3px] border-background bg-navy-deep text-primary-foreground shadow-[0_0_0_2px_var(--navy-deep)] transition-transform hover:scale-105"
      >
        <Accessibility className="size-9" strokeWidth={2.2} />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed right-[12px] bottom-[10px] z-50 flex size-[50px] items-center justify-center rounded-full bg-brand-orange text-navy-deep transition-colors hover:bg-brand-orange-light"
      >
        <ChevronUp className="size-7" strokeWidth={2.5} />
      </button>
    </>
  );
}
