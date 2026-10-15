import { Link } from "@tanstack/react-router";
import { useT } from "@/i18n";
import { ArrowRight, CalendarDays, Clock, Scale } from "lucide-react";

type CardPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string | null;
  content?: string | null;
};

function readingTime(html?: string | null) {
  if (!html) return null;
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function PostCard({ post, featured = false }: { post: CardPost; featured?: boolean }) {
  const t = useT();
  const minutes = readingTime(post.content);
  return (
    <Link
      to="/szakcikkek/$slug"
      params={{ slug: post.slug }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${featured ? "md:col-span-2 md:flex-row" : ""}`}
    >
      <div className={`relative overflow-hidden bg-secondary ${featured ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]"}`}>
        {post.cover_image_url ? (
          <img
            src={post.cover_image_url}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-primary">
            <Scale className="h-12 w-12 text-accent opacity-70" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
          {t.posts.badge}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:p-8" : ""}`}>
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          {post.published_at && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {new Date(post.published_at).toLocaleDateString(t.dateLocale, { year: "numeric", month: "long", day: "numeric" })}
            </span>
          )}
          {minutes && (
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {minutes} {t.posts.minutes}
            </span>
          )}
        </div>
        <h3 className={`mt-3 font-semibold leading-snug text-primary transition-colors group-hover:text-accent ${featured ? "text-2xl" : "text-lg"}`}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        )}
        <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
          {t.posts.readMore}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
