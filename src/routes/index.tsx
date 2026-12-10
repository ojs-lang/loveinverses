import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookHeart, Heart } from "lucide-react";
import { useState } from "react";
import { PoemEditor } from "@/components/poem-editor";
import { formatPoemDate, usePoems } from "@/lib/poems";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Love in Verses" },
      { name: "description", content: "A private collection of love poems, written from the heart." },
      { property: "og:title", content: "Love in Verses" },
      { property: "og:description", content: "A private collection of love poems, written from the heart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const floatingLove = [
  { emoji: "💕", position: "left-[7%] top-[16%] text-2xl" },
  { emoji: "✨", position: "right-[11%] top-[12%] text-xl" },
  { emoji: "💖", position: "right-[4%] bottom-[17%] text-3xl" },
  { emoji: "🌸", position: "left-[15%] bottom-[12%] text-2xl" },
  { emoji: "♡", position: "left-[47%] top-[8%] text-xl" },
];

function Index() {
  const { poems, savePoem } = usePoems();
  const [popped, setPopped] = useState<number | null>(null);

  return (
    <main className="min-h-screen pb-14">
      <header className="relative isolate min-h-72 overflow-hidden rounded-b-none bg-primary px-5 pb-9 pt-8 text-primary-foreground shadow-sm">
        <div className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:20px_20px]" />
        {floatingLove.map((item, index) => (
          <button
            key={`${item.emoji}-${index}`}
            type="button"
            aria-label={`Send some love ${item.emoji}`}
            onClick={() => {
              setPopped(index);
              window.setTimeout(() => setPopped(null), 500);
            }}
            className={`love-float absolute z-0 cursor-pointer select-none bg-transparent p-2 opacity-75 transition-opacity hover:opacity-100 active:scale-125 ${item.position} ${popped === index ? "heart-pop" : ""}`}
          >
            {item.emoji}
          </button>
        ))}

        <div className="relative z-10 mx-auto flex max-w-md flex-col items-center pt-8 text-center">
          <span className="mb-5 inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10">
            <Heart className="size-5 fill-current" aria-hidden="true" />
          </span>
          <h1 className="max-w-xs text-4xl font-semibold leading-[1.08]">Love in Verses</h1>
          <p className="mt-4 max-w-xs text-sm leading-6 opacity-75">Little pieces of us, kept safe in words.</p>
        </div>
      </header>

      <section className="mx-auto max-w-2xl px-4 pt-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Our collection</p>
            <h2 className="mt-1 text-2xl font-semibold">Love, in verses</h2>
          </div>
          <PoemEditor onSave={savePoem} />
        </div>

        <div className="space-y-3">
          {poems.map((poem) => {
            const preview = poem.body.replace(/\n+/g, " ");
            return (
              <Link
                key={poem.id}
                to="/poems/$poemId"
                params={{ poemId: poem.id }}
                className="group block rounded-lg border border-border bg-card p-5 shadow-[0_3px_18px_color-mix(in_oklab,var(--foreground)_5%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md active:scale-[0.985]"
              >
                <div className="flex items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">{formatPoemDate(poem.date)}</p>
                    <h3 className="text-xl font-semibold leading-tight text-foreground">{poem.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{preview}</p>
                  </div>
                  <span className="mt-6 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-9 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <BookHeart className="size-4" aria-hidden="true" />
          <span>{poems.length} poems, and a lifetime still to write.</span>
        </div>
      </section>
    </main>
  );
}