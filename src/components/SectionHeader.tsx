import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  eyebrow: string
  title: string
  description?: string
  className?: string
  align?: "start" | "center"
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "start",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-space-2xl flex flex-col gap-space-xs",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <span className="font-mono text-label-mono font-semibold tracking-wider text-primary uppercase">
        {eyebrow}
      </span>
      <h2 className="text-headline-lg font-bold tracking-tight text-on-surface">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-body-base text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}
