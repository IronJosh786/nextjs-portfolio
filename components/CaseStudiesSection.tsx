import { CaseStudyCard, CaseStudyProps } from "./CaseStudyCard";

export function CaseStudiesSection() {
  const caseStudies: CaseStudyProps[] = [
    {
      title: "Event-Driven Email Sync Architecture",
      category: "Distributed Systems",
      patternBadge: "2.5h → 30s",
      className: "col-span-1 md:col-span-2 lg:col-span-1",
      overview:
        "Replaced high-overhead IMAP polling with an event-driven webhook pipeline using RabbitMQ and consumer micro-batching, cutting reply detection latency from 2.5 hours to 30 seconds.",
      patterns: [
        "Flushed event micro-batches whenever the count threshold was reached or the time window expired, balancing write efficiency against latency.",
        "Deterministic idempotency keys (message ID + thread ID) with bulk upserts to prevent duplicate writes during worker crashes.",
        "Manual acknowledgments after database commits paired with idempotent bulk upserts to handle safe message redelivery during worker crashes.",
      ],
      techStack: [
        "RabbitMQ",
        "Webhooks",
        "MongoDB",
      ],
    },
    {
      title: "OAuth-Secured Model Context Protocol (MCP) Server",
      category: "AI Infrastructure",
      patternBadge: "OAuth 2.0 + RBAC",
      className: "col-span-1",
      overview:
        "Built a remote MCP server with OAuth 2.0 token verification and role-based tool scoping, allowing external AI clients and internal agents to safely interact with live CRM state.",
      patterns: [
        "Transport-level OAuth 2.0 token validation with scope claims, preventing cross-tenant access and unauthorized tool calls.",
        "Strict input validation with Zod schemas on every tool parameter to block malformed or malicious payloads.",
        "Audience validation and least-privilege tool discovery mapping customer roles directly to executable endpoints.",
      ],
      techStack: [
        "TypeScript",
        "MCP",
        "OAuth 2.0",
        "Zod",
      ],
    },
    {
      title: "Multi-Tenant E-Commerce Voice RAG Agent",
      category: "Applied AI & Voice",
      patternBadge: "Tenant Isolated",
      className: "col-span-1",
      overview:
        "Built a conversational voice support agent for Shopify merchants using low-latency streaming telephony and namespace-isolated vector search for real-time customer inquiries.",
      patterns: [
        "Pinecone namespace isolation deriving query scope directly from authenticated merchant identity.",
        "Decoupled streaming audio path (Vapi/Twilio WebSockets) from asynchronous catalog sync to minimize voice response latency.",
        "Webhook-driven vector upsert and cache invalidation pipeline keeping product inventory and store policies in sync.",
      ],
      techStack: [
        "Vapi",
        "Twilio",
        "Pinecone",
        "LangChain",
      ],
    },
  ];

  return (
    <section id="case-studies">
      <div>
        <h2 className="mb-8">Case Studies</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {caseStudies.map((study) => (
          <div key={study.title} className={study.className}>
            <CaseStudyCard {...study} />
          </div>
        ))}
      </div>
    </section>
  );
}
