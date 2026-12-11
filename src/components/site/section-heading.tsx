import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  body,
  action,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p
            className={cn(
              "eyebrow flex items-center gap-3",
              tone === "dark" ? "text-brand" : "text-brand",
              align === "center" && "justify-center",
            )}
          >
            <span className="h-px w-8 bg-current opacity-60" aria-hidden />
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "display-section mt-4",
            tone === "dark" ? "text-canvas" : "text-ink",
          )}
        >
          {title}
        </h2>
        {body ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-[0.98rem] leading-relaxed",
              tone === "dark" ? "text-canvas/65" : "text-ink-soft",
              align === "center" && "mx-auto",
            )}
          >
            {body}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
