import { useEffect, useMemo, useState } from "react";

export type Poem = {
  id: string;
  title: string;
  date: string;
  body: string;
};

export const samplePoems: Poem[] = [
  {
    id: "three-little-birds",
    title: "Three Little Birds",
    date: "2026-12-10",
    body: `My sweetheart, I know life hasn’t been very kind to you recently and it’s been from one thing to the other. But I want you to know that this just a slingshot being drawn far back so that it gets a lot of momentum to go farther than anyone could think of.

I think of the song Three Little Birds by Bob Marley that says, don’t worry about a think because every little thing is gunna be alright.

I can’t promise that every little thing will be alright but I know that we will get damn close to it and I’m sure of it baby.

So I hope you have a good day today and take it one step at a time, one foot in front of the other.

I genuinely can’t wait to see the beautiful things life has in stock for you.
I love you so much.`,
  },
  {
    id: "breath-slow",
    title: "Breath Slow",
    date: "2026-11-26",
    body: `Breath slow, night air cool against my face,

Your laugh still ringing clear past the last turn.

Every mile feels lighter, closer, true,

As if I'm already home the moment I think of you.`,
  },
  {
    id: "a-note-to-li",
    title: "A Note to Li",
    date: "2026-10-20",
    body: `Today belongs entirely to you, and I find myself smiling just thinking about how lucky I am to celebrate the incredible woman you are.

Looking back at everything we share, I know with every beat of my heart that you are the absolute best thing that has ever happened to me. You make me feel like the happiest man on the planet, simply by existing and letting me share your world.

You are the most beautiful woman on God’s earth, and my breath still catches when I look at you. But what leaves in awe is the soul beneath that beauty. You are so fiercely smart, so endlessly kind, and driven in a way that leaves me completely in awe.

More than anything, I need you to know how deeply I appreciate the way you love me. I love the gentle, unwavering way you care for me in the quiet moments when the rest of the world fades away. Thank you.

Thank you for holding my heart so carefully, for every soft reassurance, and for making me feel safe and cherished.

Loving you is the easiest thing I have ever done, and because of who you are, you make me want to be a better man every single day.

Happy birthday my love. May today give back to you even a fraction of the boundless joy you bring into my life.

To the ends of the earth, I love you so much baby. ❤️`,
  },
  {
    id: "unexpected-light",
    title: "Unexpected Light",
    date: "2026-09-19",
    body: `In the quiet spaces where my thoughts settle,
you are the constant, steady hum beneath everything else.
I never expected someone like you to walk into my life,
let alone rewrite the entire rhythm of my heart without even trying—
sudden, effortless, and so deep it caught me completely off guard.

I love the unspoken language we’ve built out of nothing:
the subtle change in the tone of your voice when you call me baby,
how we can read each other's minds effortlessly and complete each other's sentences.
It is in the small, unglamorous moments where you hold my heart most firmly—
simply existing in the same space and mindset while the rest of the world rushes past.

There is a grounding grace in the way you care for me,
not with grand, cinematic promises,
but with the quiet consistency of someone who chooses to stay.
You have seen me scattered, exhausted, and uncertain,
yet you look at me with those beautiful brown eyes and offer a place to rest.

If love is a habit, then you are my favourite way to spend a life.
I don't need the universe to freeze or the stars to realign;
I just want the ordinary, beautiful everyday with you, late-night talks,
and every unexpected turn the future decides to throw our way.

To love you is the easiest, most natural thing I have ever done,
and every morning I wake up, I am endlessly grateful to choose you all over again.`,
  },
  {
    id: "luckiest-man-alive",
    title: "Luckiest Man Alive",
    date: "2026-09-06",
    body: `Out of all the billions of souls this world has created, the odds against us were astronomical. There were a thousand roads I could have taken and a thousand alternate lives I could have lived, yet an impossible miracle of timing aligned every stray chance so my story would cross paths with yours.

To call that luck feels far too small a word to hold the weight of what you mean to me. Luck is catching a green light when you are running late; it lacks the depth to capture the shift you brought into my world. If I spent the rest of my life searching for a word grander than "lucky," I still wouldn't find one vast enough.

You are not just a happy accident, you are the anchor that makes sense of everything before. Every wrong turn and closed door now feels like a stepping stone guiding me straight to you, turning random chance into home.

I am the luckiest man alive!`,
  },
];

const STORAGE_KEY = "poems-for-my-baby-girl-v6";

function slugify(title: string) {
  const base = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${base || "untitled"}-${Date.now().toString(36)}`;
}

export function usePoems() {
  const [poems, setPoems] = useState<Poem[]>(samplePoems);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const savedPoems = JSON.parse(saved) as Poem[];
        const savedIds = new Set(savedPoems.map((poem) => poem.id));
        const newDefaults = samplePoems.filter((poem) => !savedIds.has(poem.id));
        setPoems([...newDefaults, ...savedPoems]);
      }
    } catch {
      setPoems(samplePoems);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(poems));
  }, [poems, ready]);

  const sortedPoems = useMemo(
    () => [...poems].sort((a, b) => b.date.localeCompare(a.date)),
    [poems],
  );

  const savePoem = (draft: Omit<Poem, "id"> & { id?: string }) => {
    setPoems((current) => {
      if (draft.id) {
        return current.map((poem) => (poem.id === draft.id ? { ...poem, ...draft } as Poem : poem));
      }
      return [{ ...draft, id: slugify(draft.title) }, ...current];
    });
  };

  return { poems: sortedPoems, savePoem, ready };
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

export function formatPoemDate(date: string) {
  const [year, month, day] = date.split("-");
  if (!year || !month || !day) return date;
  const monthIndex = Number(month) - 1;
  const monthName = MONTHS[monthIndex] ?? month;
  return `${day.padStart(2, "0")} ${monthName}, ${year}`;
}
