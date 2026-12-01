import { ProjectCard } from "./ProjectCard";
import QuizMaster from "@/public/quizmaster.webp";
import WingsInProgress from "@/public/wingsinprogress.webp";

export function ProjectsSection() {
  const projects = [
    {
      title: "Quiz Master",
      description: (
        <p>
          Multiplayer trivia platform with{" "}
          <span className="text-foreground font-medium">real-time room state synchronization</span>{" "}
          over WebSockets. Handles room lifecycles, live score broadcasts, and reconnection state in Node.js, with{" "}
          <span className="text-foreground font-medium">AI question generation</span>{" "}
          piped from Gemini API and cached in PostgreSQL.
        </p>
      ),
      image: QuizMaster,
      repo: "https://github.com/IronJosh786/multiplayer-quiz-game",
      preview: "https://quiz.faizanejaz.com/",
      techStack: [
        "WebSockets",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Gemini API",
        "React",
      ],
    },
    {
      title: "Wings In Progress",
      description: (
        <p>
          Flight training logbook built for{" "}
          <span className="text-foreground font-medium">student pilots</span>. Features{" "}
          <span className="text-foreground font-medium">
            MongoDB aggregation pipelines
          </span>{" "}
          to calculate flight hour totals and cross-country requirements, with{" "}
          <span className="text-foreground font-medium">
            validated input schemas and authenticated session handling
          </span>{" "}
          in Next.js.
        </p>
      ),
      image: WingsInProgress,
      repo: "https://github.com/IronJosh786/WingsInProgress",
      preview: "https://wings-in-progress.vercel.app/",
      techStack: [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "NextAuth.js",
        "Zod",
      ],
    },
  ];

  return (
    <section id="projects">
      <div>
        <h2 className="mb-8">Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <div key={index}>
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}
