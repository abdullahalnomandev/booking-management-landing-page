import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {eyebrow && (
        <p className="text-xs tracking-[0.25em] uppercase opacity-60">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl leading-[1.05] font-light md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
