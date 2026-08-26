export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "nexa-hr-mcp-server",
    title:
      "Building a Connector-Native HR Assistant: MCP, RAG, and Jurisdiction-Aware Compliance",
    excerpt:
      "How NEXA HR Expert exposes HR policy Q&A to Claude.ai as a single OAuth-gated MCP gateway — FastMCP, Neon Postgres + pgvector for retrieval, and a Pakistan FBR/EOBI-aware policy corpus.",
    date: "2026-08-26",
    readTime: "10 min read",
    tags: ["MCP", "RAG", "OAuth 2.1", "Neon", "pgvector", "HR-Tech"],
  },
];
