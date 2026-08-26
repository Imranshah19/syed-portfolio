import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/lib/posts";

const post = posts.find((p) => p.slug === "nexa-hr-mcp-server")!;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://syed-portfolio-mu.vercel.app";

export const metadata: Metadata = {
  title: `${post.title} | Syed Imran Shah`,
  description: post.excerpt,
  alternates: { canonical: `${siteUrl}/blog/${post.slug}` },
  openGraph: {
    type: "article",
    url: `${siteUrl}/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    images: [{ url: "/images/nexa-hr-mcp-architecture.svg", width: 1200, height: 1060 }],
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description: post.excerpt,
  },
};

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div className="mt-14 mb-5">
      <h2 id={id} className="text-2xl sm:text-3xl font-bold text-foreground font-display scroll-mt-24">
        {children}
      </h2>
      <div className="w-10 h-1 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full mt-3" />
    </div>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg sm:text-xl font-semibold text-foreground mt-8 mb-3">
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] sm:text-base leading-relaxed text-muted-foreground mb-4">{children}</p>;
}

function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-[0.85em] text-cyan-300 bg-white/5 border border-white/10 rounded px-1.5 py-0.5">
      {children}
    </code>
  );
}

export default function NexaHrMcpServerPost() {
  return (
    <>
      <Navbar />
      <main>
        <article className="section-padding">
          <div className="section-container max-w-[820px]">
            <Link
              href="/blog"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1 mb-8"
            >
              ← Back to writing
            </Link>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded-md border border-blue-400/20 bg-blue-500/10 text-blue-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold font-display leading-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-12">
              <span>Syed Imran Shah</span>
              <span aria-hidden="true">·</span>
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

            <P>
              NEXA HR Expert is an MCP (Model Context Protocol) server that lets a Claude
              user ask HR policy questions — leave entitlements, payroll tax, EOBI
              contributions, onboarding steps — directly inside claude.ai, answered only
              from a real, tenant-scoped policy corpus. This is a walkthrough of how it is
              built: one FastMCP gateway, an OAuth 2.1 identity gate, a Neon Postgres +
              pgvector retrieval layer, and a Pakistan-specific compliance corpus (FBR
              income tax slabs, EOBI contribution rules) underneath it.
            </P>

            <H2 id="problem">The problem</H2>
            <P>
              HR policy Q&A is a bad fit for a bolt-on chatbot embedded in a company
              intranet. Employees already live inside a chat interface — Claude, in this
              case — and a separate HR portal is one more login, one more tab, one more
              thing to remember exists. The alternative most teams reach for is worse: a
              generic assistant with policy text pasted into its system prompt, which has
              no way to prove which employee is asking, no persistent memory across
              sessions, and no hard boundary against inventing an answer when the policy
              doesn&apos;t cover the question.
            </P>
            <P>
              A <strong>connector-native</strong> design flips this: the HR system ships
              as an MCP server the employee&apos;s own Claude client connects to directly.
              Identity comes from a real OAuth token, not a prompt claim. Retrieval comes
              from a real database, not a static prompt blob. And every tool response
              carries an explicit instruction to refuse rather than improvise when the
              underlying data doesn&apos;t answer the question — because for anything
              statutory (tax withholding, EOBI, maternity leave), a plausible-sounding
              wrong answer is worse than no answer.
            </P>

            <H2 id="architecture">Architecture overview</H2>
            <P>
              The system is a single FastMCP gateway sitting behind an OAuth 2.1 resource-server
              gate, backed by Neon Postgres for both application state and vector search:
            </P>
            <div className="my-8 rounded-2xl overflow-hidden border border-white/10 glass p-2">
              <img
                src="/images/nexa-hr-mcp-architecture.svg"
                alt="NEXA HR Expert architecture: Claude.ai connects over MCP through an OAuth 2.1 gate to a FastMCP gateway (begin_session, domain_*, user_*, config_* tools), which reads and writes Neon Postgres — users, user_state, and a pgvector-backed policy_chunks table populated by a one-time ingest of the Pakistan HR policy corpus."
                className="w-full h-auto rounded-lg"
                width={1200}
                height={1060}
              />
            </div>
            <P>
              Request flow, top to bottom: <C>claude.ai</C> opens an MCP connection over
              Streamable HTTP with a bearer token. FastMCP&apos;s <C>RemoteAuthProvider</C>{" "}
              delegates the actual verification to <C>auth.py</C>, which checks the
              token&apos;s signature against the authorization server&apos;s JWKS, its issuer,
              its audience (bound to this server per RFC&nbsp;8707 — a token minted for a
              different resource is refused), and its expiry. Only after all four pass does
              the gateway trust <C>claims[&quot;sub&quot;]</C> as the user&apos;s identity.
            </P>
            <P>
              The model must call <C>begin_session()</C> before anything else. It
              re-verifies the raw bearer token independently (rather than trusting the
              transport-level check FastMCP already did), then mints a short-lived HS256
              session token — 30-minute TTL — via <C>session.py</C>. Every{" "}
              <C>domain_*</C> and <C>user_*</C> tool call requires that session token and
              refuses without it. That gives the app two independent identity checks
              instead of one: an OAuth failure and a missing-session failure are different
              bugs, and testing them separately caught issues neither check alone would
              have.
            </P>
            <P>
              From there, <C>domain_search</C> embeds the query with <C>fastembed</C>{" "}
              (<C>all-MiniLM-L6-v2</C>, 384 dimensions, CPU-local — no external embedding API
              call) and runs a cosine-similarity <C>ORDER BY embedding &lt;=&gt; $1 LIMIT k</C>{" "}
              against the <C>policy_chunks</C> table. <C>domain_get_policy</C> does exact-ID
              lookup for callers who already know which document they want.{" "}
              <C>user_get_profile</C> and <C>user_save_state</C> read and write a second
              table, <C>user_state</C>, so a new chat can pick up a returning employee&apos;s
              last context. Every tool — including <C>health_check</C> — is wrapped in a{" "}
              <C>fail_closed</C> decorator that turns any unhandled exception (a cold Neon
              connection, an embedding failure) into a sanitized refusal instead of a raw
              traceback reaching the model.
            </P>

            <H2 id="decisions">Key engineering decisions</H2>

            <H3>One gateway, tool-only, structurally enforced</H3>
            <P>
              The build follows four invariants that were fixed before any code was
              written: one MCP server behind one public URL (a free-tier Claude user can
              add exactly one connector); MCP <strong>tools</strong> only — no resources or
              prompts carrying app logic; identity read only from the verified{" "}
              <C>sub</C> claim, never from a tool argument (if a signature carried a{" "}
              <C>user_id</C>, it would be ignored); and fail closed on any error. Tool
              names are grouped by prefix — <C>domain_*</C>, <C>user_*</C>, <C>config_*</C>{" "}
              — since MCP tool names can&apos;t contain a literal dot.
            </P>

            <H3>Why FastMCP</H3>
            <P>
              FastMCP handles the MCP transport (Streamable HTTP), tool registration, and —
              through <C>RemoteAuthProvider</C> — the RFC&nbsp;9728 protected-resource
              discovery document a client needs to find the right authorization server.
              That leaves the actual security decision (which four checks a token has to
              pass) in one plain, readable file rather than spread across framework
              configuration.
            </P>

            <H3>Why pgvector over a dedicated vector database</H3>
            <P>
              The corpus is small — seven policy documents, a few dozen chunks — and the
              app already needs a relational store for <C>users</C> and{" "}
              <C>user_state</C>. Adding the <C>pgvector</C> extension to the same Neon
              Postgres instance means one connection pool, one backup story, and one place
              identity and policy data live, instead of keeping a second system in sync. At
              this corpus size a dedicated vector database would be solving a scale problem
              this app doesn&apos;t have yet.
            </P>

            <H3>Two-layer identity, not one</H3>
            <P>
              OAuth proves who is calling the gateway at the transport level. The session
              token proves a call actually went through <C>begin_session</C> first — which
              is where the rules, persona, and fail-closed instructions get attached to the
              conversation. Collapsing these into a single check would make it harder to
              reason about which failure mode you&apos;re looking at: a client that never
              authenticated, versus one that authenticated but skipped the app&apos;s own
              front door.
            </P>

            <H3>The Pakistan compliance corpus</H3>
            <P>
              The policy corpus encodes FBR&apos;s salaried income tax slabs for FY&nbsp;2025-26
              (Finance Act 2025) and EOBI contribution rules as retrievable text, not as
              code that computes a number silently. Deduction ordering is stated explicitly
              — income tax first on full contractual gross, then the employee&apos;s EOBI
              share (1% of minimum wage), then company deductions, then any pro-rata
              unpaid-absence adjustment last — because getting that order wrong changes the
              tax base. The corpus also states its own edge cases: below-threshold income
              is 0% tax, and a missing figure is a reason to ask the user, not a reason to
              guess.
            </P>

            <H3>Jurisdiction packs — where the pattern actually lives</H3>
            <P>
              It&apos;s worth being precise about this rather than overselling it. The
              retrieval corpus the MCP tools query (<C>policy_chunks</C>, sourced from{" "}
              <C>seed/hr_policies/*.json</C>) has Pakistan&apos;s rules written directly
              into the document text today — there is no per-country abstraction in that
              table yet. The genuinely pluggable pattern lives one layer up, in a set of
              Claude Skills (leave, payroll, attendance, onboarding, offboarding) that each
              separate universal workflow logic from a country-specific{" "}
              <C>jurisdictions/pakistan.md</C> file, explicitly designed so a{" "}
              <C>jurisdictions/uae.md</C> can sit next to it without touching the workflow
              logic. Extending the live RAG corpus to multiple countries would mean adding
              a jurisdiction key to <C>policy_chunks</C> and filtering retrieval by it — a
              natural next step, not something already built.
            </P>

            <H2 id="enables">What this enables</H2>
            <P>
              Today, the whole app runs live inside claude.ai over a Cloudflare quick-tunnel
              (<C>cloudflared tunnel --url http://127.0.0.1:8000</C>) with OAuth
              deliberately switched off (<C>AUTH_DISABLED=1</C>, a fixed <C>DEV_SUB</C>) —
              an honest, single-user, personal demo, not a production deployment. It proves
              the thing worth proving: a Claude user can ask &quot;what&apos;s my EOBI
              deduction this month&quot; or &quot;how much annual leave notice do I need to
              give&quot; in plain language, get an answer grounded in the actual policy
              corpus rather than a model guess, and have that conversation&apos;s context
              persist into the next chat via <C>user_save_state</C>.
            </P>
            <P>
              The security core — <C>auth.py</C> and <C>session.py</C> — has five offline
              tests covering exactly what a resource server has to get right: the package
              imports cleanly, a valid token resolves its subject, a token audience-bound
              to a different server is rejected, two verified subjects never cross, and a
              call with no session token is refused. That&apos;s deliberately narrow scope —
              it proves the identity boundary is real, not that the domain tools or the
              retrieval ranking are bug-free, which is the honest line between what&apos;s
              verified and what still needs end-to-end coverage.
            </P>

            <H2 id="next">What&apos;s next</H2>
            <P>
              In rough order: turning OAuth back on against a real authorization server so
              this stops being a single-user demo; a jurisdiction key on{" "}
              <C>policy_chunks</C> so the retrieval layer — not just the Skills layer — can
              serve more than one country from the same table, with UAE (WPS, MOHRE,
              gratuity per Federal Decree-Law 33/2021) as the natural second jurisdiction
              given other work already in that space; and test coverage that reaches the
              domain tools and vector search, not just the auth boundary.
            </P>

            <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                ← Back to projects
              </Link>
              <span className="text-muted-foreground/40" aria-hidden="true">·</span>
              <Link
                href="/#contact"
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
