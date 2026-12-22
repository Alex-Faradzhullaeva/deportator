import { cn } from "@/lib/utils";

export interface HelpTopicCardProps {
  title: string;
  questions: string[];
  className?: string;
}

export function HelpTopicCard({
  title,
  questions,
  className,
}: HelpTopicCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {questions.map((question) => (
          <li key={question}>
            <a
              href="#"
              className="text-[15px] leading-snug text-primary transition-colors hover:text-primary-dark"
            >
              {question}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
