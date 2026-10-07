import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo,
  Underline as UnderlineIcon,
  Undo,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { uploadBlogImage } from "@/lib/upload-image";
import { cn } from "@/lib/utils";

function toHtml(value: string) {
  if (!value) return "";
  if (/<\/?[a-z][\s\S]*>/i.test(value)) return value;
  return value
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>`)
    .join("");
}

export function RichEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      Image.configure({ HTMLAttributes: { class: "article-img" } }),
      Link.configure({ openOnClick: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: toHtml(value),
    editorProps: { attributes: { class: "article-content min-h-[400px] p-5 focus:outline-none" } },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  return (
    <div className="overflow-hidden rounded-lg border border-input bg-background">
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const src = await uploadBlogImage(file);
      editor.chain().focus().setImage({ src, alt: file.name }).run();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "A feltöltés nem sikerült.");
    } finally {
      setUploading(false);
    }
  }

  function setLink() {
    const prev = editor.getAttributes("link")["href"] as string | undefined;
    const url = window.prompt("Link címe (üresen hagyva eltávolítja):", prev ?? "https://");
    if (url === null) return;
    if (url === "") editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }

  const btn = (active: boolean, onClick: () => void, icon: React.ReactNode, title: string) => (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={cn(
        "rounded p-2 text-muted-foreground hover:bg-secondary hover:text-primary",
        active && "bg-secondary text-primary",
      )}
    >
      {icon}
    </button>
  );
  const sep = <span className="mx-1 h-6 w-px bg-border" />;
  const s = "h-4 w-4";

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 border-b border-border bg-card p-1.5">
      {btn(editor.isActive("heading", { level: 2 }), () => editor.chain().focus().toggleHeading({ level: 2 }).run(), <Heading2 className={s} />, "Címsor")}
      {btn(editor.isActive("heading", { level: 3 }), () => editor.chain().focus().toggleHeading({ level: 3 }).run(), <Heading3 className={s} />, "Alcím")}
      {sep}
      {btn(editor.isActive("bold"), () => editor.chain().focus().toggleBold().run(), <Bold className={s} />, "Félkövér")}
      {btn(editor.isActive("italic"), () => editor.chain().focus().toggleItalic().run(), <Italic className={s} />, "Dőlt")}
      {btn(editor.isActive("underline"), () => editor.chain().focus().toggleUnderline().run(), <UnderlineIcon className={s} />, "Aláhúzott")}
      {btn(editor.isActive("link"), setLink, <Link2 className={s} />, "Link")}
      {sep}
      {btn(editor.isActive("bulletList"), () => editor.chain().focus().toggleBulletList().run(), <List className={s} />, "Felsorolás")}
      {btn(editor.isActive("orderedList"), () => editor.chain().focus().toggleOrderedList().run(), <ListOrdered className={s} />, "Számozott lista")}
      {btn(editor.isActive("blockquote"), () => editor.chain().focus().toggleBlockquote().run(), <Quote className={s} />, "Idézet")}
      {btn(false, () => editor.chain().focus().setHorizontalRule().run(), <Minus className={s} />, "Elválasztó")}
      {sep}
      {btn(editor.isActive({ textAlign: "left" }), () => editor.chain().focus().setTextAlign("left").run(), <AlignLeft className={s} />, "Balra")}
      {btn(editor.isActive({ textAlign: "center" }), () => editor.chain().focus().setTextAlign("center").run(), <AlignCenter className={s} />, "Középre")}
      {btn(editor.isActive({ textAlign: "right" }), () => editor.chain().focus().setTextAlign("right").run(), <AlignRight className={s} />, "Jobbra")}
      {sep}
      {btn(false, () => fileRef.current?.click(), <ImagePlus className={s} />, uploading ? "Feltöltés…" : "Kép beszúrása")}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
      {uploading && <span className="px-2 text-xs text-muted-foreground">Feltöltés…</span>}
      <span className="ml-auto flex">
        {btn(false, () => editor.chain().focus().undo().run(), <Undo className={s} />, "Visszavonás")}
        {btn(false, () => editor.chain().focus().redo().run(), <Redo className={s} />, "Újra")}
      </span>
    </div>
  );
}
