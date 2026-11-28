import { cn } from "@/lib/utils"

type AvailabilityDotProps = {
  className?: string
  size?: "sm" | "md"
}

export function AvailabilityDot({
  className,
  size = "sm",
}: AvailabilityDotProps) {
  const dimension = size === "md" ? "h-2.5 w-2.5" : "h-2 w-2"

  return (
    <span className={cn("relative flex", dimension, className)}>
      <span
        className={cn(
          "absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"
        )}
      />
      <span
        className={cn("relative inline-flex rounded-full bg-success", dimension)}
      />
    </span>
  )
}
