import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing | Syed Imran Shah",
  description:
    "Technical case studies on HR-Tech systems: MCP connectors, RAG retrieval, and jurisdiction-aware compliance engineering.",
};

export default function BlogIndexPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section-padding">
          <div className="section-container max-w-[820px]">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 font-display">
              Writing
            </h1>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full mb-10" />
            <p className="text-muted-foreground mb-10 max-w-[60ch]">
              Case studies from building NEXA HR: architecture decisions, the tradeoffs
              behind them, and what actually shipped.
            </p>

            <div className="flex flex-col gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="glass card-surface rounded-2xl p-6 block relative overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-300" />
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-md border border-blue-400/20 bg-blue-500/10 text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
