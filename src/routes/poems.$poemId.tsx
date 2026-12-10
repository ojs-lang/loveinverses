import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPoemDate, usePoems } from "@/lib/poems";

export const Route = createFileRoute("/poems/$poemId")({
  head: () => ({
    meta: [
      { title: "A Love Poem — Love in Verses" },
      { name: "description", content: "Read a poem from this private collection of love." },
      { property: "og:title", content: "A Love Poem — Love in Verses" },
      { property: "og:description", content: "Read a poem from this private collection of love." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PoemReader,
});

function PoemReader() {
  const { poemId } = Route.useParams();
  const { poems, ready } = usePoems();
  const currentIndex = poems.findIndex((poem) => poem.id === poemId);
  const poem = poems[currentIndex];
  const previous = currentIndex < poems.length - 1 ? poems[currentIndex + 1] : undefined;
  const next = currentIndex > 0 ? poems[currentIndex - 1] : undefined;

  if (!ready) return <main className="min-h-screen bg-background" />;

  if (!poem) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Heart className="mb-4 size-8 text-love" aria-hidden="true" />
        <h1 className="text-2xl font-semibold">This poem wandered away</h1>
        <p className="mt-2 text-sm text-muted-foreground">Let’s return to the collection and find another.</p>
        <Button asChild className="mt-6 rounded-full">
          <Link to="/">Back to all poems</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-10">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <nav className="flex items-center py-5">
          <Button asChild variant="ghost" className="-ml-3 rounded-full text-primary hover:bg-secondary">
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              All poems
            </Link>
          </Button>
        </nav>

        <article className="border-y border-border py-10 sm:py-14">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{formatPoemDate(poem.date)}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-foreground sm:text-5xl">{poem.title}</h1>
            <div className="mt-6 flex items-center gap-3 text-love">
              <span className="h-px w-10 bg-love/50" />
              <Heart className="size-4 fill-current" aria-hidden="true" />
            </div>
          </header>

          <div className="mt-10 whitespace-pre-line text-[1.05rem] leading-normal text-foreground/90 sm:text-lg">
            {poem.body}
          </div>
        </article>

        <nav aria-label="Poem navigation" className="grid grid-cols-2 gap-3 py-7">
          {previous ? (
            <Button asChild variant="outline" className="h-11 justify-start rounded-full border-primary/20 bg-card px-4 shadow-none active:scale-[0.98]">
              <Link to="/poems/$poemId" params={{ poemId: previous.id }}>
                <ArrowLeft className="shrink-0" aria-hidden="true" />
                <span>Previous</span>
              </Link>
            </Button>
          ) : <span />}
          {next ? (
            <Button asChild variant="outline" className="h-11 justify-end rounded-full border-primary/20 bg-card px-4 shadow-none active:scale-[0.98]">
              <Link to="/poems/$poemId" params={{ poemId: next.id }}>
                <span>Next</span>
                <ArrowRight className="shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          ) : <span />}
        </nav>
      </div>
    </main>
  );
}