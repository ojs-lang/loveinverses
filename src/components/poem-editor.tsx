import { useEffect, useState } from "react";
import { PenLine, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Poem } from "@/lib/poems";

type PoemEditorProps = {
  poem?: Poem;
  onSave: (poem: Omit<Poem, "id"> & { id?: string }) => void;
};

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function PoemEditor({ poem, onSave }: PoemEditorProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(poem?.title ?? "");
  const [date, setDate] = useState(poem?.date ?? "");
  const [body, setBody] = useState(poem?.body ?? "");

  useEffect(() => {
    if (!open) return;
    setTitle(poem?.title ?? "");
    setDate(poem?.date ?? getTodayIsoDate());
    setBody(poem?.body ?? "");
  }, [open, poem]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const savedPoem = {
      title: title.trim(),
      date: date || getTodayIsoDate(),
      body: body.trim(),
    };
    onSave(poem ? { ...savedPoem, id: poem.id } : savedPoem);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={poem ? "outline" : "default"}
          size={poem ? "sm" : "lg"}
          className={
            poem
              ? "whitespace-nowrap shrink-0 border-primary/25 bg-transparent"
              : "h-11 whitespace-nowrap shrink-0 rounded-full px-5 shadow-sm active:scale-95"
          }
        >
          {poem ? <PenLine aria-hidden="true" /> : <Plus aria-hidden="true" />}
          {poem ? "Edit poem" : "New poem"}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl border-border bg-card p-5 sm:max-w-lg sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle className="text-xl text-foreground">
            {poem ? "Edit this poem" : "Write a new poem"}
          </DialogTitle>
          <DialogDescription>Keep a new piece of your heart in the collection.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>Title</span>
            <Input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="A title for your poem"
              required
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>Date written</span>
            <Input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>Poem</span>
            <Textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Write from the heart…"
              className="min-h-56 resize-y leading-normal"
              required
            />
          </label>
          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="h-11 whitespace-nowrap rounded-full border-primary/20 bg-transparent px-5"
            >
              Cancel
            </Button>
            <Button type="submit" className="h-11 whitespace-nowrap rounded-full px-6 active:scale-[0.98]">
              Save poem
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
