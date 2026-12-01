import Link from "next/link";
import Image from "next/image";
import { Badge } from "./ui/badge";
import SalesBlink from "@/public/salesblink.webp";
import FutureBlink from "@/public/futureblink.webp";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

function SalesBlinkPopoverCard() {
  return (
    <Popover>
      <PopoverTrigger className="px-1 py-0 text-primary underline underline-offset-2 cursor-pointer">
        SalesBlink
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2 items-center">
            <div className="relative h-10 w-12 shrink-0">
              <Image
                src={SalesBlink}
                placeholder="blur"
                alt="salesblink image"
                fill
                priority={true}
                className="rounded-md object-cover"
              />
            </div>
            <div>
              <h4 className="text-sm">@salesblink</h4>
              <Link
                className="text-sm text-muted-foreground"
                href={"https://salesblink.io"}
                target="_blank"
              >
                https://salesblink.io
              </Link>
            </div>
          </div>
          <p className="text-sm">
            AI powered cold email outreach automation platform.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ExperienceSection() {
  const responsibilities = [
    <div className="text-muted-foreground" key="r1">
      Built a{" "}
      <span className="text-foreground font-medium">
        three-stage batch-claiming mechanism in MongoDB
      </span>{" "}
      for <SalesBlinkPopoverCard /> using bounded candidate pre-fetching, conditional updates with worker claim IDs, and stale-lease recovery to coordinate horizontally scaled workers and prevent concurrent duplicate claims.
    </div>,

    <div className="text-muted-foreground" key="r2">
      Resolved API bottlenecks by replacing N+1 query loops with{" "}
      <span className="text-foreground font-medium">
        batched database lookups
      </span>
      , restructuring compound MongoDB indexes around{" "}
      <span className="text-foreground font-medium">Equality-Sort-Range (ESR)</span> rules, 
      and caching frequent reads with TTL eviction, improving response times by up to 90% and handling 5x the request throughput under load.
    </div>,

    <div className="text-muted-foreground" key="r3">
      Built a remote{" "}
      <span className="text-foreground font-medium">
        Model Context Protocol (MCP) server
      </span>{" "}
      using OAuth 2.0 token validation and role-based tool authorization, enabling external AI clients and support agents to execute approved CRM actions with least-privilege access.
    </div>,

    <div className="text-muted-foreground" key="r4">
      Reworked the{" "}
      <span className="text-foreground font-medium">
        email reply tracking pipeline
      </span>{" "}
      from slow IMAP polling to{" "}
      <span className="text-foreground font-medium">
        OAuth push webhooks and RabbitMQ
      </span>
      . Flushed consumer micro-batches whenever the count threshold was reached or the time window expired, paired with idempotent database upserts, bringing reply detection latency down from{" "}
      <span className="text-foreground font-medium">
        2.5 hours to 30 seconds
      </span>{" "}
      while smoothing database write load.
    </div>,

    <div className="text-muted-foreground" key="r5">
      Built a{" "}
      <span className="text-foreground font-medium">
        multi-tenant voice agent for Shopify merchants
      </span>{" "}
      using{" "}
      <span className="text-foreground font-medium">
        Vapi and Twilio
      </span>{" "}
      for streaming audio, paired with Pinecone for catalog search isolated by merchant namespaces. 
      Optimized streaming response latency while strictly scoping vector search to authenticated store catalogs.
    </div>,
  ];

  const techStack = [
    "TypeScript",
    "Node.js",
    "MongoDB",
    "RabbitMQ",
    "Model Context Protocol (MCP)",
    "PostgreSQL",
    "Redis",
    "Pinecone",
    "LangChain",
    "Vapi",
    "Twilio",
    "Express",
    "Next.js",
    "Docker",
  ];

  return (
    <section id="experience">
      <h2 className="mb-8">Work Experience</h2>
      <div>
        <div className="grid grid-cols-1 gap-4 md:gap-6 py-12 first:pt-0 last:pb-0 md:grid-cols-[2fr,1fr,4fr]">
          <div className="flex gap-4 h-max items-center">
            <div className="h-10 w-10 relative flex-shrink-0">
              <Image
                src={FutureBlink}
                alt="FutureBlink logo"
                fill
                priority={true}
                className="object-cover rounded-md"
              />
            </div>
            <div>
              <h3>FutureBlink</h3>
              <p className="text-sm">June 2024 - Present</p>
            </div>
          </div>
          <div />
          <div className="space-y-6">
            <div className="space-y-4">
              <h3>Software Engineer</h3>
              <div className="space-y-3">
                {responsibilities.map((task) => task)}
              </div>
              <div className="flex gap-2 flex-wrap">
                {techStack.map((tech) => (
                  <Badge variant={"secondary"} key={tech}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
